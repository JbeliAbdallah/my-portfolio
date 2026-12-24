// The showroom plinth, the soccer table and the sumo ring.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { FIELD, RING } from "./sim.js";

const std = (color, roughness = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...extra });
const at = (o, x, y, z, rx = 0, ry = 0, rz = 0) => (o.position.set(x, y, z), o.rotation.set(rx, ry, rz), o);
const box = (w, h, d, m, r = 0.25) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), m);
const cyl = (r, h, m, r2 = r, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(r, r2, h, seg), m);
const shadows = (g) => (g.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true)), g);
const merge = (g) => {
  g.updateMatrixWorld(true);
  const by = new Map();
  g.traverse((o) => {
    if (!o.isMesh) return;
    const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
    by.set(o.material, [...(by.get(o.material) ?? []), q]);
  });
  const out = new THREE.Group();
  for (const [m, list] of by) out.add(new THREE.Mesh(mergeGeometries(list), m));
  return shadows(out);
};
const canvas = (w, h, draw) => {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const speckle = (c, w, h, n, a) => {
  for (let i = 0; i < n; i++) {
    c.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
    c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 2 + Math.random() * 5);
  }
};

export const buildPlinth = () => {
  const g = new THREE.Group();
  const side = std("#202a28", 0.4), top = std("#565f5d", 0.42);
  g.add(at(cyl(17.6, 1.6, side, 18, 96), 0, -0.85, 0), at(cyl(17.2, 0.12, top, 17.2, 96), 0, -0.07, 0));
  const edge = new THREE.Mesh(new THREE.TorusGeometry(17.4, 0.07, 8, 120), new THREE.MeshBasicMaterial({ color: "#9ff0e2" }));
  g.add(at(edge, 0, -0.06, 0, Math.PI / 2));
  shadows(g);
  edge.castShadow = false;
  // Ground shading baked in Blender for each robot.
  const contact = new THREE.Mesh(new THREE.CircleGeometry(17.1, 96), new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.MultiplyBlending, premultipliedAlpha: true, depthWrite: false, toneMapped: false }));
  at(contact, 0, 0.012, 0, -Math.PI / 2);
  g.add(contact);
  return { group: g, contact };
};

