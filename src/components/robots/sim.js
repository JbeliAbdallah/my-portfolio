// Match logic only: no 3D here, so it can be tested on its own. Centimetres and seconds.
// heading 0 faces +z and grows to the robot's left. Motor power is in percent.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const toWorld = (r, x, z) => [r.x + x * Math.cos(r.th) + z * Math.sin(r.th), r.z - x * Math.sin(r.th) + z * Math.cos(r.th)];
const toLocal = (r, x, z) => {
  const dx = x - r.x, dz = z - r.z;
  return [dx * Math.cos(r.th) - dz * Math.sin(r.th), dx * Math.sin(r.th) + dz * Math.cos(r.th)];
};

const drive = (r, dt, spec) => {
  const k = 1 - Math.exp(-dt / 0.09);
  r.vl += ((r.l / 100) * spec.speed - r.vl) * k;
  r.vr += ((r.r / 100) * spec.speed - r.vr) * k;
  r.w = ((r.vr - r.vl) / spec.track) * spec.grip;
  r.v = (r.vl + r.vr) / 2;
  r.th = wrap(r.th + r.w * dt);
  r.x += Math.sin(r.th) * r.v * dt;
  r.z += Math.cos(r.th) * r.v * dt;
  r.rollL += (r.vl / spec.wheel) * dt;
  r.rollR += (r.vr / spec.wheel) * dt;
};
const newRobot = (x, z, th) => ({ x, z, th, l: 0, r: 0, vl: 0, vr: 0, v: 0, w: 0, rollL: 0, rollR: 0 });

export const FIELD = { length: 140, width: 90, goal: 30, depth: 9, ball: 2 };

export const GOALS_TO_WIN = 3;

