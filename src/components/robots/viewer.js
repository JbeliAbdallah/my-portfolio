// mountRobots(element, { assets }) builds the viewer inside `element` and returns a function that removes it.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { OUTLINE, PARTS } from "./parts.js";
import { baked, loadRobot, studioLight } from "./studio.js";
import { buildConfetti, buildFan, buildField, buildPlinth, buildRing } from "./arena.js";
import { FIELD, GOALS_TO_WIN, Match, SPECS, Sumo } from "./sim.js";

const ROBOTS = {
  senior: {
    name: "Senior soccer", count: "3 robots", kind: "soccer", wheel: 3.25, swing: 0.873,
    intro: "A 3D printed body, an ESP32 and a servo that kicks. Driven with the Elite Robotique app over Bluetooth.",
    order: ["feet", "motors", "wheels", "body", "lid", "driver", "battery", "servo", "shooter", "esp", "wires"],
    callouts: ["shooter", "servo", "battery", "driver", "esp", "wheels", "motors", "body"],
    anchors: { body: [-6, 3.6, 8.9], motors: [-3.3, 4.2, -1], driver: [1.2, 7.6, -6.5] },
  },
  junior: {
    name: "Junior soccer", count: "2 robots", kind: "soccer", wheel: 2.8, swing: 1.05,
    intro: "LEGO Mindstorms EV3 with a geared shooter. Driven with a PS4 controller.",
    order: ["motors", "frame", "wheels", "foot", "shootmotor", "shooter", "brick", "cables"],
    callouts: ["shootmotor", "shooter", "foot", "brick", "motors", "wheels", "frame"],
  },
  sumo: {
    name: "Sumo", count: "2 robots", kind: "sumo", wheel: 2.8, swing: 0,
    intro: "LEGO Mindstorms EV3. It finds its opponent and fights with nobody driving.",
    order: ["motors", "wheels", "frame", "line", "bumper", "infrared", "ultrasonic", "brick", "cables"],
    callouts: ["infrared", "bumper", "line", "ultrasonic", "brick", "motors", "wheels", "frame"],
  },
};
const SIDES = { Front: [0, 1.5], Back: [Math.PI, 1.5], Left: [Math.PI / 2, 1.5], Right: [-Math.PI / 2, 1.5], Top: [0, 0.002], Bottom: [0, Math.PI - 0.002] };
const HERO = [0.62, 1.16];
const TEAM = ["#63e0cf", "#ff9a3d"];
const STEP = 0.85; // seconds per part while the robot builds itself
const SUMO_TEXT = { wait: "ready", search: "searching", attack: "attacking", back: "sees the white line", turn: "turning away", out: "is out", won: "wins" };
const LED = { search: "#19d35a", turn: "#19d35a", attack: "#ff8a0f", back: "#ff2a14", won: "#19d35a" };
const SCREEN = { wait: ["READY"], search: ["SEARCH"], attack: ["ATTACK"], back: ["LINE!"], turn: ["TURN"], out: ["OUT"], won: ["WIN"] };

const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k in n) n[k] = v;
    else n.setAttribute(k, v);
  }
  n.append(...kids.flat().filter((k) => k != null));
  return n;
};
const press = (b, on) => b?.setAttribute("aria-pressed", String(!!on));
const { clamp, lerp, damp, smoothstep } = THREE.MathUtils;
const ease = (t) => 1 - (1 - t) ** 3;