const pitch = () => canvas(2100, 1350, (c, w, h) => {
  const k = w / FIELD.length, L = FIELD.length, W = FIELD.width;
  c.scale(k, k);
  for (let i = 0; i < 14; i++) {
    c.fillStyle = i % 2 ? "#23813d" : "#1c7034";
    c.fillRect((i * L) / 14, 0, L / 14 + 0.1, W);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  speckle(c, w, h, 60000, 0.05);
  c.scale(k, k);
  c.strokeStyle = c.fillStyle = "#eef3ee";
  c.lineWidth = 0.75;
  c.strokeRect(3, 3, L - 6, W - 6);
  const path = (f) => { c.beginPath(); f(); c.stroke(); };
  path(() => { c.moveTo(L / 2, 3); c.lineTo(L / 2, W - 3); });
  path(() => c.arc(L / 2, W / 2, 13, 0, 7));
  for (const s of [0, 1]) {
    c.strokeRect(s ? L - 23 : 3, W / 2 - 24, 20, 48);
    path(() => (s ? c.arc(L - 23, W / 2, 9, Math.PI / 2, -Math.PI / 2) : c.arc(23, W / 2, 9, -Math.PI / 2, Math.PI / 2)));
  }
  c.beginPath();
  c.arc(L / 2, W / 2, 1, 0, 7);
  c.fill();
});

const board = () => {
  const t = canvas(2048, 96, (c, w, h) => {
    c.fillStyle = "#04211d";
    c.fillRect(0, 0, w, h);
    c.textBaseline = "middle";
    const words = [["MRC TUNISIA 2026", "#ffffff"], ["HAMMAMET", "#63e0cf"], ["ELITE ROBOTIQUE", "#ffb45e"]];
    // Largest size that leaves a clear gap after every word, whichever font is available.
    let size = 64, wide = () => { c.font = `800 ${size}px Figtree, Arial, sans-serif`; return words.reduce((a, [q]) => a + c.measureText(q).width, 0); };
    while (wide() > w - 330) size--;
    const gap = (w - wide()) / 3;
    let x = gap / 2;
    for (const [q, f] of words) { c.fillStyle = f; c.fillText(q, x, h / 2 + 4); x += c.measureText(q).width + gap; }
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
};

export const buildField = () => {
  const L = FIELD.length, W = FIELD.width, G = FIELD.goal, D = FIELD.depth, H = 7, T = 2;
  const wood = std("#8a5a32", 0.5), wall = std("#e9ebe6", 0.5), legs = std("#16201e", 0.4, { metalness: 0.5 }), under = std("#5f3c20", 0.7), turf = std("#1c7034", 0.95);
  const g = new THREE.Group();
  g.add(at(box(L + 2 * D + 2 * T, 2.4, W + 2 * T, under, 0.5), 0, -1.45, 0), at(box(L + 2 * D, 0.2, G, turf, 0.05), 0, -0.13, 0));
  const frames = [std("#1668d6", 0.35), std("#f2690f", 0.35)], net = std("#f2f5f3", 0.8);
  const line = (a, b) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), m = cyl(0.075, A.distanceTo(B), net, 0.075, 5);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
    return m;
  };
  for (const s of [-1, 1]) {
    g.add(at(box(L + 2 * T, H, T, wall), 0, H / 2 - 0.4, s * (W / 2 + T / 2)), at(box(L + 2 * T + 0.6, 0.8, T + 0.7, wood), 0, H - 0.1, s * (W / 2 + T / 2)));
    const side = (W - G) / 2;
    for (const q of [-1, 1]) {
      g.add(at(box(T, H, side, wall), s * (L / 2 + T / 2), H / 2 - 0.4, q * (G / 2 + side / 2)), at(box(T + 0.7, 0.8, side + T, wood), s * (L / 2 + T / 2), H - 0.1, q * (G / 2 + side / 2 + T / 2)), at(cyl(1.6, 14, legs, 1.2), s * (L / 2 - 4), -9.6, q * (W / 2 - 6)));
    }
    const colour = frames[s > 0 ? 1 : 0];
    for (const q of [-1, 1]) g.add(at(cyl(0.7, 13, colour), s * (L / 2 + 0.4), 6.4, q * (G / 2)));
    g.add(at(cyl(0.7, G + 1.4, colour), s * (L / 2 + 0.4), 12.8, 0, Math.PI / 2));
    const x0 = s * (L / 2 + 0.6), x1 = s * (L / 2 + D);
    for (let i = 0; i <= 12; i++) { const z = -G / 2 + (G * i) / 12; g.add(line([x0, 12.8, z], [x1, 8, z]), line([x1, 8, z], [x1, 0, z])); }
    for (let i = 0; i <= 3; i++) { g.add(line([x1, i * 2.66, -G / 2], [x1, i * 2.66, G / 2])); for (const q of [-1, 1]) g.add(line([x0, i * 2.66, (q * G) / 2], [x1, i * 2.66, (q * G) / 2])); }
  }
  const out = merge(g);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(L, W), std("#ffffff", 0.92, { map: pitch() }));
  at(floor, 0, 0, 0, -Math.PI / 2).receiveShadow = true;
  // Moving boards along the inside and outside of the long walls.
  const text = board();
  text.repeat.x = 1.55;
  const lit = new THREE.MeshBasicMaterial({ map: text });
  const boards = [[0, W / 2 - 0.03, Math.PI], [0, -W / 2 + 0.03, 0], [0, W / 2 + T + 0.03, 0]].map(([x, z, ry]) => at(new THREE.Mesh(new THREE.PlaneGeometry(L - 1, 4.6), lit), x, 3.1, z, 0, ry));
  out.add(floor, ...boards);

  const ball = new THREE.Mesh(new THREE.SphereGeometry(FIELD.ball, 32, 20), std("#ffffff", 0.4, {
    map: canvas(256, 128, (c, w, h) => { c.fillStyle = "#ff7f16"; c.fillRect(0, 0, w, h); c.fillStyle = "#b34a05"; for (let i = 0; i < 4; i++) c.fillRect((i * w) / 4 - 2, 0, 4, h); c.fillRect(0, h / 2 - 2, w, 4); }),
  }));
  ball.castShadow = true;
  ball.position.y = FIELD.ball;
  out.add(ball);
  return { group: out, ball, text };
};

