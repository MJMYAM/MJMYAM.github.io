// Scene: one model that is the plan, the section and the materialised rooms.
import * as THREE from '../vendor/three.module.min.js';
import { LEVELS, levelById, ROOMS, SITE_NOTES, PLOT, SECTION, NIGHT_LAMPS, ROW } from './data.js';
import { buildModel, X, Z } from './geom.js';
import { buildTexture, TEXTURED, MATERIALS } from './textures.js';

export const PAPER = [0.957, 0.945, 0.918]; // #f4f1ea
export const INK = [0.09, 0.082, 0.063];
export const RED = [0.612, 0.239, 0.153]; // oxidized red #9c3d27
export const NR = 32; // reveal slots
const NG = 24; // night lamps
const DUSK = [0.84, 0.58, 0.47]; // horizon after sunset

const REVEAL_GLSL = /* glsl */ `
uniform float uCut;
uniform int uCount;
uniform vec4 uRevA[${NR}]; // origin.xyz, radius
uniform vec4 uRevB[${NR}]; // box min.xyz, vertical stretch
uniform vec4 uRevC[${NR}]; // box max.xyz, lamp strength
varying vec3 vWp;
float revealMask(vec3 p) {
  float m = 0.0;
  for (int i = 0; i < ${NR}; i++) {
    if (i >= uCount) break;
    vec3 q = step(uRevB[i].xyz, p) * step(p, uRevC[i].xyz);
    if (q.x * q.y * q.z < 0.5) continue;
    float d = length((p - uRevA[i].xyz) * vec3(1.0, uRevB[i].w, 1.0));
    m = max(m, 1.0 - smoothstep(uRevA[i].w - 0.22, uRevA[i].w + 0.22, d));
  }
  return m;
}
`;

const REVEAL_FULL_GLSL = /* glsl */ `
vec2 revealAt(vec3 p, vec3 n, out vec3 lamp) {
  float m = 0.0, e = 0.0;
  lamp = vec3(0.0);
  for (int i = 0; i < ${NR}; i++) {
    if (i >= uCount) break;
    vec3 lo = uRevB[i].xyz, hi = uRevC[i].xyz;
    vec3 q = step(lo, p) * step(p, hi);
    if (q.x * q.y * q.z < 0.5) continue;
    float r = uRevA[i].w;
    float d = length((p - uRevA[i].xyz) * vec3(1.0, uRevB[i].w, 1.0));
    float mi = 1.0 - smoothstep(r - 0.22, r + 0.22, d);
    m = max(m, mi);
    // narrow tinted front: rises just inside the radius, falls just outside it
    e = max(e, smoothstep(r - 0.5, r - 0.06, d) * (1.0 - smoothstep(r, r + 0.24, d)) * step(0.05, r));
    if (uRevC[i].w > 0.0) {
      vec3 lp = vec3((lo.x + hi.x) * 0.5, hi.y - 0.9, (lo.z + hi.z) * 0.5);
      vec3 L = lp - p;
      float dl = length(L);
      lamp += uRevC[i].w * mi * (max(dot(n, L / dl), 0.0) * 0.65 + 0.35) / (1.0 + 0.05 * dl * dl);
    }
  }
  return vec2(m, e);
}
`;

class Builder {
  constructor() { this.p = []; this.n = []; this.uv = []; this.i = []; }
  quad(a, b, c, d, n, uvs) {
    const k = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    for (let j = 0; j < 4; j++) this.n.push(n[0], n[1], n[2]);
    this.uv.push(...uvs);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  box(x0, y0, z0, x1, y1, z1) {
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0], [x0, z1, x1, z1, x1, z0, x0, z0]);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], [x0, z0, x1, z0, x1, z1, x0, z1]);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], [z1, y0, z0, y0, z0, y1, z1, y1]);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], [z0, y0, z1, y0, z1, y1, z0, y1]);
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], [x0, y0, x1, y0, x1, y1, x0, y1]);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], [x1, y0, x0, y0, x0, y1, x1, y1]);
  }
  top(x0, z0, x1, z1, y) {
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, 1, 0], [x0, z1, x1, z1, x1, z0, x0, z0]);
  }
  cyl(x, z, r, y0, y1, seg = 14) {
    for (let s = 0; s < seg; s++) {
      const a0 = (s / seg) * Math.PI * 2, a1 = ((s + 1) / seg) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const k = this.p.length / 3;
      this.p.push(x + c0 * r, y0, z + s0 * r, x + c1 * r, y0, z + s1 * r, x + c1 * r, y1, z + s1 * r, x + c0 * r, y1, z + s0 * r);
      this.n.push(c0, 0, s0, c1, 0, s1, c1, 0, s1, c0, 0, s0);
      this.uv.push(a0 * r, y0, a1 * r, y0, a1 * r, y1, a0 * r, y1);
      this.i.push(k, k + 2, k + 1, k, k + 3, k + 2);
      const t = this.p.length / 3;
      this.p.push(x, y1, z, x + c0 * r, y1, z + s0 * r, x + c1 * r, y1, z + s1 * r);
      this.n.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
      this.uv.push(x, z, x + c0 * r, z + s0 * r, x + c1 * r, z + s1 * r);
      this.i.push(t, t + 2, t + 1);
    }
  }
  sphere(x, y, z, r, ws = 14, hs = 9) {
    const k0 = this.p.length / 3;
    for (let j = 0; j <= hs; j++) {
      const ph = (j / hs) * Math.PI, sp = Math.sin(ph), cp = Math.cos(ph);
      for (let s = 0; s <= ws; s++) {
        const th = (s / ws) * Math.PI * 2;
        const nx = Math.cos(th) * sp, ny = cp, nz = Math.sin(th) * sp;
        // slightly lumpy so crowns do not read as perfect balls
        const rr = r * (1 + 0.07 * Math.sin(th * 3 + j) * Math.sin(ph * 4));
        this.p.push(x + nx * rr, y + ny * rr, z + nz * rr);
        this.n.push(nx, ny, nz);
        this.uv.push(th * r, ph * r);
      }
    }
    for (let j = 0; j < hs; j++) for (let s = 0; s < ws; s++) {
      const a = k0 + j * (ws + 1) + s, b = a + ws + 1;
      this.i.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.i);
    return g;
  }
}