/** One robot against another. Robot 0 attacks +x, robot 1 attacks -x. */
export class Match {
  /** spec: outline [[x,z]], speed, track, grip, wheel, body, mix(f,t) -> [l,r], pocket {z, half}, power */
  constructor(spec, random = Math.random) {
    this.spec = spec;
    this.random = random;
    this.drive = false; // true while the visitor controls robot 0
    this.input = { f: 0, t: 0 };
    this.score = [0, 0];
    this.winner = -1;
    this.kickoff();
  }
  kickoff() {
    const wide = () => (this.random() - 0.5) * 26;
    this.robots = [
      { ...newRobot(-46, wide(), Math.PI / 2), dir: 1, pace: 1 },
      // The opponent is a little slower while a person is playing.
      { ...newRobot(46, wide(), -Math.PI / 2), dir: -1, pace: 1 },
    ];
    for (const r of this.robots) Object.assign(r, { kickT: 9, hit: true, input: { f: 0, t: 0 } });
    this.placeBall();
  }
  placeBall() {
    this.ball = { x: 0, z: (this.random() - 0.5) * 34, vx: 0, vz: 0 };
    for (const r of this.robots)
      if (Math.hypot(r.x, r.z - this.ball.z) < 22) this.ball.z = r.z > 0 ? r.z - 28 : r.z + 28;
    this.scored = 0;
    this.mark = { x: this.ball.x, z: this.ball.z, t: 0 };
  }
  shoot(r = this.robots[0]) {
    if (r.kickT > 0.5) {
      r.kickT = 0;
      r.hit = false;
    }
  }
  /** 0 at rest, 1 fully swung. */
  swing(r) {
    const t = r.kickT;
    return t < 0.08 ? t / 0.08 : t < 0.16 ? 1 : t < 0.42 ? 1 - (t - 0.16) / 0.26 : 0;
  }
  think(real) {
    // Think as if every robot attacked +x, by turning the table half a turn.
    const { spec } = this, k = real.dir;
    const r = { x: real.x * k, z: real.z * k, th: k > 0 ? real.th : wrap(real.th + Math.PI) };
    const b = { x: this.ball.x * k, z: this.ball.z * k };
    const other = this.robots.find((q) => q !== real), foe = { x: other.x * k, z: other.z * k };
    const gx = FIELD.length / 2, Z = FIELD.width / 2;
    const dx = gx - b.x, dz = -b.z * 0.9, d = Math.hypot(dx, dz) || 1;
    const ux = dx / d, uz = dz / d;
    const [lx, lz] = toLocal(r, b.x, b.z);
    const front = spec.pocket.z;
    const held = Math.abs(lx) < spec.pocket.half && lz > front - 1 && lz < front + 5;
    const rx = b.x - r.x, rz = b.z - r.z, rd = Math.hypot(rx, rz) || 1;
    const lined = (rx * ux + rz * uz) / rd > 0.9;
    let tx, tz;
    if (held && lined) {
      const s = Math.sin(r.th), c = Math.cos(r.th);
      if (s > 0.1) {
        const cross = r.z + (c / s) * (gx - r.x);
        const blocked = foe.x > r.x && Math.abs(foe.z - (r.z + (c / s) * (foe.x - r.x))) < 8 && foe.x - r.x < 30;
        if (Math.abs(cross) < FIELD.goal / 2 - 4 && gx - r.x < 100 && !blocked) this.shoot(real);
        // Close to a defender: a kick past it is better than pushing.
        if (blocked && foe.x - r.x < 26 && s > 0.75) this.shoot(real);
      }
      [tx, tz] = [gx + 10, 0];
    } else if (Math.hypot(foe.x - b.x, foe.z - b.z) + 14 < rd && foe.x > b.x - 6) {
      // The other robot has the ball: stand between it and our goal.
      tx = clamp(b.x - 30, -gx + 12, gx);
      tz = clamp(b.z * 0.55, -FIELD.goal / 2, FIELD.goal / 2);
      if (Math.hypot(tx - r.x, tz - r.z) < 6) [tx, tz] = [b.x, b.z];
    } else if (lined) [tx, tz] = [b.x, b.z];
    else {
      const back = 23;
      tx = b.x - ux * back;
      tz = b.z - uz * back;
      if (rx * ux + rz * uz < 6) {
        const side = r.z >= b.z ? 1 : -1;
        const room = Math.abs(b.z + side * 22) < Z - 8 ? side : -side;
        if (Math.abs(r.z - b.z) < 17) [tx, tz] = [r.x, b.z + room * 22];
        else [tx, tz] = [b.x - ux * back, r.z];
      }
      tx = clamp(tx, -gx + 13, gx - 13);
      tz = clamp(tz, -Z + 13, Z - 13);
      if (Math.hypot(tx - r.x, tz - r.z) < 5) [tx, tz] = [b.x, b.z];
    }
    const err = wrap(Math.atan2(tx - r.x, tz - r.z) - r.th);
    const turn = err > 0 ? -1 : 1, was = real.input;
    if (spec.single) return Math.abs(err) > (was.t ? 0.05 : 0.14) ? { f: 0, t: turn } : { f: 1, t: 0 };
    if (Math.abs(err) > (was.f ? 0.8 : 0.3)) return { f: 0, t: turn };
    return { f: 1, t: Math.abs(err) > 0.1 ? turn : 0 };
  }
  step(dt) {
    if (this.scored > 0) {
      this.scored -= dt;
      for (const r of this.robots) r.l = r.r = 0;
      if (this.scored <= 0 && this.winner < 0) this.kickoff();
      else if (this.scored <= 0) this.scored = 1e-6;
    } else {
      this.robots.forEach((r, i) => {
        r.input = i === 0 && this.drive ? this.input : this.think(r);
        const pace = i === 1 && this.drive ? 0.6 : 1;
        [r.l, r.r] = this.spec.mix(r.input.f, r.input.t).map((v) => Math.round(v * pace));
      });
      // Restart from the middle if the ball has been trapped for a while.
      const m = this.mark;
      m.t += dt;
      if (Math.hypot(this.ball.x - m.x, this.ball.z - m.z) > 7) this.mark = { x: this.ball.x, z: this.ball.z, t: 0 };
      else if (m.t > (this.drive ? 9 : 5)) this.kickoff();
    }
    for (const r of this.robots) r.kickT += dt;
    for (let i = 0; i < 4; i++) this.sub(dt / 4);
  }
  sub(dt) {
    const { robots, ball: b, spec } = this;
    for (const r of robots) drive(r, dt, spec);
    const [p, q] = robots, dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz) || 1, over = spec.body * 2 - d;
    if (over > 0) {
      p.x -= (dx / d) * over * 0.5; p.z -= (dz / d) * over * 0.5;
      q.x += (dx / d) * over * 0.5; q.z += (dz / d) * over * 0.5;
    }
    for (const r of robots) this.keepRobotIn(r);
    b.x += b.vx * dt;
    b.z += b.vz * dt;
    const sp = Math.hypot(b.vx, b.vz);
    const f = sp > 0 ? Math.max(0, sp - (9 + sp * 0.35) * dt) / sp : 0;
    b.vx *= f;
    b.vz *= f;
    this.flip = !this.flip; // neither robot always touches the ball last
    const order = this.flip ? robots : [robots[1], robots[0]];
    for (const r of order) this.collide(r);
    this.walls();
    for (const r of robots) {
      const push = this.collide(r, true);
      if (push) {
        r.x -= push[0];
        r.z -= push[1];
      }
      if (!r.hit && r.kickT < 0.16) {
        const [lx, lz] = toLocal(r, b.x, b.z);
        if (Math.abs(lx) < spec.pocket.half && lz > spec.pocket.z - 2 && lz < spec.pocket.z + 5.5) {
          r.hit = true;
          b.vx = Math.sin(r.th) * (spec.power + r.v);
          b.vz = Math.cos(r.th) * (spec.power + r.v);
        }
      }
    }
    // Whatever the pile-up did, nothing leaves the table.
    for (const r of robots) this.keepRobotIn(r);
    const X = FIELD.length / 2 + (Math.abs(b.z) < FIELD.goal / 2 ? FIELD.depth : 0) - FIELD.ball, Z = FIELD.width / 2 - FIELD.ball;
    b.x = clamp(b.x, -X, X);
    b.z = clamp(b.z, -Z, Z);
  }
  keepRobotIn(r) {
    const X = FIELD.length / 2, Z = FIELD.width / 2;
    let px = 0, pz = 0;
    for (const p of this.spec.outline) {
      const [x, z] = toWorld(r, ...p);
      if (x > X) px = Math.min(px, X - x);
      if (x < -X) px = Math.max(px, -X - x);
      if (z > Z) pz = Math.min(pz, Z - z);
      if (z < -Z) pz = Math.max(pz, -Z - z);
    }
    r.x += px;
    r.z += pz;
  }
  /** Ball against the robot's outline. With `probe`, only returns the overlap. */
  collide(r, probe) {
    const b = this.ball, R = FIELD.ball, o = this.spec.outline;
    let out = null;
    for (let pass = 0; pass < (probe ? 1 : 3); pass++) {
      const [x, z] = toLocal(r, b.x, b.z);
      let best = Infinity, qx = 0, qz = 0, inside = false;
      for (let i = 0, j = o.length - 1; i < o.length; j = i++) {
        const [ax, az] = o[j], [cx, cz] = o[i];
        if (az > z !== cz > z && x < ((ax - cx) * (z - cz)) / (az - cz) + cx) inside = !inside;
        const ex = cx - ax, ez = cz - az;
        const t = clamp(((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez), 0, 1);
        const d = Math.hypot(x - ax - ex * t, z - az - ez * t);
        if (d < best) [best, qx, qz] = [d, ax + ex * t, az + ez * t];
      }
      if (!inside && best >= R - 1e-6) break;
      const s = (inside ? -1 : 1) / (best || 1);
      const nx = (x - qx) * s, nz = (z - qz) * s;
      const depth = inside ? best + R : R - best;
      const wx = nx * Math.cos(r.th) + nz * Math.sin(r.th), wz = -nx * Math.sin(r.th) + nz * Math.cos(r.th);
      if (probe) return depth > 0.01 ? [wx * depth, wz * depth] : null;
      b.x += wx * depth;
      b.z += wz * depth;
      const px = b.x - r.x, pz = b.z - r.z;
      const bx = Math.sin(r.th) * r.v + r.w * pz, bz = Math.cos(r.th) * r.v - r.w * px;
      const rel = (b.vx - bx) * wx + (b.vz - bz) * wz;
      if (rel < 0) {
        b.vx -= 1.15 * rel * wx;
        b.vz -= 1.15 * rel * wz;
      }
      out = true;
    }
    return probe ? null : out;
  }
  walls() {
    const b = this.ball, R = FIELD.ball, X = FIELD.length / 2, Z = FIELD.width / 2, G = FIELD.goal / 2;
    const e = 0.6;
    const inMouth = Math.abs(b.z) < G - R * 0.5;
    if (Math.abs(b.x) > X - R && (inMouth || Math.abs(b.x) > X)) {
      if (Math.abs(b.x) > X + R * 0.5 && !this.scored) {
        this.scored = 2.4;
        const side = b.x > 0 ? 0 : 1;
        if (++this.score[side] >= GOALS_TO_WIN) this.winner = side;
      }
      if (Math.abs(b.z) > G - R) {
        b.z = Math.sign(b.z) * (G - R);
        b.vz *= -0.3;
      }
      if (Math.abs(b.x) > X + FIELD.depth - R) {
        b.x = Math.sign(b.x) * (X + FIELD.depth - R);
        b.vx *= -0.15;
      }
      return;
    }
    if (Math.abs(b.x) > X - R) {
      b.x = Math.sign(b.x) * (X - R);
      b.vx *= -e;
    }
    if (Math.abs(b.z) > Z - R) {
      b.z = Math.sign(b.z) * (Z - R);
      b.vz *= -e;
    }
  }
}

