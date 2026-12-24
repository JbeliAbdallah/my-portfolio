// Materials, studio lighting and loading of the Blender models.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { MATERIALS } from "./parts.js";

/** Strength of the shading baked in Blender: 1 assembled, 0 when the parts are apart. */
export const baked = { value: 1 };

export const makeMaterial = (name) => {
  const [color, roughness, x = {}] = MATERIALS[name];
  const coat = ["glass", "cell"].includes(name);
  const m = new (coat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ color, roughness, metalness: x.metal ?? 0, vertexColors: true });
  if (coat) Object.assign(m, { clearcoat: 1, clearcoatRoughness: 0.08 });
  if (x.glow) Object.assign(m, { emissive: new THREE.Color(x.glow), emissiveIntensity: 0.8 });
  m.name = name;
  m.userData.dissolve = { value: 1 };
  const print = x.print ? "1.0" : "0.0";
  m.onBeforeCompile = (s) => {
    s.uniforms.uBaked = baked;
    s.uniforms.uShow = m.userData.dissolve;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position;");
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec3 vP;
uniform float uBaked, uShow;
float h3(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      // Vertex colour holds occlusion, not colour.
      .replace("#include <color_fragment>", "if (uShow < 1.0 && n3(vP * 1.6) > uShow) discard;")
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor *= 0.92 + 0.16 * n3(vP * 1.3) + 0.08 * n3(vP * 9.0);")
      // Print layers: fine horizontal ridges that fade before they could shimmer.
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
if (${print} > 0.5) { float k = vP.y / 0.09, a = 1.0 - smoothstep(0.12, 0.5, fwidth(k));
  normal = normalize(normal + (viewMatrix * vec4(0.0, cos(k * 6.2832) * 0.17 * a, 0.0, 0.0)).xyz); }`)
      .replace("#include <aomap_fragment>", `float occ = mix(1.0, vColor.r, uBaked);
reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= mix(occ, 1.0, 0.15); reflectedLight.directDiffuse *= mix(1.0, occ, 0.55); reflectedLight.directSpecular *= occ;`);
  };
  m.customProgramCacheKey = () => `robot-${print}-${coat}`;
  return m;
};

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const files = new Map();
const load = (url) => {
  if (!files.has(url)) files.set(url, loader.loadAsync(url).catch((e) => { files.delete(url); throw e; }));
  return files.get(url);
};

/** One robot, ready to move. `info` comes from parts.js. */
export const loadRobot = async (url, info, colours = {}) => {
  const root = (await load(url)).scene.clone(true);
  const mats = {};
  const parts = Object.fromEntries(info.parts.map((p) => [p.id, { ...p, meshes: [], movers: [] }]));
  const spin = { L: [], R: [] }, gears = [];
  let kick = null, button = null, screen = null;
  root.traverse((o) => {
    const [kind, a, ratio] = o.name.split("_");
    if (kind === "part" && parts[a] && !parts[a].group) parts[a].group = o;
    if (kind === "spin" && ratio && !(o.isMesh && o.parent.name.startsWith("spin"))) spin[a].push([o, +ratio || 1]);
    if (kind === "kickgear" && !o.parent.name.startsWith("kickgear")) gears.push(o);
    if (kind === "kick" && !o.parent.name.startsWith("kick")) kick = o;
    if (kind === "button" && !o.parent.name.startsWith("button")) button = o;
    if (kind === "screen" && !o.parent.name.startsWith("screen")) screen = o;
  });
  for (const p of Object.values(parts)) {
    p.group.userData.part = p;
    for (const c of p.group.children) if (/^(spin|motor)/.test(c.name)) p.movers.push([c, c.position.x]);
    p.group.traverse((o) => {
      if (!o.isMesh) return;
      const name = o.material.name;
      const key = p.flex ? `flex-${name}` : name;
      if (!mats[key]) {
        mats[key] = makeMaterial(name);
        if (colours[name]) mats[key].color.set(colours[name]);
      }
      o.material = o.userData.solid = mats[key];
      o.castShadow = o.receiveShadow = true;
      p.meshes.push(o);
    });
    p.home = p.group.position.clone();
    p.box = new THREE.Box3().setFromObject(p.group);
    p.centre = p.box.getCenter(new THREE.Vector3());
    p.radius = p.box.getSize(new THREE.Vector3()).length() / 2;
  }
  const robot = {
    root, mats, info, parts: info.parts.map((p) => parts[p.id]),
    wheels: (l, r) => { for (const [o, k] of spin.L) o.rotation.x = l * k; for (const [o, k] of spin.R) o.rotation.x = r * k; },
    kick: (k, angle) => { if (kick) kick.rotation.x = -k * angle; for (const g of gears) g.rotation.x = k * 0.35; },
    show: () => {}, light: () => {}, press: () => {},
  };
  if (screen) {
    const cv = document.createElement("canvas");
    cv.width = 356;
    cv.height = 208;
    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.75), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25 }));
    face.rotation.x = -Math.PI / 2;
    face.position.y = 0.016;
    face.userData.solid = face.material;
    screen.add(face);
    let brick = screen;
    while (!brick.userData.part) brick = brick.parent;
    brick.userData.part.meshes.push(face);
    robot.show = (...lines) => {
      const c = cv.getContext("2d");
      c.fillStyle = "#8fa394";
      c.fillRect(0, 0, 356, 208);
      c.fillStyle = "#18241d";
      c.textAlign = "center";
      lines.forEach((t, i) => {
        c.font = `700 ${i ? 32 : 50}px "Courier New", monospace`;
        c.fillText(t, 178, 104 + (i - (lines.length - 1) / 2) * 56 + 15, 336);
      });
      tex.needsUpdate = true;
    };
    robot.light = (hex) => mats.led.emissive.set(hex ?? "#000000");
    const y = button.position.clone();
    const n = new THREE.Vector3(0, 1, 0).applyQuaternion(button.quaternion);
    robot.press = (k) => button.position.copy(y).addScaledVector(n, -0.12 * k);
    robot.show("EV3");
  }
  return robot;
};

/** Soft boxes around the robot, rendered once into the reflections. */
export const studioLight = (renderer) => {
  const s = new THREE.Scene();
  const panel = (color, power, w, h, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 24, 12), new THREE.MeshBasicMaterial({ color: "#30353a", side: THREE.BackSide })));
  panel("#fff4e4", 7, 13, 8, [-5, 13, 6]);
  panel("#eefaff", 6, 4, 14, [14, 4, 5]);
  panel("#f4fffb", 4.5, 3, 12, [-14, 3, 1]);
  panel("#e2fbf5", 5, 14, 3.5, [2, 7, -14]);
  panel("#ffffff", 1.4, 20, 20, [0, -14, 0]);
  const pm = new THREE.PMREMGenerator(renderer);
  const target = pm.fromScene(s, 0.015);
  pm.dispose();
  s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return target;
};