const LINE_W = { wall: [0.95, 0.2], slab: [0.85, 0.16], furn: [0.5, 0.1], glass: [0.6, 0.75], leaf: [0.6, 0.3], stair: [0.55, 0.12] };

export function createScene({ canvas, tier, planYaw = 0, fontsReady = true }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(new THREE.Color().setRGB(PAPER[0], PAPER[1], PAPER[2], THREE.SRGBColorSpace), 1);

  const gl = renderer.getContext();
  const caps = {
    webgl2: renderer.capabilities.isWebGL2 !== false,
    halfFloat: !!gl.getExtension('EXT_color_buffer_half_float') || !!gl.getExtension('EXT_color_buffer_float'),
    samples: gl.getParameter(gl.MAX_SAMPLES) || 0,
    maxTex: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    aniso: renderer.capabilities.getMaxAnisotropy(),
  };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.08, 400);

  // ---------------------------------------------------------------- shared uniforms
  const U = {
    uCut: { value: SECTION },
    uCount: { value: 0 },
    uRevA: { value: Array.from({ length: NR }, () => new THREE.Vector4()) },
    uRevB: { value: Array.from({ length: NR }, () => new THREE.Vector4()) },
    uRevC: { value: Array.from({ length: NR }, () => new THREE.Vector4()) },
    uPaper: { value: new THREE.Vector3(...PAPER) },
    uInk: { value: new THREE.Vector3(...INK) },
    uTint: { value: new THREE.Vector3(...RED) },
    uTime: { value: 0 },
    uNight: { value: 0 },
    uStreet: { value: 0 },
    uHorizon: { value: new THREE.Vector3(...PAPER) },
    uGlowN: { value: Math.min(NG, NIGHT_LAMPS.length) },
    uGlow: { value: Array.from({ length: NG }, (_, i) => { const l = NIGHT_LAMPS[i]; return l ? new THREE.Vector4(X(l[0]), l[2], Z(l[1]), l[3]) : new THREE.Vector4(); }) },
  };

  function inkify(mat, opt = {}) {
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
        .replace('#include <fog_vertex>', '#include <fog_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform vec3 uPaper; uniform vec3 uTint; uniform float uTime; uniform float uNight; uniform float uStreet; uniform vec3 uHorizon; uniform int uGlowN; uniform vec4 uGlow[${NG}];\n${REVEAL_GLSL}\n${REVEAL_FULL_GLSL}`)
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vWp.y > uCut) discard;')
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          vec3 rvN = inverseTransformDirection(normal, viewMatrix);
          // the drawing is shaded from the flat face normal, so no texture relief shows through the ink
          vec3 rvF = normalize(vNormal);
          #ifdef DOUBLE_SIDED
            rvF *= faceDirection;
          #endif
          vec3 rvG = inverseTransformDirection(rvF, viewMatrix);
          vec3 rvLamp;
          vec2 rv = revealAt(vWp, rvN, rvLamp);
          ${opt.street ? 'rv = vec2(uStreet * (1.0 - smoothstep(mix(20.0, 44.0, uNight), mix(46.0, 78.0, uNight), length(vWp.xz))), 0.0);' : ''}
          reflectedLight.indirectDiffuse += rvLamp * vec3(1.0, 0.92, 0.80) * BRDF_Lambert(material.diffuseColor);
          if (uNight > 0.002) {
            vec3 gl = vec3(0.0);
            for (int i = 0; i < ${NG}; i++) {
              if (i >= uGlowN) break;
              vec3 L = uGlow[i].xyz - vWp;
              float dl = length(L);
              gl += uGlow[i].w * max(dot(rvN, L / dl), 0.0) / (1.0 + 0.4 * dl * dl);
            }
            reflectedLight.directDiffuse += uNight * gl * vec3(1.0, 0.70, 0.40) * BRDF_Lambert(material.diffuseColor);
          }
          ${opt.glass ? 'totalEmissiveRadiance += vec3(1.0, 0.60, 0.28) * uNight * 0.55;' : ''}
          ${opt.water ? `
          float fr = pow(1.0 - max(dot(normalize(vViewPosition), normal), 0.0), 3.0);
          float rip = sin(vWp.x * 9.0 + uTime * 0.9) * sin(vWp.z * 7.0 - uTime * 0.7);
          totalEmissiveRadiance += vec3(0.50, 0.58, 0.62) * (0.10 + 0.55 * fr) * (1.0 + 0.10 * rip);` : ''}`)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          float rvShade = rvG.y > 0.5 ? 1.0 : (rvG.y < -0.5 ? 0.90 : 0.955 - 0.045 * abs(rvG.x));
          vec3 rvInk = ${opt.street ? 'uHorizon' : 'uPaper * rvShade'};
          gl_FragColor.rgb = mix(rvInk, gl_FragColor.rgb, rv.x);
          ${opt.glass ? 'gl_FragColor.a = mix(gl_FragColor.a, 0.7, uNight * rv.x);' : ''}
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uTint, rv.y * 0.5);`);
    };
    mat.customProgramCacheKey = () => 'ink' + (opt.water ? 'w' : '') + (opt.street ? 's' : '') + (opt.glass ? 'g' : '');
    return mat;
  }

  const depthMat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depthMat.onBeforeCompile = (sh) => {
    sh.uniforms.uCut = U.uCut;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uCut; varying vec3 vWp;')
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vWp.y > uCut) discard;');
  };

  // ---------------------------------------------------------------- materials
  // Materials start as flat colours; textures are painted in afterwards (loadTextures) so a slow or
  // failed texture never holds back the drawing.
  const mats = {};
  for (const [name, def] of Object.entries(MATERIALS)) {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setRGB(def.color[0] / 255, def.color[1] / 255, def.color[2] / 255, THREE.SRGBColorSpace),
      roughness: def.rough,
      metalness: def.metal || 0,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    });
    if (name === 'glass') { m.transparent = true; m.opacity = 0.3; m.depthWrite = false; m.side = THREE.DoubleSide; }
    if (name === 'foliage') m.side = THREE.DoubleSide;
    mats[name] = inkify(m, { water: name === 'water', street: name === 'paving', glass: name === 'glass' });
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function loadTextures({ delay = 0, fail = false, onProgress } = {}) {
    const missing = [];
    let done = 0;
    for (const name of TEXTURED) {
      await wait(delay); // also yields, so the page stays responsive while textures are painted
      try {
        if (fail && (name === 'oak' || name === 'travertine')) throw new Error('simulated missing texture');
        const t = buildTexture(THREE, name, tier.texture, Math.min(tier.aniso, caps.aniso));
        const m = mats[name];
        m.map = t.map; m.color.set(0xffffff);
        if (t.roughnessMap) { m.roughnessMap = t.roughnessMap; m.roughness = 1; }
        if (t.normalMap) { m.normalMap = t.normalMap; m.normalScale.set(0.6, 0.6); }
        m.needsUpdate = true;
      } catch (err) {
        missing.push(name);
      }
      if (onProgress) onProgress(++done / TEXTURED.length);
    }
    return { missing };
  }

  // ---------------------------------------------------------------- model
  const model = buildModel();
  const builders = {};
  const B = (m) => (builders[m] || (builders[m] = new Builder()));
  const lp = [], lw = [], lk = [];
  const seg = (a, b, w, k) => { lp.push(a[0], a[1], a[2], b[0], b[1], b[2]); lw.push(w, w); lk.push(k, k); };
  const capP = [], capR = [], capT = [], capI = [];

  for (const b of model.boxes) {
    const x0 = X(b.u0), x1 = X(b.u1), z0 = Z(b.v0), z1 = Z(b.v1);
    B(b.mat).box(x0, b.y0, z0, x1, b.y1, z1);
    if (b.e) {
      const [w, k] = LINE_W[b.cls] || LINE_W.furn;
      for (const y of [b.y0, b.y1]) {
        seg([x0, y, z0], [x1, y, z0], w, k); seg([x1, y, z0], [x1, y, z1], w, k);
        seg([x1, y, z1], [x0, y, z1], w, k); seg([x0, y, z1], [x0, y, z0], w, k);
      }
      if (b.e === 1) for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) seg([x, b.y0, z], [x, b.y1, z], w, k);
    }
    if (b.cap) {
      const k = capP.length / 3;
      capP.push(x0, 0, z1, x1, 0, z1, x1, 0, z0, x0, 0, z0);
      for (let j = 0; j < 4; j++) { capR.push(b.y0, b.y1); capT.push(b.cap === 2 ? 0.0 : 1.0); }
      capI.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
  }
  for (const f of model.floors) B(f.mat).top(X(f.u0), Z(f.v0), X(f.u1), Z(f.v1), f.y);
  const circle = (x, y, z, r, w, n = 22) => {
    for (let s = 0; s < n; s++) {
      const a0 = (s / n) * Math.PI * 2, a1 = ((s + 1) / n) * Math.PI * 2;
      seg([x + Math.cos(a0) * r, y, z + Math.sin(a0) * r], [x + Math.cos(a1) * r, y, z + Math.sin(a1) * r], w, 0);
    }
  };
  for (const c of model.cyls) { B(c.mat).cyl(X(c.u), Z(c.v), c.r, c.y0, c.y1); circle(X(c.u), c.y1, Z(c.v), c.r, 0.5, 14); }
  for (const s of model.sphs) { B(s.mat).sphere(X(s.u), s.y, Z(s.v), s.r); circle(X(s.u), s.y, Z(s.v), s.r * 1.02, 0.42); }
  for (const l of model.lines) seg(l.a, l.b, l.w, 0.16);
  for (const a of model.arcs) for (let i = 0; i < a.pts.length - 1; i++) seg([X(a.pts[i][0]), a.y, Z(a.pts[i][1])], [X(a.pts[i + 1][0]), a.y, Z(a.pts[i + 1][1])], 0.4, 0);

  // street paving: four quads round the plot, shown only for the elevation chapters
  for (const [u0, v0, u1, v1] of [[-70, -62, 0, 78], [25, -62, 95, 78], [0, -62, 25, -0.2], [0, 16.3, 25, 78]]) B('paving').top(X(u0), Z(v0), X(u1), Z(v1), -0.45);

  const house = new THREE.Group();
  scene.add(house);
  for (const [name, b] of Object.entries(builders)) {
    const mesh = new THREE.Mesh(b.geometry(), mats[name] || mats.plaster);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.receiveShadow = name !== 'glass';
    mesh.castShadow = name !== 'glass' && name !== 'water' && name !== 'paving';
    mesh.customDepthMaterial = depthMat;
    if (name === 'glass') mesh.renderOrder = 5;
    house.add(mesh);
  }

  // ink lines
  const makeLineMat = (fade) => new THREE.ShaderMaterial({
    uniforms: { ...U, uFade: fade || { value: 1 } },
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      attribute float aW; attribute float aK;
      varying vec3 vWp; varying float vW; varying float vK;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vWp = w.xyz; vW = aW; vK = aK; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk; uniform float uFade;
      varying float vW; varying float vK;
      ${REVEAL_GLSL}
      void main() {
        if (vWp.y > uCut + 0.004) discard;
        float m = revealMask(vWp);
        gl_FragColor = vec4(uInk, vW * mix(1.0, vK, m) * uFade);
      }`,
  });
  const lineMat = makeLineMat();
  const makeLines = (p, w, k, mat = lineMat) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('aW', new THREE.Float32BufferAttribute(w, 1));
    g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1));
    const l = new THREE.LineSegments(g, mat);
    l.frustumCulled = false;
    l.renderOrder = 3;
    return l;
  };
  house.add(makeLines(lp, lw, lk));

  // ---------------------------------------------------------------- street row
  // Five fictional neighbours as plain stepped blocks. They exist only for the street chapters
  // and are never part of the plans, the sections or the room walk.
  const row = new THREE.Group();
  row.visible = false;
  scene.add(row);
  const massMat = inkify(new THREE.MeshStandardMaterial({
    color: new THREE.Color().setRGB(0.87, 0.855, 0.83, THREE.SRGBColorSpace), roughness: 0.92,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
  }));
  const rowHouses = [];
  for (const h of ROW.houses) {
    const v0 = (h.slot - ROW.slot) * ROW.pitch, b = new Builder();
    const p = [], w = [], k = [];
    const s3 = (a, c, lw2 = 0.8, kk = 0.2) => { p.push(...a, ...c); w.push(lw2, lw2); k.push(kk, kk); };
    const box = (u0, a, u1, c, y0, y1) => {
      const x0 = X(u0), x1 = X(u1), z0 = Z(v0 + a), z1 = Z(v0 + c);
      b.box(x0, y0, z0, x1, y1, z1);
      for (const y of [y0, y1]) { s3([x0, y, z0], [x1, y, z0]); s3([x1, y, z0], [x1, y, z1]); s3([x1, y, z1], [x0, y, z1]); s3([x0, y, z1], [x0, y, z0]); }
      for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) s3([x, y0, z], [x, y1, z]);
    };
    // window outlines drawn on a street-facing face: ink only, no glass
    const opening = (u, a, c, y0, y1) => {
      const x = X(u) - 0.02, z0 = Z(v0 + a), z1 = Z(v0 + c);
      s3([x, y0, z0], [x, y0, z1], 0.5, 0.5); s3([x, y1, z0], [x, y1, z1], 0.5, 0.5);
      s3([x, y0, z0], [x, y1, z0], 0.5, 0.5); s3([x, y0, z1], [x, y1, z1], 0.5, 0.5);
      s3([x, y0, (z0 + z1) / 2], [x, y1, (z0 + z1) / 2], 0.35, 0.5);
    };
    box(0, 0.12, 0.25, ROW.pitch - 0.12, -0.45, 1.9); // street wall
    box(2.2, 1.5, 23, 14.5, 0, h.h1);
    box(3.6, h.up[0], 21, h.up[1], h.h1, h.h2);
    box(9, h.rr[0], 15, h.rr[1], h.h2, h.h2 + 3.0);
    if (h.bal) box(1.0, h.bal[0], 2.2, h.bal[1], 4.3, 5.5);
    const j = (h.slot * 0.7) % 1.2; // a little variety from plot to plot
    opening(2.2, 2.6 + j, 6.6 + j, 0.5, 3.3); opening(2.2, 9.0 + j, 12.8 + j, 0.5, 3.3);
    opening(2.2, 3.0 + j, 6.0 + j, 5.6, 7.9); opening(2.2, 9.4 + j, 12.6 + j, 5.6, 7.9);
    opening(3.6, h.up[0] + 1.6, Math.min(h.up[0] + 5.2, h.up[1] - 1), h.h1 + 1.0, h.h1 + 3.0);
    // ground line of the plot
    s3([X(-4), -0.45, Z(v0)], [X(-4), -0.45, Z(v0 + ROW.pitch)], 0.9, 0.9);
    const mesh = new THREE.Mesh(b.geometry(), massMat);
    mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true; mesh.customDepthMaterial = depthMat;
    const fade = { value: 0 };
    row.add(mesh, makeLines(p, w, k, makeLineMat(fade)));
    rowHouses.push({ mesh, fade, slot: h.slot, top: h.h2 + 3.0, v: v0 + ROW.pitch / 2 });
  }

  // section caps: one quad per solid, lifted to the cut plane in the vertex shader
  {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(capP, 3));
    g.setAttribute('aR', new THREE.Float32BufferAttribute(capR, 2));
    g.setAttribute('aT', new THREE.Float32BufferAttribute(capT, 1));
    g.setIndex(capI);
    const m = new THREE.ShaderMaterial({
      uniforms: U,
      vertexShader: /* glsl */ `
        uniform float uCut; attribute vec2 aR; attribute float aT; varying float vOn; varying float vT; varying vec2 vP;
        void main() {
          vOn = step(aR.x + 0.001, uCut) * step(uCut, aR.y - 0.001); vT = aT; vP = position.xz;
          vec3 p = vec3(position.x, uCut - 0.0015, position.z);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uInk; uniform vec3 uPaper; varying float vOn; varying float vT; varying vec2 vP;
        void main() {
          if (vOn < 0.5) discard;
          // walls: solid poché. joinery: light diagonal hatch.
          float h = step(0.72, fract((vP.x + vP.y) * 9.0));
          vec3 light = mix(uPaper * 0.93, uPaper * 0.72, h);
          gl_FragColor = vec4(mix(light, uInk * 1.25, vT), 1.0);
        }`,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.frustumCulled = false;
    mesh.renderOrder = 2;
    house.add(mesh);
  }

  // ---------------------------------------------------------------- pivot door
  const door = new THREE.Group();
  if (model.pivot) {
    const pv = model.pivot, hinge = 0.35, len = pv.b - pv.a;
    door.position.set(X(pv.c), 0, Z(pv.a + hinge));
    const b = new Builder();
    b.box(-0.035, pv.y0 + 0.02, -hinge + 0.01, 0.035, pv.y1 - 0.02, len - hinge - 0.01);
    const mesh = new THREE.Mesh(b.geometry(), mats.steel);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.customDepthMaterial = depthMat;
    door.add(mesh);
    const p = [], w = [], k = [];
    const x0 = -0.035, x1 = 0.035, y0 = pv.y0 + 0.02, y1 = pv.y1 - 0.02, z0 = -hinge + 0.01, z1 = len - hinge - 0.01;
    const s2 = (a, c) => { p.push(...a, ...c); w.push(0.9, 0.9); k.push(0.3, 0.3); };
    for (const y of [y0, y1]) { s2([x0, y, z0], [x1, y, z0]); s2([x1, y, z0], [x1, y, z1]); s2([x1, y, z1], [x0, y, z1]); s2([x0, y, z1], [x0, y, z0]); }
    for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) s2([x, y0, z], [x, y1, z]);
    // vertical slats on both faces
    for (let z = z0 + 0.1; z < z1 - 0.05; z += 0.1) for (const x of [x0 - 0.002, x1 + 0.002]) { p.push(x, y0 + 0.06, z, x, y1 - 0.06, z); w.push(0.55, 0.55); k.push(0.5, 0.5); }
    door.add(makeLines(p, w, k));
    scene.add(door);
  }

  // ---------------------------------------------------------------- light
  const hemi = new THREE.HemisphereLight(new THREE.Color(0.80, 0.86, 0.96), new THREE.Color(0.86, 0.76, 0.62), 1.15);
  scene.add(hemi);
  scene.add(new THREE.AmbientLight(0xfff4e6, 0.35));
  const sun = new THREE.DirectionalLight(new THREE.Color(1.0, 0.86, 0.68), 3.4);
  // late afternoon from the street side (illustrative orientation); the sun rises on the service
  // side for the last elevation, and stands higher when a materialised plan is read from above
  // The day runs along an illustrative arc: up behind the row in the morning, over the roofs at
  // noon, round to the street by late afternoon (the site orientation is not surveyed).
  const sunDir = new THREE.Vector3();
  const SUN_AM = [0.74, 0.30, 0.30], SUN_NOON = [0.05, 1.30, 0.42], SUN_PM = [-0.62, 0.55, 0.56];
  let sunKey = '', sunReach = 46;
  function setSun(morning, high, day = 1) {
    const d = Math.round(day * 240) / 240;
    const key = `${morning}|${high.toFixed(2)}|${d}|${sunReach}`;
    if (key === sunKey) return false;
    sunKey = key;
    const a = (1 - d) * (1 - d), b = 2 * d * (1 - d), c = d * d;
    sunDir.set(a * SUN_AM[0] + b * SUN_NOON[0] + c * SUN_PM[0], a * SUN_AM[1] + b * SUN_NOON[1] + c * SUN_PM[1], a * SUN_AM[2] + b * SUN_NOON[2] + c * SUN_PM[2]);
    if (morning) sunDir.x = -sunDir.x;
    sunDir.y += 1.5 * high; sunDir.z -= 0.2 * high;
    sunDir.normalize();
    sun.position.copy(sun.target.position).addScaledVector(sunDir, sunReach);
    return true;
  }
  // the shadow frustum covers one plot for the walk and the whole row for the street chapters
  let wideOn = null;
  function setShadowWide(on) {
    if (on === wideOn) return false;
    wideOn = on;
    const r = on ? 58 : 21;
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: on ? 10 : 4, far: on ? 215 : 95 });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.bias = on ? -0.00035 : -0.0005;
    sun.shadow.normalBias = on ? 0.09 : 0.035;
    sunReach = on ? 110 : 46;
    return true;
  }
  sun.target.position.set(0, 4, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(tier.shadow, tier.shadow);
  setShadowWide(false);
  setSun(0, 0);
  scene.add(sun, sun.target);

  // shadow catcher on the paper ground
  const catcher = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.ShadowMaterial({ opacity: 0, transparent: true, depthWrite: false }));
  catcher.rotation.x = -Math.PI / 2;
  catcher.position.y = -0.46;
  catcher.receiveShadow = true;
  catcher.renderOrder = 1;
  scene.add(catcher);

  // sky: paper at the horizon, pale late-afternoon blue above
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(110, 24, 12),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      uniforms: { uPaper: U.uPaper, uHorizon: U.uHorizon, uNight: U.uNight, uAmt: { value: 0 } },
      vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: /* glsl */ `
        uniform vec3 uPaper; uniform vec3 uHorizon; uniform float uNight; uniform float uAmt; varying vec3 vD;
        void main() {
          float h = clamp(vD.y, 0.0, 1.0);
          vec3 top = mix(vec3(0.74, 0.82, 0.90), vec3(0.13, 0.18, 0.36), uNight);
          vec3 warm = mix(vec3(0.98, 0.93, 0.84), vec3(0.86, 0.60, 0.50), uNight);
          vec3 c = mix(warm, top, smoothstep(0.02, mix(0.55, 0.42, uNight), h));
          c = mix(uHorizon, c, smoothstep(0.0, 0.10, vD.y));
          gl_FragColor = vec4(mix(uPaper, c, uAmt), 1.0);
        }`,
    }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  // ---------------------------------------------------------------- labels and sheet annotations
  const labelGroups = {};
  const allLabels = [];
  const anno = new THREE.Group();
  scene.add(anno);
  const pxPerM = tier.label;
  const monoFont = fontsReady ? '"IBM Plex Mono", ui-monospace, Menlo, monospace' : 'ui-monospace, Menlo, monospace';

  function textPlane(lines, color) {
    // lines: [{ text, em (metres), weight, alpha }]
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    const setFont = (l) => { ctx.font = `${l.weight || 500} ${Math.round(l.em * pxPerM)}px ${monoFont}`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${(l.track ?? 0.08) * l.em * pxPerM}px`; };
    let w = 0, h = 0;
    for (const l of lines) { setFont(l); l.w = ctx.measureText(l.text).width; w = Math.max(w, l.w); h += l.em * pxPerM * 1.35; }
    c.width = Math.ceil(w + 8); c.height = Math.ceil(h + 6);
    let y = 3;
    for (const l of lines) {
      setFont(l);
      ctx.textBaseline = 'top'; ctx.textAlign = 'center';
      ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${l.alpha ?? 1})`;
      ctx.fillText(l.text, c.width / 2 + ('letterSpacing' in ctx ? (l.track ?? 0.08) * l.em * pxPerM * 0.5 : 0), y + l.em * pxPerM * 0.16);
      y += l.em * pxPerM * 1.35;
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(4, caps.aniso);
    t.generateMipmaps = true;
    const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, opacity: 0 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(c.width / pxPerM, c.height / pxPerM), m);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = 8;
    mesh.userData.rot = 0;
    allLabels.push(mesh);
    return mesh;
  }
  const inkRGB = INK.map((v) => Math.round(v * 255)), redRGB = RED.map((v) => Math.round(v * 255));
  const TAGS = { 'Stair hall': 'STAIR', 'Open kitchen · Dining': 'KITCHEN · DINING' };
  for (const L of LEVELS) { labelGroups[L.id] = new THREE.Group(); scene.add(labelGroups[L.id]); }
  for (const r of ROOMS) {
    if (!r.name) continue;
    const L = levelById[r.level], q = r.rects[0];
    const at = r.label || [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2];
    const lines = [{ text: (TAGS[r.name] || r.name).toUpperCase(), em: r.short ? 0.29 : 0.4 }];
    if (r.dims && !r.short) lines.push({ text: `${r.dims[0].toFixed(2)} × ${r.dims[1].toFixed(2)}`, em: 0.3, weight: 400, alpha: 0.7, track: 0.02 });
    const mesh = textPlane(lines, inkRGB);
    mesh.position.set(X(at[0]), L.y + (r.yOff || 0) + 0.05, Z(at[1]));
    labelGroups[r.level].add(mesh);
  }

  // dimension lines with extension ticks, scale bar, plot outline, site notes
  const redLine = new THREE.LineBasicMaterial({ color: new THREE.Color().setRGB(...RED, THREE.SRGBColorSpace), transparent: true, opacity: 0, depthTest: false, toneMapped: false });
  const greyLine = new THREE.LineBasicMaterial({ color: new THREE.Color().setRGB(...INK, THREE.SRGBColorSpace), transparent: true, opacity: 0, depthTest: false, toneMapped: false });
  {
    const rp = [], gp = [];
    const R2 = (u0, v0, u1, v1) => rp.push(X(u0), 0, Z(v0), X(u1), 0, Z(v1));
    const G2 = (u0, v0, u1, v1) => gp.push(X(u0), 0, Z(v0), X(u1), 0, Z(v1));
    const OFF = 2.3, T = 0.22;
    // long side
    R2(0, -OFF, PLOT.w, -OFF); R2(0, -0.45, 0, -OFF - 0.4); R2(PLOT.w, -0.45, PLOT.w, -OFF - 0.4);
    R2(-T, -OFF + T, T, -OFF - T); R2(PLOT.w - T, -OFF + T, PLOT.w + T, -OFF - T);
    // street side
    R2(-OFF, 0, -OFF, PLOT.d); R2(-0.45, 0, -OFF - 0.4, 0); R2(-0.45, PLOT.d, -OFF - 0.4, PLOT.d);
    R2(-OFF - T, T, -OFF + T, -T); R2(-OFF - T, PLOT.d + T, -OFF + T, PLOT.d - T);
    // scale bar 0-5 m
    const sv = PLOT.d + 1.75;
    R2(0, sv, 5, sv); for (let i = 0; i <= 5; i++) R2(i, sv, i, sv - (i % 5 === 0 ? 0.34 : 0.2));
    R2(0, sv - 0.1, 1, sv - 0.1); R2(2, sv - 0.1, 3, sv - 0.1); R2(4, sv - 0.1, 5, sv - 0.1);
    // plot outline
    G2(0, 0, PLOT.w, 0); G2(PLOT.w, 0, PLOT.w, PLOT.d); G2(PLOT.w, PLOT.d, 0, PLOT.d); G2(0, PLOT.d, 0, 0);
    const mk = (p, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.renderOrder = 7; return l; };
    anno.add(mk(rp, redLine), mk(gp, greyLine));
    const put = (mesh, u, v, rot = 0, kind = 'edge') => { mesh.position.set(X(u), 0.02, Z(v)); mesh.userData.rot = rot; mesh.userData.kind = kind; anno.add(mesh); };
    put(textPlane([{ text: '25.00', em: 0.42, track: 0.04 }], redRGB), PLOT.w / 2, -OFF - 0.5);
    put(textPlane([{ text: '16.00', em: 0.42, track: 0.04 }], redRGB), -OFF - 0.5, PLOT.d / 2, 90);
    put(textPlane([{ text: '0', em: 0.34 }], redRGB), 0, sv + 0.5, 0, 'tick');
    put(textPlane([{ text: '5 m', em: 0.34 }], redRGB), 5, sv + 0.5, 0, 'tick');
    for (const n of SITE_NOTES) put(textPlane([{ text: n.text, em: 0.36, alpha: 0.55, track: 0.22 }], inkRGB), n.at[0], n.at[1], n.rot);
  }
  function setPlanYaw(deg) {
    // turning the text with the sheet keeps it upright on screen when the plan is rotated for portrait
    // Notes that run along a plot edge swap direction with the sheet: what was vertical on a landscape
    // sheet lies flat on a portrait one, and the other way round.
    for (const m of allLabels) {
      const rot = m.userData.rot || 0;
      const a = deg === 0 || m.userData.kind !== 'edge' ? deg + rot : (rot === 0 ? 0 : deg);
      m.rotation.y = (a * Math.PI) / 180;
    }
  }
  setPlanYaw(planYaw);

  // street-row notes stand upright in the façade plane and face the street
  const upright = (lines, color, v, y) => {
    const m = textPlane(lines, color);
    allLabels.pop(); // these do not turn with the plan sheet
    m.rotation.set(0, -Math.PI / 2, 0);
    m.position.set(X(-0.6), y, Z(v));
    return m;
  };
  for (const h of rowHouses) {
    h.label = upright([{ text: 'NEIGHBOUR', em: 0.95, alpha: 0.6, track: 0.2 }, { text: 'ILLUSTRATIVE', em: 0.62, weight: 400, alpha: 0.5, track: 0.16 }], inkRGB, h.v, h.top + 2.1);
    row.add(h.label);
  }
  const mark = new THREE.Group();
  mark.visible = false;
  scene.add(mark);
  const markLine = new THREE.LineBasicMaterial({ color: new THREE.Color().setRGB(...RED, THREE.SRGBColorSpace), transparent: true, opacity: 0, depthTest: false, toneMapped: false });
  {
    const q = [], x = X(-0.6), y0 = -0.45, y1 = 19.6, z0 = Z(0), z1 = Z(PLOT.d), c = 1.6, dy = -2.4, tk = 0.45;
    const L3 = (a, b) => q.push(x, a[0], a[1], x, b[0], b[1]);
    // corner brackets round the villa's street front
    L3([y0, z0], [y0 + c, z0]); L3([y0, z0], [y0, z0 + c]); L3([y0, z1], [y0 + c, z1]); L3([y0, z1], [y0, z1 - c]);
    L3([y1, z0], [y1 - c, z0]); L3([y1, z0], [y1, z0 + c]); L3([y1, z1], [y1 - c, z1]); L3([y1, z1], [y1, z1 - c]);
    // width dimension below the pavement line
    L3([dy, z0], [dy, z1]); L3([y0 - 0.5, z0], [dy - 0.6, z0]); L3([y0 - 0.5, z1], [dy - 0.6, z1]);
    L3([dy - tk, z0 - tk], [dy + tk, z0 + tk]); L3([dy - tk, z1 - tk], [dy + tk, z1 + tk]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(q, 3));
    const l = new THREE.LineSegments(g, markLine);
    l.frustumCulled = false; l.renderOrder = 7;
    mark.add(l, upright([{ text: 'THE VILLA', em: 1.15, track: 0.24 }], redRGB, PLOT.d / 2, y1 + 1.5), upright([{ text: '16.00', em: 0.95, track: 0.04 }], redRGB, PLOT.d / 2, dy - 1.1));
  }

  // ---------------------------------------------------------------- frame state
  let lastCut = null, lastDoor = null, lastRow = -1, size = { w: 1, h: 1 };
  const tmp = new THREE.Vector3();

  function resize(w, h, dpr) {
    size = { w, h };
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  const DAY = { sun: sun.color.clone(), sky: hemi.color.clone(), ground: hemi.groundColor.clone() };
  const NIGHT = { sun: new THREE.Color(0.5, 0.58, 0.9), sky: new THREE.Color(0.3, 0.38, 0.72), ground: new THREE.Color(0.22, 0.2, 0.24) };
  const amb = scene.children.find((o) => o.isAmbientLight);
  const clear = new THREE.Color();
  let lastNight = -1;
  function setNight(n) {
    if (n === lastNight) return;
    lastNight = n;
    U.uNight.value = n;
    U.uHorizon.value.set(PAPER[0] + (DUSK[0] - PAPER[0]) * n, PAPER[1] + (DUSK[1] - PAPER[1]) * n, PAPER[2] + (DUSK[2] - PAPER[2]) * n);
    sun.intensity = 3.4 * (1 - 0.95 * n);
    sun.color.copy(DAY.sun).lerp(NIGHT.sun, n);
    hemi.intensity = 1.15 * (1 - 0.66 * n);
    hemi.color.copy(DAY.sky).lerp(NIGHT.sky, n);
    hemi.groundColor.copy(DAY.ground).lerp(NIGHT.ground, n);
    amb.intensity = 0.35 * (1 - 0.6 * n);
    clear.setRGB(U.uHorizon.value.x, U.uHorizon.value.y, U.uHorizon.value.z, THREE.SRGBColorSpace);
    renderer.setClearColor(clear, 1);
  }

  // state: { cam, door 0..1, reveals:[{o:[x,y,z], r, lo:[..], hi:[..], stretch, lamp}], planAmt, levelAmt:{id:0..1}, planY, shift (px), skyAmt, shadowAmt, time }
  function update(s) {
    const c = s.cam;
    camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
    camera.up.set(0, 1, 0);
    camera.lookAt(c.target[0], c.target[1], c.target[2]);
    camera.fov = c.fov;
    camera.near = Math.max(0.08, c.dist - 75);
    camera.far = Math.max(320, c.dist + 160);
    if (s.shift) camera.setViewOffset(size.w, size.h, 0, -s.shift, size.w, size.h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();

    U.uCut.value = c.cut;
    U.uTime.value = s.time || 0;
    U.uStreet.value = s.street || 0;
    setNight(s.night || 0);
    const n = Math.min(NR, s.reveals.length);
    U.uCount.value = n;
    for (let i = 0; i < n; i++) {
      const e = s.reveals[i];
      U.uRevA.value[i].set(e.o[0], e.o[1], e.o[2], e.r);
      U.uRevB.value[i].set(e.lo[0], e.lo[1], e.lo[2], e.stretch);
      U.uRevC.value[i].set(e.hi[0], e.hi[1], e.hi[2], e.lamp);
    }
    door.rotation.y = (s.door || 0) * 1.43;

    // street row
    row.visible = !!s.row;
    if (row.visible) for (const h of rowHouses) {
      const a = Math.min(1, Math.max(0, (s.rowDraw || 0) - h.slot));
      h.fade.value = a; h.mesh.visible = a > 0.02;
      h.label.visible = a > 0.02; h.label.material.opacity = a * (1 - 0.75 * (s.mark || 0));
    }
    const rowKey = row.visible ? rowHouses.filter((h) => h.mesh.visible).length + 1 : 0;
    if (rowKey !== lastRow) { lastRow = rowKey; renderer.shadowMap.needsUpdate = true; }
    mark.visible = (s.mark || 0) > 0.01;
    markLine.opacity = s.mark || 0;
    for (const m of mark.children) if (m.isMesh) m.material.opacity = s.mark || 0;
    catcher.material.opacity = (0.2 + 0.12 * (s.row || 0)) * s.shadowAmt;

    const wideMoved = setShadowWide(!!s.wide);
    const sunMoved = setSun(s.morning || 0, s.planAmt, s.day == null ? 1 : s.day) || wideMoved;
    if (sunMoved || lastCut !== c.cut || lastDoor !== s.door) { renderer.shadowMap.needsUpdate = true; lastCut = c.cut; lastDoor = s.door; }

    for (const L of LEVELS) {
      const a = (s.levelAmt[L.id] || 0) * s.planAmt;
      const g = labelGroups[L.id];
      g.visible = a > 0.01;
      if (g.visible) for (const m of g.children) m.material.opacity = a;
    }
    anno.visible = s.planAmt > 0.01;
    anno.position.y = s.planY;
    redLine.opacity = s.planAmt * 0.95;
    greyLine.opacity = s.planAmt * 0.45;
    for (const m of anno.children) if (m.isMesh) m.material.opacity = s.planAmt;

    sky.position.copy(camera.position);
    sky.material.uniforms.uAmt.value = s.skyAmt;
    catcher.visible = s.shadowAmt > 0.01 && c.cut > catcher.position.y;
  }

  function render() { renderer.render(scene, camera); }

  function dispose() {
    renderer.dispose();
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
  }

  return { renderer, scene, camera, model, caps, update, render, resize, setPlanYaw, loadTextures, dispose, THREE };
}