export const buildRing = () => {
  const R = RING.radius;
  const g = new THREE.Group();
  g.add(at(cyl(R + 0.8, 3, std("#1d2526", 0.45), R + 1.6, 128), 0, -1.56, 0));
  g.add(at(cyl(R, 0.1, std("#f1f3ef", 0.45), R, 128), 0, -0.07, 0));
  const map = canvas(1024, 1024, (c, w) => {
    c.fillStyle = "#26282a";
    c.fillRect(0, 0, w, w);
    speckle(c, w, w, 30000, 0.05);
    c.strokeStyle = "rgba(255,255,255,.05)";
    for (let i = 0; i < 60; i++) { c.lineWidth = Math.random() * 2; c.beginPath(); c.arc(w * Math.random(), w * Math.random(), 60 + Math.random() * 200, Math.random() * 6, Math.random() * 6 + 1); c.stroke(); }
    c.fillStyle = "#8b3a1c";
    for (const s of [-1, 1]) c.fillRect(w / 2 + (s * 9 * w) / 110 - 5, w / 2 - 52, 10, 104);
  });
  const mat = new THREE.Mesh(new THREE.CircleGeometry(R - RING.border, 128), std("#ffffff", 0.5, { map }));
  g.add(at(mat, 0, 0, 0, -Math.PI / 2));
  shadows(g);
  return { group: g };
};

/** Flat fan that shows what a distance sensor can see; it fades out with distance. */
export const buildFan = (from, to, reach, color) => {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  for (let i = 0; i <= 20; i++) { const a = from + ((to - from) * i) / 20; s.lineTo(Math.sin(a) * reach, Math.cos(a) * reach); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { c: { value: new THREE.Color(color) }, a: { value: 0.2 }, t: { value: 0 }, r: { value: reach } },
    vertexShader: "varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "varying vec2 p; uniform vec3 c; uniform float a, t, r; void main(){ float d = length(p) / r; float w = smoothstep(0.75, 1.0, fract(d * 3.0 - t)); gl_FragColor = vec4(c, a * (1.0 - d) * (0.65 + w)); }",
  }));
  m.rotation.x = Math.PI / 2;
  return m;
};

export const buildConfetti = (n = 160) => {
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 0.9), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n);
  const cols = ["#63e0cf", "#ff9a3d", "#ffffff", "#2f7df0", "#ffd23d"].map((c) => new THREE.Color(c));
  const bits = Array.from({ length: n }, (_, i) => (mesh.setColorAt(i, cols[i % 5]), { p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler() }));
  const o = new THREE.Object3D();
  let life = 0;
  mesh.visible = mesh.frustumCulled = false;
  return {
    mesh,
    burst(x, z) {
      life = 3;
      mesh.visible = true;
      for (const b of bits) {
        b.p.set(x, 8, z);
        b.v.set((Math.random() - 0.5) * 70, 40 + Math.random() * 60, (Math.random() - 0.5) * 70);
        b.r.set(Math.random() * 6, Math.random() * 6, 0);
      }
    },
    update(dt) {
      if (life <= 0) return;
      life -= dt;
      bits.forEach((b, i) => {
        b.v.y -= 85 * dt;
        b.v.multiplyScalar(1 - 1.4 * dt);
        b.p.addScaledVector(b.v, dt);
        if (b.p.y < 0.2) { b.p.y = 0.2; b.v.set(0, 0, 0); } else { b.r.x += dt * 9; b.r.y += dt * 6; }
        o.position.copy(b.p);
        o.rotation.copy(b.r);
        o.scale.setScalar(Math.min(1, Math.max(0, life * 2)));
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (life <= 0) mesh.visible = false;
    },
  };
};