export const RING = { radius: 60, border: 5, reach: 78, touch: 16.5, line: 6.3 };
const SUMO = { speed: 46, track: 10.5, grip: 0.55, wheel: 2.8 };

export class Sumo {
  constructor(random = Math.random) {
    this.random = random;
    this.wins = [0, 0];
    this.reset();
  }
  reset() {
    this.running = false;
    this.winner = -1;
    this.time = 0;
    const strong = this.random() < 0.5 ? 0 : 1; // grip and battery are never perfectly equal
    const spread = () => (this.random() - 0.5) * 0.8;
    this.bots = [0, 1].map((i) => ({
      ...newRobot(i ? 30 : -30, (this.random() - 0.5) * 16, (i ? 0 : Math.PI) + spread()),
      state: "wait", timer: 0, dir: this.random() < 0.5 ? 1 : -1, sees: [false, false], power: i === strong ? 1 : 0.8 + this.random() * 0.13, out: false,
    }));
  }
  start() {
    if (this.winner >= 0) this.reset();
    this.running = true;
    this.bots.forEach((b) => (b.state = "search"));
  }
  think(b, foe, dt) {
    const [lx, lz] = toLocal(b, foe.x, foe.z);
    const dist = Math.hypot(lx, lz), bearing = Math.atan2(lx, lz);
    const seen = dist < RING.reach && !foe.out;
    // Left sensor, right sensor. Their fields of view overlap in the middle.
    b.sees = [seen && bearing > -0.16 && bearing < 0.5, seen && bearing < 0.16 && bearing > -0.5];
    const line = Math.hypot(...toWorld(b, 0, RING.line)) > RING.radius - RING.border;
    b.timer -= dt;
    if (line && b.state !== "back") {
      b.state = "back";
      b.timer = 0.55;
      b.dir = this.random() < 0.5 ? 1 : -1;
    } else if (b.state === "back" && b.timer <= 0) {
      b.state = "turn";
      b.timer = 0.5;
    } else if (b.state === "turn" && b.timer > 0) {
      // Finish turning away from the edge before looking for the opponent again.
    } else if (b.state !== "back") {
      const [l, r] = b.sees;
      if (l || r) {
        b.state = "attack";
        if (l !== r) b.dir = l ? -1 : 1;
      } else b.state = "search";
    }
    if (b.state === "back") [b.l, b.r] = [-80, -80];
    else if (b.state === "attack") [b.l, b.r] = b.sees[0] && b.sees[1] ? [100, 100] : b.sees[0] ? [5, 100] : [100, 5];
    else [b.l, b.r] = [55 * b.dir, -55 * b.dir];
  }
  step(dt) {
    if (!this.running) return;
    this.time += dt;
    const [a, b] = this.bots;
    this.think(a, b, dt);
    this.think(b, a, dt);
    for (const q of this.bots) {
      drive(q, dt, SUMO);
      q.th += (this.random() - 0.5) * 0.05;
    }
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1;
    const over = RING.touch - d;
    if (over > 0) {
      const nx = dx / d, nz = dz / d;
      // A robot hit from the side cannot push back; long pushes slowly tip one way.
      const late = 1 + Math.max(0, this.time - 8) * 0.25;
      const best = Math.max(a.power, b.power);
      const force = (q, s) => 6 + Math.max(0, (Math.sin(q.th) * nx + Math.cos(q.th) * nz) * s * q.v) * (q.power / best) ** (3 * late);
      const fa = force(a, 1), fb = force(b, -1);
      // Rubbing sides: robots in contact cannot slide freely around each other.
      for (const q of [a, b]) {
        const side = (Math.cos(q.th) * nx - Math.sin(q.th) * nz) * q.v * dt * 0.7;
        q.x += side * nz;
        q.z -= side * nx;
      }
      a.x -= nx * over * (fb / (fa + fb));
      a.z -= nz * over * (fb / (fa + fb));
      b.x += nx * over * (fa / (fa + fb));
      b.z += nz * over * (fa / (fa + fb));
    }
    this.bots.forEach((q, i) => {
      if (Math.hypot(q.x, q.z) > RING.radius + 1 && this.winner < 0) {
        q.out = true;
        this.winner = 1 - i;
        this.wins[1 - i]++;
        this.running = false;
        this.bots.forEach((p) => {
          p.l = p.r = 0;
          p.sees = [false, false];
          p.state = p === q ? "out" : "won";
        });
      }
    });
  }
}

/** How each soccer robot turns a command into motor power, taken from the real programs. */
export const SPECS = {
  senior: {
    speed: 52, track: 13.1, body: 10.4, grip: 0.42, wheel: 3.25, power: 150, single: true,
    pocket: { z: 9, half: 2.6 },
    // ESP32: one letter per movement, both motors at the chosen speed.
    mix: (f, t) => (f ? [100 * f, 100 * f] : [100 * t, -100 * t]),
  },
  junior: {
    speed: 50, track: 16.8, body: 10.4, grip: 0.8, wheel: 2.8, power: 130, single: false,
    pocket: { z: 13, half: 4.4 },
    outline: [[-9.6, -2.8], [9.6, -2.8], [9.6, 2.8], [5.2, 6], [5.2, 12.2], [-5.2, 12.2], [-5.2, 6], [-9.6, 2.8]],
    // PS4 arrows: 100 forward and 60 turn, limited to 90 %.
    mix: (f, t) => [clamp(100 * f + 60 * t, -90, 90), clamp(100 * f - 60 * t, -90, 90)],
  },
};