export function mountRobots(host, { assets = "./assets/" } = {}) {
  const url = typeof assets === "function" ? assets : (f) => assets + f;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = new AbortController();
  const on = (t, e, f, o) => t.addEventListener(e, f, { signal: stop.signal, ...o });

  /* ---------- page ---------- */
  const button = (text, onclick, cls = "") => el("button", { type: "button", className: cls, onclick }, text);
  const picker = el("div", { className: "r3-picker", role: "group", "aria-label": "Choose a robot" });
  const modes = el("div", { className: "r3-modes", role: "group", "aria-label": "Choose what to do" });
  const tools = el("div", { className: "r3-tools" });
  const canvas = el("canvas", { className: "r3-canvas" });
  const lines = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  lines.setAttribute("class", "r3-lines");
  lines.setAttribute("aria-hidden", "true");
  const labels = el("div", { className: "r3-labels" });
  const card = el("div", { className: "r3-card", hidden: true });
  const hud = el("div", { className: "r3-hud", hidden: true });
  const banner = el("p", { className: "r3-banner", hidden: true });
  const live = el("p", { className: "r3-live", role: "status" });
  const poster = el("img", { className: "r3-poster", alt: "" });
  const stage = el("div", { className: "r3-stage", tabIndex: 0, role: "group", "aria-label": "3D view. Drag to turn the robot." }, poster, canvas, lines, labels, hud, banner, card);
  const title = el("h4", {}), intro = el("p", {});
  const root = el("div", { className: "r3" }, picker, stage, el("div", { className: "r3-dock" }, el("div", { className: "r3-about" }, title, intro), el("div", { className: "r3-controls" }, modes, tools)), live);
  host.append(root);

  /* ---------- scene ---------- */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    root.classList.add("r3-flat");
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 1500);
  const key = new THREE.DirectionalLight("#fff3e0", 2.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0003;
  key.shadow.normalBias = 0.05;
  const rim = new THREE.DirectionalLight("#c4fff5", 1.4);
  const under = new THREE.DirectionalLight("#e8f4ff", 0);
  under.position.set(6, -40, 14);
  scene.add(key, key.target, rim, under);
  let env = null, controls = null, ratio = Math.min(devicePixelRatio, 1.75);
  if (renderer) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.setPixelRatio(ratio);
    env = studioLight(renderer);
    scene.environment = env.texture;
    controls = new OrbitControls(camera, canvas);
    controls.enableZoom = controls.enablePan = false;
    controls.enableDamping = !calm;
    canvas.style.touchAction = "pan-y";
    controls.addEventListener("start", () => { tween = null; idle = false; markSide(null); });
  }
  const ghost = new THREE.MeshStandardMaterial({ color: "#8fd8cc", transparent: true, opacity: 0.055, depthWrite: false });
  const plinth = buildPlinth();
  const confetti = buildConfetti();
  const textures = new THREE.TextureLoader();
  const made = {};
  const once = (k, f) => (made[k] ??= f());

  /* ---------- state ---------- */
  let id = "senior", info = ROBOTS.senior, robot = null, rival = null, mode = "explore", job = 0;
  let selected = null, apart = 0, apartTo = 0, tween = null, idle = !calm, base = 60;
  let build = 99, playing = false, scrub = null, caption = -1, first = true;
  let game = null, arena = null, fans = [], marks = [], fall = 0, slow = 1, wasScored = 0, follow = "arena", cheer = 0;
  let sideButtons = {}, ui = {}, said = "", busy = true;
  const keys = new Set();

  const place = (theta, phi, r) => camera.position.setFromSpherical(new THREE.Spherical(r, clamp(phi, 0.002, Math.PI - 0.002), theta)).add(controls.target);
  const pose = () => new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
  const fly = (theta, phi, r, target = controls.target, time = 0.9) => {
    if (!controls) return;
    const s = pose();
    const from = s.phi < 0.06 || s.phi > 3.08 ? theta : s.theta;
    tween = { a: [from, s.phi, s.radius], b: [from + Math.atan2(Math.sin(theta - from), Math.cos(theta - from)), phi, r], p: controls.target.clone(), q: new THREE.Vector3().copy(target), t: calm ? 1 : 0, time };
  };
  const markSide = (n) => Object.entries(sideButtons).forEach(([k, b]) => press(b, k === n));
  const wide = () => stage.clientWidth >= 860;
  const fit = () => {
    const v = (camera.fov * Math.PI) / 360, h = Math.atan(Math.tan(v) * camera.aspect);
    // Leave room at the sides for the labels on wide screens.
    return (PARTS[id].size * (wide() ? 1.04 : 1.0)) / Math.sin(Math.min(v, wide() ? h * 0.72 : h)) * (1 + apart * 0.75);
  };
  const centre = () => new THREE.Vector3(...PARTS[id].centre).add(new THREE.Vector3(0, apart * 2, 0));

  /* ---------- parts ---------- */
  const paint = () => {
    for (const p of robot.parts) for (const m of p.meshes) m.material = selected && p.id !== selected ? ghost : m.userData.solid;
  };
  const select = (pid) => {
    selected = selected === pid ? null : pid;
    paint();
    [...labels.children].forEach((b) => press(b, b.dataset.id === selected));
    const p = robot?.parts.find((q) => q.id === selected);
    card.hidden = !p;
    if (p) {
      card.replaceChildren(el("h5", {}, p.name), el("p", {}, p.text), button("Close", () => { select(selected); stage.focus({ preventScroll: true }); }));
      const world = p.centre.clone().add(p.group.position).sub(p.home);
      const s = pose();
      fly(s.theta, clamp(s.phi, 0.7, 1.35), clamp(p.radius * 5.6, base * 0.5, base * 0.95), world);
    } else if (controls && mode === "explore") {
      const s = pose();
      fly(s.theta, s.phi, base, centre());
    }
  };
  const shift = (p, e) => {
    p.group.position.copy(p.home).add(new THREE.Vector3(...p.explode).multiplyScalar(e * 1.12));
    if (p.spread) for (const [c, x] of p.movers) c.position.x = x + Math.sign(x) * p.spread * e;
  };
  const rest = () => {
    for (const p of robot.parts) {
      shift(p, 0);
      p.group.rotation.set(0, 0, 0);
      p.group.visible = true;
      for (const m of p.meshes) if (m.material.userData.dissolve) m.material.userData.dissolve.value = 1;
    }
    baked.value = 1;
  };
  const explodeNow = () => {
    const e = smoothstep(apart, 0, 1);
    baked.value = 1 - e;
    for (const p of robot.parts) {
      if (p.flex) { p.group.visible = e < 0.98; for (const m of p.meshes) m.userData.solid.userData.dissolve.value = 1 - Math.min(1, e * 3); if (e > 0.33) p.group.visible = false; }
      else shift(p, e);
    }
    plinth.contact.material.opacity = 1 - e;
  };
  /** The build sequence at time t, counted in parts. */
  const buildNow = (t) => {
    const n = info.order.length;
    baked.value = smoothstep(t, n - 1.5, n);
    plinth.contact.material.opacity = baked.value;
    info.order.forEach((pid, i) => {
      const p = robot.parts.find((q) => q.id === pid), k = clamp(t - i, 0, 1), e = 1 - ease(k);
      p.group.visible = k > 0.001;
      if (p.flex) { for (const m of p.meshes) m.userData.solid.userData.dissolve.value = k; return; }
      shift(p, e * 1.2);
      p.group.position.y += e * 9;
    });
    const now = clamp(Math.ceil(t) - 1, 0, n - 1);
    if (mode === "build" && now !== caption) {
      caption = now;
      const p = robot.parts.find((q) => q.id === info.order[now]);
      ui.step?.replaceChildren(el("strong", {}, p.name), el("span", {}, ` ${now + 1} of ${n}`), el("p", {}, p.text));
    }
    if (scrub && document.activeElement !== scrub) scrub.value = (t / n) * 1000;
  };

  /* ---------- labels: fixed columns at the sides, lines to the parts ---------- */
  let calls = [];
  const makeLabels = () => {
    labels.replaceChildren();
    lines.replaceChildren();
    calls = [];
    if (mode !== "explore") return;
    for (const pid of info.callouts) {
      const p = robot.parts.find((q) => q.id === pid);
      const b = button(p.name, () => select(pid));
      b.dataset.id = pid;
      press(b, false);
      const l = document.createElementNS("http://www.w3.org/2000/svg", "path");
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("r", 3.5);
      labels.append(b);
      lines.append(l, dot);
      calls.push({ p, b, l, dot, side: 0, y: null });
    }
    on(labels, "pointerdown", () => (idle = false));
  };
  const v3 = new THREE.Vector3();
  const drawLabels = (dt) => {
    const show = mode === "explore" && !playing && wide();
    lines.style.display = show ? "" : "none";
    labels.style.visibility = playing ? "hidden" : "";
    if (!calls.length || !show) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    for (const c of calls) {
      const own = info.anchors?.[c.p.id];
      if (own) v3.set(...own);
      else v3.copy(c.p.centre).setY(lerp(c.p.centre.y, c.p.box.max.y, 0.6));
      v3.add(c.p.group.position).sub(c.p.home);
      if (c.p.movers.length) v3.x += (c.p.movers[0][0].position.x);
      v3.project(camera);
      c.x = ((v3.x + 1) / 2) * w;
      c.sy = ((1 - v3.y) / 2) * h;
    }
    // Half of the labels on each side, by where the parts are; only swap when it is clearly better.
    const sorted = [...calls].sort((a, b) => a.x + a.side * -40 - (b.x + b.side * -40));
    sorted.forEach((c, i) => (c.side = i < Math.ceil(calls.length / 2) ? 1 : -1));
    for (const s of [1, -1]) {
      const list = calls.filter((c) => c.side === s).sort((a, b) => a.sy + (a.rank ?? 0) * 16 - (b.sy + (b.rank ?? 0) * 16)); // keep the order unless it is clearly wrong
      const gap = Math.min(76, (h - 150) / list.length), top = clamp(h / 2 - ((list.length - 1) * gap) / 2, 40, h);
      list.forEach((c, i) => {
        c.rank = i;
        const y = top + i * gap, x = s > 0 ? 28 : w - 28;
        c.y = c.y == null || calm ? y : damp(c.y, y, 14, dt);
        c.lx = c.lx == null || calm ? x : damp(c.lx, x, 8, dt);
        const bw = (c.w ??= c.b.offsetWidth);
        c.b.style.transform = `translate(${s > 0 ? c.lx : c.lx - bw}px, ${c.y - 22}px)`;
        const ex = s > 0 ? c.lx + bw + 6 : c.lx - bw - 6, mx = ex + s * 26;
        c.l.setAttribute("d", `M${ex.toFixed(1)} ${c.y.toFixed(1)}H${mx.toFixed(1)}L${c.x.toFixed(1)} ${c.sy.toFixed(1)}`);
        c.dot.setAttribute("cx", c.x.toFixed(1));
        c.dot.setAttribute("cy", c.sy.toFixed(1));
        const dim = selected && selected !== c.p.id;
        c.l.style.opacity = c.dot.style.opacity = dim ? 0.12 : 1;
      });
    }
  };

  /* ---------- controls under the stage ---------- */
  const hold = (label, k, text, cls) => {
    const b = el("button", { type: "button", className: `r3-key ${cls}`, "aria-label": label }, text);
    const down = (e) => { e.preventDefault(); takeOver(); keys.add(k); }, up = () => keys.delete(k);
    b.addEventListener("pointerdown", down);
    for (const t of ["pointerup", "pointerleave", "pointercancel", "blur", "keyup"]) b.addEventListener(t, up);
    b.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && down(e));
    b.addEventListener("contextmenu", (e) => e.preventDefault());
    return b;
  };
  const takeOver = () => { if (game instanceof Match && !game.drive) setDrive(true); };
  const setDrive = (v) => {
    if (game.winner >= 0 || game.score.some(Boolean)) newMatch();
    game.drive = v;
    press(ui.drive, v);
    press(ui.watch, !v);
    if (v) stage.focus({ preventScroll: true });
  };
  const shoot = () => { takeOver(); game.shoot(); };
  const newMatch = () => {
    const drive = game?.drive;
    game = new Match({ outline: OUTLINE, ...SPECS[id] });
    game.drive = !!drive;
    banner.hidden = true;
  };
  const fight = () => {
    if (!(game instanceof Sumo) || game.running) return;
    fall = 0;
    banner.hidden = true;
    game.start();
    for (const r of [robot, rival]) r.pushed = 0.3;
  };
  const drawTools = () => {
    ui = {};
    scrub = null;
    sideButtons = {};
    if (mode === "explore") {
      const row = el("div", { className: "r3-row", role: "group", "aria-label": "Choose a side" });
      for (const [n, [t, p]] of Object.entries(SIDES)) row.append((sideButtons[n] = button(n, () => { if (selected) select(selected); idle = false; fly(t, p, base, centre()); markSide(n); })));
      const a = button("Take apart", () => {
        apartTo = apartTo ? 0 : 1;
        a.textContent = apartTo ? "Put together" : "Take apart";
        if (selected) select(selected);
        if (calm) { apart = apartTo; explodeNow(); base = fit(); fly(...HERO, base, centre()); }
      }, "r3-main");
      tools.replaceChildren(a, row, el("div", { className: "r3-row" }, el("button", { type: "button", "aria-label": "Zoom in", onclick: () => zoom(0.8) }, "+"), el("button", { type: "button", "aria-label": "Zoom out", onclick: () => zoom(1.25) }, "−")));
    } else if (mode === "build") {
      const play = button("Pause", () => {
        if (build >= info.order.length) build = 0;
        playing = !playing;
        play.textContent = playing ? "Pause" : "Play";
      }, "r3-main");
      ui.play = play;
      scrub = el("input", { type: "range", min: 0, max: 1000, value: 0, "aria-label": "Build progress", oninput: () => { playing = false; play.textContent = "Play"; build = (scrub.value / 1000) * info.order.length; } });
      ui.step = el("div", { className: "r3-step" });
      tools.replaceChildren(play, scrub, ui.step);
    } else if (info.kind === "soccer") {
      ui.drive = button("Drive it", () => setDrive(true), "r3-main");
      ui.watch = button("Watch a match", () => setDrive(false));
      const cam = button("Ride along", () => { follow = follow === "arena" ? "robot" : "arena"; press(cam, follow === "robot"); });
      press(cam, false);
      tools.replaceChildren(el("div", { className: "r3-row" }, ui.drive, ui.watch, cam),
        el("div", { className: "r3-drive" }, el("div", { className: "r3-pad" }, hold("Forward", "ArrowUp", "▲", "up"), hold("Turn left", "ArrowLeft", "◀", "left"), hold("Backward", "ArrowDown", "▼", "down"), hold("Turn right", "ArrowRight", "▶", "right")), button("Shoot", shoot, "r3-shoot")),
        el("p", { className: "r3-hint" }, `First to ${GOALS_TO_WIN} goals. On a keyboard: arrow keys and the space bar.`));
    } else {
      ui.fight = button("Press the centre button", fight, "r3-main");
      tools.replaceChildren(ui.fight, el("p", { className: "r3-hint" }, "The coloured beams are the distance sensors. They brighten when they find the other robot."));
    }
  };
  const zoom = (k) => { const s = pose(); idle = false; fly(s.theta, s.phi, clamp(s.radius * k, base * 0.35, base * 1.6), controls.target, 0.4); };

  /* ---------- switching ---------- */
  const show = (o) => { o.userData.swap = true; scene.add(o); return o; };
  const lightFor = (play) => {
    const s = play ? 92 : 27;
    Object.assign(key.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: play ? 320 : 110 });
    key.shadow.camera.updateProjectionMatrix();
    key.position.set(...(play ? [-50, 140, 60] : [-16, 44, 26]));
    rim.position.set(...(play ? [60, 50, -90] : [16, 18, -34]));
    key.intensity = play ? 2.6 : 2.0;
    scene.environmentIntensity = play ? 0.6 : 0.95;
  };
  const enter = async () => {
    const turn = ++job;
    busy = true; // the old scene stays on screen, frozen, until the new one is ready
    [...picker.children].forEach((b) => press(b, b.dataset.id === id));
    [...modes.children].forEach((b) => press(b, b.dataset.m === mode));
    title.textContent = `${info.name} robot`;
    intro.textContent = info.intro;
    root.dataset.mode = mode;
    if (!renderer) { poster.src = url(`${id}.webp`); poster.hidden = false; return; }
    if (!made[`robot-${id}`]) { poster.src = url(`${id}.webp`); root.classList.add("r3-loading"); }
    try {
      const get = (k, colours) => once(k, () => loadRobot(url(`${id}.glb`), PARTS[id], colours).catch((e) => { delete made[k]; throw e; }));
      const mine = await get(`robot-${id}`);
      const other = mode === "play" ? await get(`rival-${id}`, id === "senior" ? { body: "#ebe8df" } : {}) : null;
      const contact = await once(`contact-${id}`, () => textures.loadAsync(url(`${id}-ground.webp`)).then((t) => { t.colorSpace = THREE.SRGBColorSpace; t.repeat.setScalar(34.2 / 44); t.offset.setScalar((1 - 34.2 / 44) / 2); return t; }));
      if (turn !== job) return;
      if (robot && selected) { selected = null; paint(); }
      robot = mine;
      rival = other;
      plinth.contact.material.map = contact;
      plinth.contact.material.needsUpdate = true;
    } catch (e) {
      console.error("The robot model could not load", e);
      root.classList.remove("r3-loading");
      live.textContent = "The 3D model could not load. This is a picture of the robot instead.";
      return;
    }
    root.classList.remove("r3-loading");
    selected = null;
    card.hidden = banner.hidden = true;
    for (const o of [...scene.children]) if (o.userData.swap) scene.remove(o);
    for (const r of [robot, rival]) if (r) { r.root.position.set(0, 0, 0); r.root.rotation.set(0, 0, 0); r.kick(0, 1); r.wheels(0, 0); r.state = null; }
    apart = apartTo = 0;
    rest();
    plinth.contact.material.opacity = 1;
    game = arena = null;
    fans = [];
    marks = [];
    fall = cheer = 0;
    slow = 1;
    follow = "arena";
    caption = -1;
    said = "";
    keys.clear();
    show(robot.root);
    const play = mode === "play";
    hud.hidden = !play;
    lightFor(play);
    if (play) {
      show(rival.root);
      show(confetti.mesh);
      if (info.kind === "soccer") {
        arena = once("field", buildField);
        newMatch();
        for (const r of [robot, rival]) { r.show("SOCCER"); r.light("#19d35a"); }
      } else {
        arena = once("ring", buildRing);
        game = new Sumo();
        [0, 1].forEach((i) => {
          fans.push(once(`fan${i}`, () => [buildFan(-0.16, 0.5, 46, TEAM[i]), buildFan(-0.5, 0.16, 46, TEAM[i])]).map(show));
        });
      }
      [0, 1].forEach((i) => marks.push(show(once(`mark${i}`, () => {
        const m = new THREE.Mesh(new THREE.RingGeometry(12.6, 13.4, 64), new THREE.MeshBasicMaterial({ color: TEAM[i], transparent: true, opacity: 0.9, depthWrite: false }));
        m.rotation.x = -Math.PI / 2;
        return m;
      }))));
      show(arena.group);
    } else {
      show(plinth.group);
      robot.show("EV3");
      robot.light(null);
    }
    playing = false;
    build = 99;
    if (mode === "build") { build = 0; playing = !calm; if (calm) build = info.order.length; }
    drawTools();
    if (mode === "build" && calm) ui.play.textContent = "Play";
    if (mode === "play" && info.kind === "soccer") { press(ui.drive, false); press(ui.watch, true); }
    makeLabels();
    idle = !calm;
    tween = null;
    controls.enabled = !play;
    base = fit();
    controls.target.copy(centre());
    if (!play) place(HERO[0] + (calm ? 0 : 0.5), HERO[1], base * (calm ? 1 : 1.12));
    if (!play && !calm) fly(...HERO, base, centre(), 1.6);
    if (first && !calm && mode === "explore") { build = 0; playing = true; } // the robot assembles itself the first time
    first = false;
    if (playing || mode === "build") buildNow(build);
    poster.hidden = true;
    camReady = false;
    busy = false;
  };
  for (const [k, r] of Object.entries(ROBOTS)) {
    const b = el("button", { type: "button", onclick: () => { if (id === k) return; id = k; info = r; enter(); } }, el("img", { src: url(`${k}.webp`), alt: "", loading: "lazy", width: 500, height: 400 }), el("span", {}, el("strong", {}, r.name), el("small", {}, r.count)));
    b.dataset.id = k;
    picker.append(b);
  }
  for (const [m, t] of [["explore", "Explore"], ["build", "Build it"], ["play", "Play"]]) {
    const b = button(t, () => { if (mode !== m) { mode = m; enter(); } });
    b.dataset.m = m;
    modes.append(b);
  }

  /* ---------- input ---------- */
  on(stage, "keydown", (e) => {
    if (e.target !== stage || busy) return;
    if (e.key === "Escape" && selected) return select(selected);
    if (mode !== "play") return;
    if (game instanceof Sumo) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); fight(); } return; }
    if (e.key.startsWith("Arrow")) { e.preventDefault(); takeOver(); keys.add(e.key); }
    if (e.key === " ") { e.preventDefault(); if (!e.repeat) shoot(); }
  });
  on(stage, "keyup", (e) => keys.delete(e.key));
  on(stage, "blur", () => keys.clear());
  const ray = new THREE.Raycaster();
  let downAt = null;
  const hitPart = (e) => {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2), camera);
    let o = ray.intersectObject(robot.root, true).find((h) => h.object.material !== ghost)?.object;
    while (o && !o.userData.part) o = o.parent;
    return o?.userData.part;
  };
  on(canvas, "pointerdown", (e) => { downAt = [e.clientX, e.clientY]; stage.focus({ preventScroll: true }); });
  on(canvas, "pointerup", (e) => {
    if (!downAt || busy || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
    if (game instanceof Sumo) return fight();
    if (mode !== "explore" || playing) return;
    const p = hitPart(e);
    if (p) { idle = false; select(p.id); } else if (selected) select(selected);
  });

  /* ---------- play ---------- */
  let acc = 0, camReady = false;
  const eye = new THREE.Vector3(), aim = new THREE.Vector3();
  const setHud = (a, b, text) => {
    const k = `${a}|${b}|${text}`;
    if (k === said) return;
    said = k;
    hud.replaceChildren(el("span", { className: "r3-a" }, a), el("span", { className: "r3-mid" }, text), el("span", { className: "r3-b" }, b));
  };
  const shout = (t) => { banner.textContent = t; banner.hidden = false; live.textContent = t; };
  const put = (r, b, i) => {
    r.root.position.set(b.x, 0, b.z);
    r.root.rotation.set(0, b.th, 0);
    r.wheels(b.rollL, b.rollR);
    marks[i].position.set(b.x, 0.05, b.z);
  };
  const soccer = (dt) => {
    game.input = { f: +keys.has("ArrowUp") - +keys.has("ArrowDown"), t: +keys.has("ArrowRight") - +keys.has("ArrowLeft") };
    const { x, z } = game.ball;
    for (acc += dt * slow; acc >= 1 / 60; acc -= 1 / 60) game.step(1 / 60);
    [robot, rival].forEach((r, i) => { put(r, game.robots[i], i); r.kick(game.swing(game.robots[i]), info.swing); });
    const b = game.ball, dx = b.x - x, dz = b.z - z, d = Math.hypot(dx, dz);
    arena.ball.position.set(b.x, FIELD.ball, b.z);
    if (d > 1e-4 && d < 15) arena.ball.rotateOnWorldAxis(v3.set(dz / d, 0, -dx / d), d / FIELD.ball);
    arena.text.offset.x += calm ? 0 : dt * 0.02;
    if (game.scored > 0 && !wasScored) {
      const mine = b.x > 0;
      if (!calm) { confetti.burst(b.x, b.z); slow = 0.3; }
      const names = game.drive ? ["You", "The other robot"] : ["Green", "Orange"];
      shout(game.winner >= 0 ? `${names[+!mine]} ${game.drive && mine ? "win" : "wins"}!` : game.drive && !mine ? "Goal for the other robot" : "Goal!");
    }
    if (!game.scored && wasScored) banner.hidden = true;
    wasScored = game.scored;
    slow = damp(slow, 1, 1.6, dt);
    const r = game.robots[0];
    let text = "";
    if (id === "senior") text = `App sends ${r.kickT < 0.45 ? "V" : r.input.f > 0 ? "F" : r.input.f < 0 ? "B" : r.input.t < 0 ? "L" : r.input.t > 0 ? "R" : "S"}`;
    else text = r.kickT < 0.45 ? "PS4: X" : `Wheels ${r.l}, ${r.r} %`;
    setHud(`${game.drive ? "You" : "Green"} ${game.score[0]}`, `${game.score[1]} ${game.drive ? "Robot" : "Orange"}`, text);
    if (game.winner >= 0 && ui.again !== true) { ui.again = true; ui.drive.textContent = "Play again"; }
    if (game.winner < 0 && ui.again) { ui.again = false; ui.drive.textContent = "Drive it"; }
    // Camera
    const tall = camera.aspect < 1;
    if (follow === "robot") {
      eye.set(r.x - Math.sin(r.th) * 46, 27, r.z - Math.cos(r.th) * 46);
      aim.set(r.x + Math.sin(r.th) * 16, 3, r.z + Math.cos(r.th) * 16);
    } else {
      const fx = lerp(b.x, r.x, 0.45), fz = lerp(b.z, r.z, 0.45);
      if (tall) { aim.set(fx * 0.35 + 6, 0, fz * 0.5); eye.set(aim.x - 135, 175, aim.z * 0.5); }
      else { const k = clamp(2.1 / camera.aspect, 0.95, 1.7); aim.set(fx * 0.42, 0, fz * 0.3 + 4); eye.set(aim.x * 0.8, 98 * k, 118 * k + aim.z); }
      if (slow < 0.8) aim.lerp(v3.set(b.x, 4, b.z), 0.5);
    }
  };
  const wrestle = (dt) => {
    for (acc += dt * slow; acc >= 1 / 60; acc -= 1 / 60) game.step(1 / 60);
    const won = game.winner >= 0;
    [robot, rival].forEach((r, i) => {
      const b = game.bots[i];
      put(r, b, i);
      if (b.out) {
        if (!fall) { slow = calm ? 1 : 0.22; if (!calm) confetti.burst(game.bots[1 - i].x, game.bots[1 - i].z); shout(`${["Green", "Orange"][1 - i]} wins!`); }
        fall = Math.min(1, fall + dt * slow * 2.4 + 1e-4);
        const d = Math.hypot(b.x, b.z), o = v3.set(b.x / d, 0, b.z / d).clone();
        r.root.position.addScaledVector(o, fall * 13);
        r.root.position.y = -3 * fall * fall;
        r.root.rotateOnWorldAxis(new THREE.Vector3(o.z, 0, -o.x), Math.sin(fall * Math.PI) * 0.45);
        marks[i].position.set(r.root.position.x, r.root.position.y + 0.1, r.root.position.z);
      }
      if (r.state !== b.state) { r.state = b.state; r.show(...SCREEN[b.state]); r.light(LED[b.state]); }
      r.pushed = Math.max(0, (r.pushed ?? 0) - dt);
      r.press(r.pushed > 0 ? 1 : 0);
      const gap = Math.hypot(game.bots[0].x - game.bots[1].x, game.bots[0].z - game.bots[1].z);
      fans[i].forEach((f, k) => {
        f.visible = game.running;
        f.position.set(b.x, 0.1 + i * 0.04 + k * 0.02, b.z);
        f.rotation.set(Math.PI / 2, 0, -b.th);
        f.translateY(7);
        f.material.uniforms.t.value += calm ? 0 : dt * 1.4;
        f.material.uniforms.a.value = b.sees[k] ? 0.85 : 0.3;
        f.scale.setScalar(b.sees[k] ? clamp((gap - 13) / 46, 0.1, 1) : 1);
      });
    });
    slow = damp(slow, 1, 1.1, dt);
    ui.fight.disabled = game.running;
    ui.fight.textContent = game.running ? "Fighting" : won ? "Fight again" : "Press the centre button";
    const s = game.bots.map((b) => SUMO_TEXT[b.state]);
    setHud(`Green ${game.wins[0]}`, `${game.wins[1]} Orange`, won ? "" : game.running ? `Green ${s[0]}, orange ${s[1]}` : "Both robots are ready");
    cheer += calm ? 0 : dt * 0.1;
    const [a, b] = game.bots, near = game.running ? smoothstep(80 - Math.hypot(a.x - b.x, a.z - b.z), 0, 50) : 0;
    aim.set(((a.x + b.x) / 2) * (0.4 + near * 0.4), 0, ((a.z + b.z) / 2) * (0.4 + near * 0.4));
    if (won) { const l = game.bots[1 - game.winner]; aim.set(l.x * 0.7, 2, l.z * 0.7); }
    const k = Math.max(1, 1.45 / camera.aspect) * lerp(190, 135, won ? 0.8 : near);
    const th = Math.sin(cheer) * 0.7 + 0.1;
    eye.set(aim.x + Math.sin(th) * k * 0.78, k * 0.6, aim.z + Math.cos(th) * k * 0.78);
  };

  /* ---------- every frame ---------- */
  const timer = new THREE.Timer();
  timer.connect(document);
  let seen = false, slowFrames = 0;
  const tick = (now) => {
    timer.update(now);
    const raw = timer.getDelta(), dt = Math.min(0.05, raw);
    if (!robot || busy) return;
    // Drop the resolution on slow machines instead of dropping frames.
    slowFrames = raw > 0.042 && raw < 0.3 ? slowFrames + 1 : Math.max(0, slowFrames - 0.5);
    if (slowFrames > 45 && ratio > 1) { ratio = Math.max(1, ratio - 0.35); renderer.setPixelRatio(ratio); slowFrames = 0; }

    if (mode === "play") {
      if (info.kind === "soccer") soccer(dt);
      else wrestle(dt);
      confetti.update(dt);
      const k = camReady && !calm ? 1 - Math.exp(-dt * (follow === "robot" ? 4 : 2.4)) : camReady && follow === "robot" ? 1 : camReady ? 0.02 : 1;
      camera.position.lerp(eye, k);
      controls.target.lerp(aim, k);
      camera.lookAt(controls.target);
      camReady = true;
    } else {
      const n = info.order.length;
      if (playing) {
        build += dt / (mode === "build" ? STEP * 1.6 : STEP * 0.42);
        if (build >= n) { build = n; playing = false; if (ui.play) ui.play.textContent = "Play again"; }
      }
      if (build <= n) buildNow(build);
      if (build === n && mode === "explore") { build = 99; rest(); plinth.contact.material.opacity = 1; }
      if (Math.abs(apart - apartTo) > 1e-4) {
        apart = Math.abs(apart - apartTo) < 0.004 ? apartTo : damp(apart, apartTo, 4.5, dt);
        explodeNow();
        const was = base;
        base = fit();
        if (!tween && !selected) { const s = pose(); controls.target.copy(centre()); place(s.theta, s.phi, s.radius * (base / was)); }
      }
      if (tween) {
        tween.t = Math.min(1, tween.t + dt / tween.time);
        const k = tween.t < 0.5 ? 4 * tween.t ** 3 : 1 - (-2 * tween.t + 2) ** 3 / 2;
        controls.target.lerpVectors(tween.p, tween.q, k);
        place(...tween.a.map((a, i) => lerp(a, tween.b[i], k)));
        if (tween.t >= 1) tween = null;
      }
      controls.autoRotate = idle && !selected && !tween;
      controls.autoRotateSpeed = 0.9;
      controls.update(dt);
      // Seen from below, hide the plinth and light the underside.
      const low = camera.position.y < 0;
      plinth.group.visible = !low;
      under.intensity = low ? 2.6 : 0;
    }
    renderer.render(scene, camera);
    drawLabels(dt);
  };
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!renderer || !w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camReady = false;
    for (const c of calls) c.w = c.lx = c.y = null;
    if (robot && !busy && mode !== "play") { const s = pose(), was = base; base = fit(); if (!tween) place(s.theta, s.phi, s.radius * (base / was)); else tween.b[2] *= base / was; }
  };
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  let started = false;
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (seen && !started) { started = true; enter(); }
    renderer?.setAnimationLoop(seen ? tick : null);
  }, { threshold: 0.15 });
  io.observe(stage);
  title.textContent = `${info.name} robot`;
  intro.textContent = info.intro;
  poster.src = url("senior.webp");

  const dispose = () => {
    stop.abort();
    ro.disconnect();
    io.disconnect();
    timer.dispose();
    renderer?.setAnimationLoop(null);
    controls?.dispose();
    scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material ?? []].flat()) { m.map?.dispose(); m.dispose(); } });
    env?.dispose();
    renderer?.dispose();
    renderer?.forceContextLoss();
    root.remove();
  };
  dispose.debug = { get game() { return game; }, get info() { return renderer.info.render; }, get ratio() { return ratio; }, select: (p) => select(p), get robot() { return robot; } };
  return dispose;
}
