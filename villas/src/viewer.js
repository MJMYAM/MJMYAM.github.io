/* Villa viewer — original code. Builds a walkable 3D house from house-config.json.
   Expects `THREE` (namespace object) and `OrbitControls` in scope (inlined by build.mjs). */
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const isTouch = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
if (isTouch) document.body.classList.add('touch');

let CFG = JSON.parse(document.getElementById('house-config').textContent);
let variant = null;

/* ---------------- toast ---------------- */
let toastT;
function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}

/* ---------------- config helpers ---------------- */
const OPEN_TYPES = new Set(['corridor', 'void', 'court', 'garden', 'pool', 'terrace', 'balcony']);
const OUTDOOR = new Set(['court', 'garden', 'pool', 'terrace', 'balcony', 'void']);
const TYPE_AR = { bedroom: 'غرفة نوم', master: 'غرفة نوم رئيسية', bath: 'حمام', kitchen: 'مطبخ', living: 'معيشة', dining: 'طعام', diwaniya: 'ديوانية', reception: 'استقبال', store: 'مخزن', corridor: 'ممر', void: 'فراغ مفتوح', court: 'حوش', garden: 'حديقة', pool: 'مسبح', terrace: 'سطح/تراس', balcony: 'بلكون', dressing: 'غرفة ملابس', prayer: 'مصلى', office: 'مكتب', studio: 'استوديو', laundry: 'غسيل', mech: 'ميكانيك' };
function activeLevels() {
  return CFG.levels.filter(l => !l.variant || l.variant === variant).slice().sort((a, b) => a.elev - b.elev);
}
function roomWalls(r) {
  if (r.walls) return r.walls;
  return OPEN_TYPES.has(r.type) ? [] : ['n', 's', 'e', 'w'];
}
function edgeOf(r, side) { // returns {axis, c, a0, a1}; axis 'x' => runs along x at z=c
  const [x, z, w, d] = r.r;
  if (side === 'n') return { axis: 'x', c: z, a0: x, a1: x + w };
  if (side === 's') return { axis: 'x', c: z + d, a0: x, a1: x + w };
  if (side === 'w') return { axis: 'z', c: x, a0: z, a1: z + d };
  return { axis: 'z', c: x + w, a0: z, a1: z + d };
}
function openingsOf(r, key, defW, sill, head) {
  const out = [];
  for (let o of (r[key] || [])) {
    if (typeof o === 'string') o = { s: o };
    const e = edgeOf(r, o.s);
    const len = e.a1 - e.a0;
    let w = o.w || (key === 'win' ? Math.min(2.4, len * 0.5) : defW);
    w = Math.min(w, len - 0.3);
    const t = o.t == null ? 0.5 : o.t;
    let m = e.a0 + t * len; m = clamp(m, e.a0 + w / 2 + 0.15, e.a1 - w / 2 - 0.15);
    out.push({ axis: e.axis, c: e.c, a0: m - w / 2, a1: m + w / 2, y0: sill, y1: head, kind: key });
  }
  return out;
}

/* ---------------- renderer / scene ---------------- */
const canvas = $('#c');
let renderer;
function glOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
const FORCE_NOGL = /[?&]nogl\b/.test(location.search);
if (!FORCE_NOGL && glOK()) {
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false });
  } catch (e) { renderer = null; }
}

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.05, 2000);
const walkCam = new THREE.PerspectiveCamera(72, innerWidth / innerHeight, 0.05, 1200);
const orthoCam = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 500);
let controls, orthoControls;

const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
const SKY_DAY = new THREE.Color('#bcd3e2'), SKY_DUSK = new THREE.Color('#e8b48a'), SKY_NIGHT = new THREE.Color('#1c2533');
scene.background = SKY_DAY.clone();
scene.fog = new THREE.Fog(scene.background, 120, 600);
const hemi = new THREE.HemisphereLight(0xffffff, 0x9b8f7c, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -32; sun.shadow.camera.right = 32; sun.shadow.camera.top = 32; sun.shadow.camera.bottom = -32;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 160; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const interiorLight = new THREE.PointLight(0xfff1dc, 0, 14, 1.6);
scene.add(interiorLight);

/* ---------------- textures & materials ---------------- */
function canvasTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T = {
  marble: canvasTex(256, (g, s) => {
    g.fillStyle = '#ece8e0'; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(160,150,135,.25)'; g.lineWidth = 1;
    for (let i = 0; i < 9; i++) { g.beginPath(); let x = rnd() * s, y = 0; g.moveTo(x, y); while (y < s) { x += (rnd() - .5) * 30; y += 14; g.lineTo(x, y); } g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.strokeRect(0, 0, s, s);
  }),
  wood: canvasTex(256, (g, s) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(30,${30 + rnd() * 10}%,${52 + rnd() * 8}%)`; g.fillRect(0, i * s / 8, s, s / 8); }
    g.strokeStyle = 'rgba(70,40,20,.18)';
    for (let i = 0; i < 40; i++) { g.beginPath(); const y = rnd() * s; g.moveTo(0, y); g.bezierCurveTo(s / 3, y + 4, 2 * s / 3, y - 4, s, y); g.stroke(); }
  }),
  tile: canvasTex(128, (g, s) => { g.fillStyle = '#dfe3e3'; g.fillRect(0, 0, s, s); g.strokeStyle = '#b9c0c0'; g.lineWidth = 2; g.strokeRect(1, 1, s / 2 - 2, s / 2 - 2); g.strokeRect(s / 2 + 1, 1, s / 2 - 2, s / 2 - 2); g.strokeRect(1, s / 2 + 1, s / 2 - 2, s / 2 - 2); g.strokeRect(s / 2 + 1, s / 2 + 1, s / 2 - 2, s / 2 - 2); }),
  paver: canvasTex(128, (g, s) => { g.fillStyle = '#cdbfa8'; g.fillRect(0, 0, s, s); g.strokeStyle = '#a89a83'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * s / 4); g.lineTo(s, i * s / 4); g.stroke(); } for (let j = 0; j < 4; j++) for (let i = 0; i <= 2; i++) { const x = i * s / 2 + (j % 2) * s / 4; g.beginPath(); g.moveTo(x, j * s / 4); g.lineTo(x, (j + 1) * s / 4); g.stroke(); } }),
  grass: canvasTex(128, (g, s) => { g.fillStyle = '#6f9a4a'; g.fillRect(0, 0, s, s); for (let i = 0; i < 900; i++) { g.fillStyle = `hsl(${85 + rnd() * 25},45%,${30 + rnd() * 20}%)`; g.fillRect(rnd() * s, rnd() * s, 1, 3); } }),
  plaster: canvasTex(128, (g, s) => { g.fillStyle = '#ebe5d9'; g.fillRect(0, 0, s, s); for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '255,255,255' : '120,110,95'},.06)`; g.fillRect(rnd() * s, rnd() * s, 2, 2); } }),
  asphalt: canvasTex(128, (g, s) => { g.fillStyle = '#5a5e62'; g.fillRect(0, 0, s, s); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${rnd() * .08})`; g.fillRect(rnd() * s, rnd() * s, 1, 1); } }),
  sand: canvasTex(128, (g, s) => { g.fillStyle = '#d9c7a3'; g.fillRect(0, 0, s, s); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(110,90,60,${rnd() * .12})`; g.fillRect(rnd() * s, rnd() * s, 1, 1); } }),
  carpet: canvasTex(128, (g, s) => { g.fillStyle = '#8c2f2b'; g.fillRect(0, 0, s, s); g.strokeStyle = '#d9b46a'; g.lineWidth = 4; g.strokeRect(10, 10, s - 20, s - 20); g.strokeRect(30, 30, s - 60, s - 60); g.fillStyle = '#1f3a5a'; g.beginPath(); g.arc(s / 2, s / 2, 18, 0, 7); g.fill(); })
};
function M(opt) { return new THREE.MeshStandardMaterial(Object.assign({ roughness: .8, metalness: 0, side: THREE.FrontSide }, opt)); }
const MAT = {
  extWall: M({ map: T.plaster, color: 0xffffff, roughness: .92 }),
  wall: M({ color: 0xf4f1eb, roughness: .9, side: THREE.DoubleSide }),
  slab: M({ color: 0xd9d4ca, roughness: .9 }),
  marble: M({ map: T.marble, roughness: .35 }),
  wood: M({ map: T.wood, roughness: .6 }),
  tile: M({ map: T.tile, roughness: .4 }),
  paver: M({ map: T.paver, roughness: .9 }),
  grass: M({ map: T.grass, roughness: 1 }),
  concrete: M({ color: 0xbdb8ae, roughness: .95 }),
  roof: M({ color: 0xd8d2c6, roughness: .95 }),
  water: new THREE.MeshStandardMaterial({ color: 0x2b8fc2, roughness: .08, metalness: .1, transparent: true, opacity: .82 }),
  poolTile: M({ color: 0x7fc6e0, roughness: .4 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x9cc3d6, roughness: .05, metalness: .3, transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide }),
  rail: new THREE.MeshStandardMaterial({ color: 0xbfd8e2, roughness: .05, metalness: .2, transparent: true, opacity: .28, depthWrite: false, side: THREE.DoubleSide }),
  frame: M({ color: 0x3a3936, roughness: .5, metalness: .4 }),
  steel: M({ color: 0x8b9196, roughness: .35, metalness: .7 }),
  stair: M({ map: T.marble, roughness: .35 }),
  fabric: M({ color: 0xcfc4b0, roughness: 1 }),
  fabric2: M({ color: 0x6f7a72, roughness: 1 }),
  majlis: M({ color: 0x8a6d4a, roughness: 1 }),
  cushion: M({ color: 0xe7dcc6, roughness: 1 }),
  bed: M({ color: 0xf6f3ee, roughness: 1 }),
  darkwood: M({ color: 0x5b4330, roughness: .6 }),
  white: M({ color: 0xffffff, roughness: .3 }),
  counter: M({ color: 0x2f3237, roughness: .3 }),
  cabinet: M({ color: 0xe9e2d6, roughness: .6 }),
  carpet: M({ map: T.carpet, roughness: 1 }),
  leaf: M({ color: 0x4f7d3a, roughness: 1, flatShading: true }),
  trunk: M({ color: 0x7a5a3c, roughness: 1 }),
  asphalt: M({ map: T.asphalt, roughness: 1 }),
  sand: M({ map: T.sand, roughness: 1 }),
  curb: M({ color: 0xc9c3b8, roughness: 1 }),
  earth: M({ color: 0x9a7b55, roughness: 1 }),
  tank: M({ color: 0xe8edf0, roughness: .5 }),
  neighbor: M({ color: 0xdcd6cb, roughness: 1 }),
  card: M({ color: 0xfbfaf6, roughness: .95 }),
  cardGlass: new THREE.MeshStandardMaterial({ color: 0xe9eef0, transparent: true, opacity: .55, roughness: .9, depthWrite: false, side: THREE.DoubleSide }),
  desk: M({ map: T.wood, roughness: .55 }),
  paper: M({ color: 0xffffff, roughness: 1 })
};
T.wood.repeat.set(.5, .5);
MAT.extWall.side = THREE.DoubleSide;
for (const m of [MAT.wall, MAT.extWall, MAT.roof, MAT.marble, MAT.wood, MAT.tile, MAT.paver, MAT.concrete, MAT.stair, MAT.grass]) {
  m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n if(!gl_FrontFacing) gl_FragColor = vec4(0.17,0.18,0.19,1.0);'); };
  m.side = THREE.DoubleSide;
}
const FINISH = { living: 'marble', reception: 'marble', dining: 'marble', corridor: 'marble', diwaniya: 'marble', master: 'wood', bedroom: 'wood', dressing: 'wood', office: 'wood', studio: 'concrete', prayer: 'wood', bath: 'tile', kitchen: 'tile', laundry: 'tile', store: 'concrete', mech: 'concrete', court: 'paver', terrace: 'paver', balcony: 'paver', garden: 'grass', pool: 'poolTile' };

/* ---------------- geometry helpers ---------------- */
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
boxGeo.translate(0, 0.5, 0); // base at y=0
let W = 20, D = 20; // site size, set on build
const X = x => x - W / 2, Z = z => z - D / 2;
function box(parent, mat, x0, y0, z0, x1, y1, z1, opts = {}) {
  const m = new THREE.Mesh(boxGeo, mat);
  m.scale.set(Math.max(x1 - x0, .001), Math.max(y1 - y0, .001), Math.max(z1 - z0, .001));
  m.position.set(X((x0 + x1) / 2), y0, Z((z0 + z1) / 2));
  m.castShadow = opts.cast !== false; m.receiveShadow = true;
  if (opts.ud) Object.assign(m.userData, opts.ud);
  parent.add(m); return m;
}

/* ---------------- world state ---------------- */
let house, site, desk, edgesGroup = null;
let levelGroups = {};         // id -> {group, slab, walls, glass, furn, level}
let colliders = [];           // AABBs {x0,x1,y0,y1,z0,z1}
let surfaces = [];            // {x0,x1,z0,z1, h(x,z)}
let roomIndex = [];           // {room, level}
let labelEls = [];
let buildables = [];          // {obj, w0, w1, grow}
let liftStops = [];           // {level, x, z}
let currentLevelId = null;
let selected = null;

/* ---------------- build ---------------- */
function build() {
  if (house) { scene.remove(house); disposeTree(house); }
  if (site) { scene.remove(site); disposeTree(site); }
  if (desk) { scene.remove(desk); disposeTree(desk); desk = null; }
  if (edgesGroup) { disposeTree(edgesGroup); edgesGroup = null; }
  house = new THREE.Group(); site = new THREE.Group();
  scene.add(house, site);
  levelGroups = {}; colliders = []; surfaces = []; roomIndex = []; buildables = []; liftStops = [];
  W = CFG.site.w; D = CFG.site.d;
  seed = 11;
  const levels = activeLevels();
  const phaseFor = levelPhases(levels);
  levels.forEach((L, i) => buildLevel(L, levels[i + 1], phaseFor[L.id], i === 0));
  buildStair(levels, phaseFor);
  buildExtras(levels, phaseFor);
  buildSite(levels);
  buildPerimeter(levels, phaseFor);
  if (!currentLevelId || !levels.find(l => l.id === currentLevelId)) currentLevelId = (levels.find(l => l.elev >= 0) || levels[0]).id;
  buildUIForLevels();
  setWeek(week, true);
  applyFurniture();
}
function disposeTree(o) {
  o.traverse(c => { if (c.geometry && c.geometry !== boxGeo && c.geometry !== cylGeo && c.geometry !== icoGeo) c.geometry.dispose(); });
}

/* construction programme: weeks (0..38) by level index — conceptual */
const PROG = [
  { k: 'EXCAVATE', ar: 'حفر الموقع', w: [0, 3] },
  { k: 'FOOTINGS', ar: 'القواعد واللبشة', w: [3, 6] },
  { k: 'LOWER LEVEL', ar: 'جدران السرداب', w: [6, 9] },
  { k: 'GROUND SLAB', ar: 'سقف السرداب / أرضية الأرضي', w: [9, 11] },
  { k: 'WALLS & FLOORS', ar: 'الهيكل والجدران للأدوار', w: [11, 16] },
  { k: 'ROOF', ar: 'السطح والملاحق', w: [16, 21] },
  { k: 'GLAZE', ar: 'الزجاج والأبواب', w: [21, 25] },
  { k: 'FIT OUT & GARDEN', ar: 'التشطيبات والأثاث والحديقة', w: [25, 38] }
];
function levelPhases(levels) {
  const n = levels.length, out = {};
  levels.forEach((L, i) => {
    if (i === 0) { out[L.id] = { slab: [3, 6], walls: [6, 9] }; return; }
    if (i === n - 1) { out[L.id] = { slab: [16, 17.5], walls: [17.5, 20] }; return; }
    // spread middle levels over weeks 9..16
    const mids = n - 2, k = i - 1, span = 7 / mids, s = 9 + k * span;
    out[L.id] = { slab: [s, s + span * 0.35], walls: [s + span * 0.35, s + span] };
  });
  return out;
}
function reg(obj, w0, w1, grow = false) { buildables.push({ obj, w0, w1, grow }); return obj; }

function cellsOf(L) {
  // grid decomposition of a level: returns cells with room refs
  const xs = new Set([0, W]), zs = new Set([0, D]);
  for (const r of L.rooms) { xs.add(r.r[0]); xs.add(r.r[0] + r.r[2]); zs.add(r.r[1]); zs.add(r.r[1] + r.r[3]); }
  const st = CFG.stair && CFG.stair.r;
  if (st) { xs.add(st[0]); xs.add(st[0] + st[2]); zs.add(st[1]); zs.add(st[1] + st[3]); }
  const ax = [...xs].sort((a, b) => a - b), az = [...zs].sort((a, b) => a - b);
  return { ax, az };
}
function inRect(x, z, r) { return x > r[0] && x < r[0] + r[2] && z > r[1] && z < r[1] + r[3]; }
function topRoomAt(L, x, z) { // last listed room wins
  let hit = null;
  for (const r of L.rooms) if (inRect(x, z, r.r)) hit = r;
  return hit;
}
function inStair(x, z) { const s = CFG.stair && CFG.stair.r; return s && inRect(x, z, s); }
function mergeCells(ax, az, keyAt) { // keyAt(i,j) -> key|null ; greedy merge rows then columns
  const rects = [];
  const nx = ax.length - 1, nz = az.length - 1;
  const used = Array.from({ length: nx }, () => new Array(nz).fill(false));
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    if (used[i][j]) continue;
    const k = keyAt(i, j); if (k == null) { used[i][j] = true; continue; }
    let i2 = i; while (i2 + 1 < nx && !used[i2 + 1][j] && keyAt(i2 + 1, j) === k) i2++;
    let j2 = j, ok = true;
    while (ok && j2 + 1 < nz) { for (let t = i; t <= i2; t++) if (used[t][j2 + 1] || keyAt(t, j2 + 1) !== k) { ok = false; break; } if (ok) j2++; }
    for (let a = i; a <= i2; a++) for (let b = j; b <= j2; b++) used[a][b] = true;
    rects.push({ k, x0: ax[i], x1: ax[i2 + 1], z0: az[j], z1: az[j2 + 1] });
  }
  return rects;
}

function buildLevel(L, U, ph, isBottom) {
  const g = new THREE.Group(); g.name = L.id;
  const parts = { group: g, slab: new THREE.Group(), walls: new THREE.Group(), glass: new THREE.Group(), furn: new THREE.Group(), level: L };
  g.add(parts.slab, parts.walls, parts.glass, parts.furn);
  house.add(g); levelGroups[L.id] = parts;
  const y = L.elev, H = L.height;
  const { ax, az } = cellsOf(L);
  const cx = i => (ax[i] + ax[i + 1]) / 2, cz = j => (az[j] + az[j + 1]) / 2;
  // floor slabs keyed by finish
  const floorKey = (i, j) => {
    const x = cx(i), z = cz(j);
    if (inStair(x, z)) return null;
    const r = topRoomAt(L, x, z); if (!r) return null;
    if (r.type === 'void') return null;
    if (r.type === 'pool') return 'pool';
    if (r.green) return 'grass';
    return FINISH[r.type] || 'marble';
  };
  for (const c of mergeCells(ax, az, floorKey)) {
    if (c.k === 'pool') {
      const dep = 1.4;
      reg(box(parts.slab, MAT.poolTile, c.x0, y - dep - 0.25, c.z0, c.x1, y - dep, c.z1), ph.slab[0], ph.slab[1]);
      const wtr = box(parts.slab, MAT.water, c.x0, y - dep, c.z0, c.x1, y - 0.12, c.z1, { cast: false });
      wtr.userData.water = true; reg(wtr, 30, 34);
      surfaces.push({ x0: c.x0, x1: c.x1, z0: c.z0, z1: c.z1, h: y - dep });
      continue;
    }
    const m = box(parts.slab, MAT[c.k] || MAT.marble, c.x0, y - 0.3, c.z0, c.x1, y, c.z1);
    m.material = MAT[c.k] || MAT.marble;
    setUV(m, c.x1 - c.x0, c.z1 - c.z0);
    reg(m, ph.slab[0], ph.slab[1]);
    surfaces.push({ x0: c.x0, x1: c.x1, z0: c.z0, z1: c.z1, h: y });
  }
  // ceiling / roof caps: parts not covered by the level above
  const enclosed = r => r && !OUTDOOR.has(r.type);
  const capKey = (i, j) => {
    const x = cx(i), z = cz(j);
    if (inStair(x, z) && U) return null;
    const r = topRoomAt(L, x, z);
    if (!enclosed(r) && !inStair(x, z)) return null;
    if (U) { const ur = topRoomAt(U, x, z); if (ur) return null; }
    return 'cap';
  };
  const capY = y + H;
  for (const c of mergeCells(ax, az, capKey)) {
    const m = box(parts.slab, MAT.roof, c.x0 - 0.1, capY - 0.3, c.z0 - 0.1, c.x1 + 0.1, capY, c.z1 + 0.1);
    m.userData.cap = true;
    reg(m, ph.walls[1] - 0.5, ph.walls[1] + 0.8);
    surfaces.push({ x0: c.x0, x1: c.x1, z0: c.z0, z1: c.z1, h: capY, roof: true });
    // parapet on cap if this is a roof that people don't normally reach — skip, keep clean
  }
  // walls
  const segs = [];
  for (const r of L.rooms) for (const s of roomWalls(r)) { const e = edgeOf(r, s); segs.push(e); }
  const openings = [];
  for (const r of L.rooms) {
    openings.push(...openingsOf(r, 'doors', 0.9, 0, 2.25));
    openings.push(...openingsOf(r, 'win', 2, 0.9, 2.5));
  }
  // stair core walls + door on landing side
  if (CFG.stair) {
    const s = CFG.stair, sr = { r: s.r };
    for (const side of ['n', 's', 'e', 'w']) segs.push(Object.assign(edgeOf(sr, side), { core: true }));
    const e = edgeOf(sr, s.landingSide || 's'); const m = (e.a0 + e.a1) / 2;
    openings.push({ axis: e.axis, c: e.c, a0: m - 0.75, a1: m + 0.75, y0: 0, y1: 2.3, kind: 'doors' });
  }
  const merged = mergeSegs(segs);
  const outline = outerTest(L);
  for (const sg of merged) buildWallSeg(parts, sg, openings, y, H, outline, ph);
  // rails
  for (const r of L.rooms) for (const s of (r.rail || [])) {
    const e = edgeOf(r, s); const solid = !!r.solidRail;
    const t = 0.06;
    const [x0, x1, z0, z1] = e.axis === 'x' ? [e.a0, e.a1, e.c - t, e.c + t] : [e.c - t, e.c + t, e.a0, e.a1];
    // skip rail where a wall already stands (approx)
    const m = box(solid ? parts.walls : parts.glass, solid ? MAT.extWall : MAT.rail, x0, y, z0, x1, y + 1.1, z1, { cast: solid });
    reg(m, ph.walls[1], ph.walls[1] + 1);
    if (!solid) { reg(m, 21, 24); const cap = box(parts.glass, MAT.frame, x0, y + 1.08, z0, x1, y + 1.12, z1); reg(cap, 21, 24); }
    colliders.push({ x0, x1, z0, z1, y0: y, y1: y + 1.1 });
  }
  // furniture + room index
  for (const r of L.rooms) {
    if (r.type !== 'void') roomIndex.push({ room: r, level: L });
    furnish(parts.furn, r, L);
  }
}
function setUV(m, w, d) {
  // per-mesh repeat via cloned material would explode count — use world-scale uv by modifying geometry
  const g = boxGeo.clone(); const uv = g.attributes.uv; const n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const ny = n.getY(i), nx = n.getX(i);
    const sx = Math.abs(ny) > .5 ? w : (Math.abs(nx) > .5 ? d : w);
    const sy = Math.abs(ny) > .5 ? d : 0.3;
    uv.setXY(i, uv.getX(i) * sx / 1.2, uv.getY(i) * sy / 1.2);
  }
  m.geometry = g;
}
function mergeSegs(segs) {
  const groups = new Map();
  for (const s of segs) {
    const key = s.axis + '|' + (Math.round(s.c * 20) / 20).toFixed(2);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  const out = [];
  for (const [, arr] of groups) {
    arr.sort((a, b) => a.a0 - b.a0);
    let cur = null;
    for (const s of arr) {
      if (cur && s.a0 <= cur.a1 + 0.05) { cur.a1 = Math.max(cur.a1, s.a1); cur.core = cur.core || s.core; }
      else { if (cur) out.push(cur); cur = { axis: s.axis, c: s.c, a0: s.a0, a1: s.a1, core: s.core }; }
    }
    if (cur) out.push(cur);
  }
  return out;
}
function outerTest(L) {
  // a wall side is exterior if one side has no enclosed room
  return (x, z) => { const r = topRoomAt(L, x, z); return !r || OUTDOOR.has(r.type); };
}
function buildWallSeg(parts, sg, openings, y, H, outside, ph) {
  const t = 0.1; // half thickness
  const ops = openings.filter(o => o.axis === sg.axis && Math.abs(o.c - sg.c) < 0.16 && o.a1 > sg.a0 && o.a0 < sg.a1)
    .sort((a, b) => a.a0 - b.a0);
  // exterior?
  const mid = (sg.a0 + sg.a1) / 2;
  const p1 = sg.axis === 'x' ? outside(mid, sg.c - 0.25) : outside(sg.c - 0.25, mid);
  const p2 = sg.axis === 'x' ? outside(mid, sg.c + 0.25) : outside(sg.c + 0.25, mid);
  const ext = p1 || p2;
  const mat = ext ? MAT.extWall : MAT.wall;
  const piece = (a0, a1, y0, y1, m = mat) => {
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    const [x0, x1, z0, z1] = sg.axis === 'x' ? [a0, a1, sg.c - t, sg.c + t] : [sg.c - t, sg.c + t, a0, a1];
    const mesh = box(parts.walls, m, x0, y + y0, z0, x1, y + y1, z1);
    mesh.userData.wall = true;
    reg(mesh, ph.walls[0], ph.walls[1], true);
    colliders.push({ x0, x1, z0, z1, y0: y + y0, y1: y + y1 });
  };
  let a = sg.a0 - t;
  const end = sg.a1 + t;
  for (const o of ops) {
    const o0 = Math.max(o.a0, sg.a0), o1 = Math.min(o.a1, sg.a1);
    if (o0 <= a) continue;
    piece(a, o0, 0, H);
    if (o.y0 > 0) piece(o0, o1, 0, o.y0);
    piece(o0, o1, o.y1, H);
    if (o.kind === 'win') {
      const [x0, x1, z0, z1] = sg.axis === 'x' ? [o0, o1, sg.c - 0.02, sg.c + 0.02] : [sg.c - 0.02, sg.c + 0.02, o0, o1];
      const gl = box(parts.glass, MAT.glass, x0, y + o.y0, z0, x1, y + o.y1, z1, { cast: false });
      gl.userData.glass = true; reg(gl, 21, 25);
      colliders.push({ x0, x1, z0, z1, y0: y + o.y0, y1: y + o.y1 });
      const fr = (a0, a1, y0, y1) => { const [p, q, r, s] = sg.axis === 'x' ? [a0, a1, sg.c - .05, sg.c + .05] : [sg.c - .05, sg.c + .05, a0, a1]; reg(box(parts.glass, MAT.frame, p, y + y0, r, q, y + y1, s), 21, 25); };
      fr(o0, o1, o.y0 - 0.04, o.y0); fr(o0, o1, o.y1, o.y1 + 0.04); fr(o0, o0 + 0.05, o.y0, o.y1); fr(o1 - 0.05, o1, o.y0, o.y1);
    } else {
      // door frame
      const fr = (a0, a1, y0, y1) => { const [p, q, r, s] = sg.axis === 'x' ? [a0, a1, sg.c - t - .01, sg.c + t + .01] : [sg.c - t - .01, sg.c + t + .01, a0, a1]; reg(box(parts.glass, MAT.darkwood, p, y + y0, r, q, y + y1, s), 21, 25); };
      fr(o0, o0 + 0.05, 0, o.y1); fr(o1 - 0.05, o1, 0, o.y1); fr(o0, o1, o.y1, o.y1 + 0.06);
    }
    a = o1;
  }
  piece(a, end, 0, H);
}

/* ---------------- stair + lift ---------------- */
function buildStair(levels, phaseFor) {
  const s = CFG.stair; if (!s) return;
  const [x0, z0, w, d] = s.r; const x1 = x0 + w, z1 = z0 + d;
  const lane = s.lane || 1.0, land = s.landing || 1.0;
  const south = (s.landingSide || 's') === 's';
  // local u: 0 at landing edge going inward
  const zAt = u => south ? z1 - u : z0 + u;
  const zr = (u0, u1) => { const a = zAt(u0), b = zAt(u1); return [Math.min(a, b), Math.max(a, b)]; };
  const run = d - 2 * land;
  levels.forEach((L, i) => {
    const parts = levelGroups[L.id]; const y = L.elev; const ph = phaseFor[L.id];
    // level landing
    const [la, lb] = zr(0, land);
    reg(box(parts.slab, MAT.stair, x0, y - 0.3, la, x1, y, lb), ph.slab[0], ph.slab[1]);
    surfaces.push({ x0, x1, z0: la, z1: lb, h: y });
    liftStops.push({ level: L, x: (x0 + x1) / 2, z: zAt(land * 0.5) });
    const U = levels[i + 1]; if (!U) return;
    const h = U.elev - y, hm = y + h / 2;
    // mid landing
    const [ma, mb] = zr(d - land, d);
    reg(box(parts.slab, MAT.stair, x0, hm - 0.3, ma, x1, hm, mb), ph.walls[0], ph.walls[1]);
    surfaces.push({ x0, x1, z0: ma, z1: mb, h: hm });
    // flights: lane A on x0 side rising inward, lane B on x1 side rising outward
    const steps = Math.max(8, Math.round(h / 2 / 0.16));
    const flight = (lx0, lx1, yA, uFrom, uTo) => {
      for (let k = 0; k < steps; k++) {
        const u0 = lerp(uFrom, uTo, k / steps), u1 = lerp(uFrom, uTo, (k + 1) / steps);
        const top = yA + (k + 1) * (h / 2) / steps;
        const [a, b] = zr(Math.min(u0, u1), Math.max(u0, u1));
        reg(box(parts.slab, MAT.stair, lx0, top - 0.18, a, lx1, top, b), ph.walls[0], ph.walls[1]);
      }
      const [a, b] = zr(Math.min(uFrom, uTo), Math.max(uFrom, uTo));
      const uMin = Math.min(uFrom, uTo), uMax = Math.max(uFrom, uTo);
      surfaces.push({ x0: lx0, x1: lx1, z0: a, z1: b, h: (px, pz) => {
        const u = south ? z1 - pz : pz - z0;
        const tt = clamp((u - uFrom) / (uTo - uFrom), 0, 1); return yA + tt * h / 2;
      } });
      // stringer / balustrade glass along the well side
      const wx = lx0 === x0 ? lx1 : lx0;
      const gl = box(parts.glass, MAT.rail, wx - .03, yA + 0.1, a, wx + .03, yA + h / 2 + 1.0, b, { cast: false });
      reg(gl, 21, 24);
      void uMin; void uMax;
    };
    flight(x0, x0 + lane, y, land, d - land);
    flight(x1 - lane, x1, hm, d - land, land);
    // well collider (between lanes)
    if (w - 2 * lane > 0.2) colliders.push({ x0: x0 + lane, x1: x1 - lane, z0: Math.min(zAt(land), zAt(d - land)) + .05, z1: Math.max(zAt(land), zAt(d - land)) - .05, y0: y - 50, y1: y + 60 });
  });
  // lift shaft in the well
  if (s.lift && w - 2 * lane > 0.6) {
    const bot = levels[0].elev - 0.3, top = levels[levels.length - 1].elev + levels[levels.length - 1].height;
    const [a, b] = zr(land + 0.15, d - land - 0.15);
    const sh = box(house, MAT.steel, x0 + lane + .08, bot, a, x1 - lane - .08, top, b);
    sh.userData.lift = true; reg(sh, 9, 21, true);
  }
}

function buildExtras(levels, phaseFor) {
  for (const e of (CFG.extras || [])) {
    const L = levels.find(l => l.id === e.level); if (!L) continue;
    const [x, z, w, d] = e.r; const y = L.elev + (e.y || 0);
    reg(box(levelGroups[L.id].walls, MAT[e.mat] || MAT.concrete, x, y, z, x + w, y + e.h, z + d), 19, 21, true);
  }
}

function buildPerimeter(levels, phaseFor) {
  // retaining/boundary wall around the plot from the lowest floor to 1.2m above grade
  const B = levels[0]; const y0 = Math.min(B.elev - 0.3, 0), y1 = 1.2;
  const t = 0.2, g = site;
  const ph = phaseFor[B.id];
  for (const [a, b, c, d] of [[0, 0, W, t], [0, D - t, W, D], [0, 0, t, D], [W - t, 0, W, D]]) {
    const m = box(g, MAT.extWall, a, y0, b, c, y1, d); reg(m, ph.walls[0], ph.walls[1], true);
    colliders.push({ x0: a, x1: c, z0: b, z1: d, y0, y1 });
  }
}

function buildSite(levels) {
  const g = site;
  // ground outside the plot (grade 0) with a hole for the plot
  const big = 140;
  const ring = [[-big, -big, 0, D + big], [W, -big, W + big, D + big], [0, -big, W, 0], [0, D, W, D + big]];
  for (const [a, b, c, d] of ring) { const m = box(g, MAT.sand, a, -0.4, b, c, 0, d, { cast: false }); setUV(m, (c - a) / 3, (d - b) / 3); m.userData.siteGround = true; }
  // streets on configured sides
  const sw = 10;
  for (const s of (CFG.site.streets || [])) {
    let r;
    if (s === 'w') r = [-2 - sw, -big / 3, -2, D + big / 3];
    if (s === 'e') r = [W + 2, -big / 3, W + 2 + sw, D + big / 3];
    if (s === 'n') r = [-big / 3, -2 - sw, W + big / 3, -2];
    if (s === 's') r = [-big / 3, D + 2, W + big / 3, D + 2 + sw];
    if (!r) continue;
    const m = box(g, MAT.asphalt, r[0], 0, r[1], r[2], 0.02, r[3], { cast: false }); setUV(m, (r[2] - r[0]) / 4, (r[3] - r[1]) / 4);
    // sidewalk curb
    const cw = s === 'w' || s === 'e';
    if (cw) { box(g, MAT.curb, s === 'w' ? -2 : W, 0, r[1], s === 'w' ? 0 : W + 2, 0.15, r[3], { cast: false }); }
    else { box(g, MAT.curb, r[0], 0, s === 'n' ? -2 : D, r[2], 0.15, s === 'n' ? 0 : D + 2, { cast: false }); }
  }
  // a few palms on the street side
  for (let i = 0; i < 4; i++) tree(g, (CFG.site.streets || []).includes('w') ? -1 : W + 1, 0, 2 + i * (D - 4) / 3, 1.2);
}

/* ---------------- furniture ---------------- */
const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 14); cylGeo.translate(0, 0.5, 0);
const icoGeo = new THREE.IcosahedronGeometry(1, 1);
function cyl(parent, mat, x, y, z, r, h) { const m = new THREE.Mesh(cylGeo, mat); m.scale.set(r * 2, h, r * 2); m.position.set(X(x), y, Z(z)); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }
function tree(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); parent.add(g);
  cyl(g, MAT.trunk, x, y, z, 0.12 * s, 2.2 * s);
  const l = new THREE.Mesh(icoGeo, MAT.leaf); l.position.set(X(x), y + 2.6 * s, Z(z)); l.scale.set(1.3 * s, 1.0 * s, 1.3 * s); l.castShadow = true; g.add(l);
  return g;
}
function furnish(P, r, L) {
  if (r.noFurn) return;
  const [x, z, w, d] = r.r; const y = L.elev; const cx = x + w / 2, cz = z + d / 2;
  const g = new THREE.Group(); P.add(g); g.userData.room = r.id;
  reg(g, 26, 36);
  const doorSides = (r.doors || []).map(o => typeof o === 'string' ? o : o.s);
  const opp = { n: 's', s: 'n', e: 'w', w: 'e' };
  const head = doorSides.length ? opp[doorSides[0]] : (d >= w ? 'n' : 'w');
  const pad = 0.15;
  const b = (mat, x0, y0, z0, x1, y1, z1) => box(g, mat, x0, y + y0, z0, x1, y + y1, z1);
  const place = (side, along, depth, len, y0, y1, mat, off = 0) => { // piece against wall side
    if (side === 'n') return b(mat, along - len / 2, y0, z + pad + off, along + len / 2, y1, z + pad + off + depth);
    if (side === 's') return b(mat, along - len / 2, y0, z + d - pad - off - depth, along + len / 2, y1, z + d - pad - off);
    if (side === 'w') return b(mat, x + pad + off, y0, along - len / 2, x + pad + off + depth, y1, along + len / 2);
    return b(mat, x + w - pad - off - depth, y0, along - len / 2, x + w - pad - off, y1, along + len / 2);
  };
  const alongC = side => (side === 'n' || side === 's') ? cx : cz;
  const sideLen = side => (side === 'n' || side === 's') ? w : d;
  switch (r.type) {
    case 'master': case 'bedroom': {
      const bw = r.type === 'master' ? 2.0 : (w * d < 12 ? 1.2 : 1.6), bl = 2.1;
      if (Math.min(w, d) < 2.4) break;
      place(head, alongC(head), 0.08, bw + 0.5, 0, 1.2, MAT.darkwood);
      place(head, alongC(head), bl, bw, 0, 0.45, MAT.darkwood, 0.08);
      place(head, alongC(head), bl - 0.1, bw - 0.06, 0.45, 0.62, MAT.bed, 0.12);
      place(head, alongC(head), 0.35, bw - 0.2, 0.62, 0.8, MAT.cushion, 0.15);
      place(head, alongC(head) - bw / 2 - 0.35, 0.45, 0.5, 0, 0.5, MAT.darkwood);
      place(head, alongC(head) + bw / 2 + 0.35, 0.45, 0.5, 0, 0.5, MAT.darkwood);
      if (r.type === 'master' && sideLen(head) > 4) { const os = opp[head]; if (!doorSides.includes(os)) place(os, alongC(os), 0.45, Math.min(2.2, sideLen(os) - 1.5), 0, 0.6, MAT.cabinet); }
      break;
    }
    case 'living': case 'reception': case 'diwaniya': {
      if (r.dining) { dining(b, cx, cz, Math.min(w, d) > 3 ? 1 : 0, w, d); break; }
      const majlis = r.type === 'diwaniya';
      const sides = ['n', 's', 'e', 'w'].filter(s => !doorSides.includes(s));
      const use = majlis ? sides : sides.slice(0, 2);
      for (const s of use) {
        const len = sideLen(s) - (majlis ? 1.0 : 2.0); if (len < 1) continue;
        place(s, alongC(s), 0.85, len, 0, 0.42, majlis ? MAT.majlis : MAT.fabric);
        place(s, alongC(s), 0.2, len, 0.42, 0.85, majlis ? MAT.majlis : MAT.fabric);
        place(s, alongC(s), 0.6, len - 0.1, 0.42, 0.55, MAT.cushion, 0.2);
      }
      b(majlis ? MAT.carpet : MAT.carpet, cx - Math.min(w - 2.4, 3.5) / 2, 0.005, cz - Math.min(d - 2.4, 2.6) / 2, cx + Math.min(w - 2.4, 3.5) / 2, 0.015, cz + Math.min(d - 2.4, 2.6) / 2);
      b(MAT.darkwood, cx - 0.6, 0, cz - 0.4, cx + 0.6, 0.4, cz + 0.4);
      if (!majlis && w > 4 && !doorSides.includes('n')) b(MAT.counter, cx - 1, 0.5, z + 0.12, cx + 1, 1.1, z + 0.18); // TV
      break;
    }
    case 'dining': dining(b, cx, cz, 1, w, d); break;
    case 'kitchen': {
      const s = head; const len = sideLen(s) - 0.4;
      place(s, alongC(s), 0.62, len, 0, 0.9, MAT.cabinet);
      place(s, alongC(s), 0.64, len, 0.9, 0.94, MAT.counter);
      place(s, alongC(s), 0.35, len, 1.5, 2.2, MAT.cabinet);
      const side2 = (s === 'n' || s === 's') ? 'w' : 'n';
      if (!doorSides.includes(side2) && sideLen(side2) > 2.5) { place(side2, alongC(side2), 0.62, sideLen(side2) - 1.8, 0, 0.94, MAT.cabinet); }
      if (r.island && w > 3.2 && d > 3.2) { b(MAT.cabinet, cx - 1.1, 0, cz - 0.45, cx + 1.1, 0.9, cz + 0.45); b(MAT.white, cx - 1.15, 0.9, cz - 0.5, cx + 1.15, 0.95, cz + 0.5); }
      if (r.dining) dining(b, cx + w * 0.22, cz + d * 0.15, 0, w * 0.5, d * 0.5);
      break;
    }
    case 'bath': {
      const s = head; const len = Math.min(sideLen(s) - 0.4, 1.8);
      place(s, alongC(s) - sideLen(s) / 2 + len / 2 + 0.2, 0.5, len, 0, 0.85, MAT.cabinet);
      place(s, alongC(s) - sideLen(s) / 2 + len / 2 + 0.2, 0.52, len, 0.85, 0.9, MAT.white);
      if (sideLen(s) > 1.6) { place(s, alongC(s) + sideLen(s) / 2 - 0.5, 0.65, 0.4, 0, 0.42, MAT.white); place(s, alongC(s) + sideLen(s) / 2 - 0.5, 0.18, 0.4, 0.42, 0.8, MAT.white); }
      break;
    }
    case 'dressing': {
      for (const s of ['n', 's', 'e', 'w'].filter(s => !doorSides.includes(s)).slice(0, 3)) place(s, alongC(s), 0.6, sideLen(s) - 0.6, 0, 2.4, MAT.cabinet);
      b(MAT.cushion, cx - 0.5, 0, cz - 0.5, cx + 0.5, 0.45, cz + 0.5);
      break;
    }
    case 'store': case 'mech': {
      const s = head; place(s, alongC(s), 0.5, sideLen(s) - 0.4, 0, 2.0, r.type === 'mech' ? MAT.steel : MAT.cabinet);
      break;
    }
    case 'laundry': { const s = head; place(s, alongC(s) - 0.35, 0.6, 0.62, 0, 0.88, MAT.white); place(s, alongC(s) + 0.35, 0.6, 0.62, 0, 0.88, MAT.white); break; }
    case 'office': {
      b(MAT.darkwood, cx - 0.9, 0.72, cz - 0.4, cx + 0.9, 0.76, cz + 0.4); b(MAT.darkwood, cx - 0.85, 0, cz - 0.35, cx - 0.8, 0.72, cz + 0.35); b(MAT.darkwood, cx + 0.8, 0, cz - 0.35, cx + 0.85, 0.72, cz + 0.35);
      b(MAT.fabric2, cx - 0.3, 0, cz + 0.6, cx + 0.3, 0.5, cz + 1.1); b(MAT.counter, cx - 0.3, 0.76, cz - 0.3, cx + 0.3, 1.1, cz - 0.27);
      place('n', cx, 0.4, Math.min(w - 1, 3), 0, 2.0, MAT.cabinet);
      break;
    }
    case 'studio': {
      b(MAT.white, x + 0.5, 0, z + 0.3, x + w - 0.5, 2.8, z + 0.35);
      b(MAT.white, x + 0.5, 0, z + 0.35, x + w - 0.5, 0.01, z + 2.6);
      for (const k of [-1, 1]) { cyl(g, MAT.frame, cx + k * 1.6, y, cz, 0.03, 1.7); const s = new THREE.Mesh(icoGeo, MAT.white); s.scale.set(.35, .35, .35); s.position.set(X(cx + k * 1.6), y + 1.8, Z(cz)); g.add(s); }
      break;
    }
    case 'prayer': b(MAT.carpet, x + 0.4, 0.005, z + 0.4, x + w - 0.4, 0.02, z + d - 0.4); break;
    case 'garden': {
      const n = r.trees || Math.max(1, Math.round(w * d / 14));
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; tree(g, w >= d ? x + t * w : cx, y, w >= d ? cz : z + t * d, Math.min(1, Math.min(w, d) / 2.6) * .9 + .2); }
      break;
    }
    case 'court': if (w > 1.4 && d > 1.4 && !/درج|جلسة/.test(r.name)) tree(g, cx, y, cz, Math.min(1.1, Math.min(w, d) / 2.4)); if (/جلسة/.test(r.name)) dining(b, cx, cz, 0, w, d); break;
    case 'terrace': case 'balcony': {
      if (r.green) { for (let i = 0; i < 5; i++) tree(g, x + 0.6 + rnd() * (w - 1.2), y, z + 0.6 + rnd() * (d - 1.2), .7); break; }
      if (r.bbq) { b(MAT.counter, x + 1, 0, z + d - 1.2, x + 3.4, 0.9, z + d - 0.5); dining(b, x + w * 0.55, cz, 0, 4, 3); }
      if (r.lounge) { b(MAT.fabric, cx - 2, 0, cz - 0.4, cx + 2, 0.42, cz + 0.4); b(MAT.fabric, cx - 2, 0, cz + 1.6, cx + 2, 0.42, cz + 2.4); b(MAT.darkwood, cx - .6, 0, cz + 0.7, cx + .6, .35, cz + 1.3); }
      break;
    }
  }
}
function dining(b, cx, cz, big, w, d) {
  const along = w >= d; const len = clamp((along ? w : d) - 2.2, 1.2, 4.2), wid = 1.0;
  const [hx, hz] = along ? [len / 2, wid / 2] : [wid / 2, len / 2];
  b(MAT.darkwood, cx - hx, 0.72, cz - hz, cx + hx, 0.77, cz + hz);
  b(MAT.darkwood, cx - 0.1, 0, cz - 0.1, cx + 0.1, 0.72, cz + 0.1);
  const n = Math.max(2, Math.floor(len / 0.65));
  for (let i = 0; i < n; i++) {
    const t = -len / 2 + (i + 0.5) * len / n;
    for (const sgn of [-1, 1]) {
      const px = along ? cx + t : cx + sgn * (wid / 2 + 0.35), pz = along ? cz + sgn * (wid / 2 + 0.35) : cz + t;
      b(MAT.fabric, px - 0.22, 0, pz - 0.22, px + 0.22, 0.46, pz + 0.22);
      const [bx, bz] = along ? [0, sgn * 0.2] : [sgn * 0.2, 0];
      b(MAT.fabric, px - 0.22 + (along ? 0 : bx), 0.46, pz - 0.22 + (along ? bz : 0), px + 0.22 + (along ? 0 : bx), 0.95, pz + 0.22 + (along ? bz : 0)).scale[along ? 'z' : 'x'] = 0.06;
    }
  }
  void big;
}

/* ---------------- construction visibility ---------------- */
let week = 38;
const pit = new THREE.Mesh(boxGeo, MAT.earth); pit.receiveShadow = true;
function setWeek(wk, force) {
  week = wk;
  for (const it of buildables) {
    const t = clamp((wk - it.w0) / Math.max(0.01, it.w1 - it.w0), 0, 1);
    const vis = t > 0;
    if (it.obj.userData.furnHidden) { it.obj.visible = false; continue; }
    it.obj.visible = vis;
    if (it.grow && vis) {
      if (it.obj.userData.sy == null) it.obj.userData.sy = it.obj.scale.y;
      it.obj.scale.y = it.obj.userData.sy * Math.max(0.02, smooth(t));
    } else if (it.grow && it.obj.userData.sy != null) it.obj.scale.y = it.obj.userData.sy;
  }
  // excavation pit: earth mound visible weeks 0..3 shrinking
  const levels = activeLevels(); const bot = levels[0].elev - 0.3;
  if (!pit.parent) scene.add(pit);
  const e = clamp(wk / 3, 0, 1);
  pit.visible = wk < 3.2;
  pit.scale.set(W - 0.4, Math.max(0.01, (0 - bot) * (1 - e)), D - 0.4);
  pit.position.set(0, bot + (0 - bot) * e, 0);
  const pi = PROG.findIndex(p => wk >= p.w[0] && wk < p.w[1]);
  $$('#phase-list div').forEach((el, i) => el.classList.toggle('on', i === (pi < 0 ? PROG.length - 1 : pi)));
  const o = $('#o-week'); if (o) o.textContent = 'أسبوع ' + wk.toFixed(0);
  if (!force) { const s = $('#s-week'); if (s && +s.value !== wk) s.value = wk; }
}

/* ---------------- furniture & labels toggles ---------------- */
let showFurn = true, showLabels = true, showSite = true;
function applyFurniture() {
  for (const id in levelGroups) levelGroups[id].furn.children.forEach(c => { c.userData.furnHidden = !showFurn; });
  setWeek(week, true);
}

/* ---------------- labels ---------------- */
function buildLabels() {
  const host = $('#labels'); host.innerHTML = ''; labelEls = [];
  for (const it of roomIndex) {
    if (it.room.type === 'corridor' && it.room.r[2] * it.room.r[3] < 6) continue;
    const el = document.createElement('div'); el.textContent = it.room.name;
    el.onclick = () => selectRoom(it);
    host.appendChild(el); labelEls.push({ el, it });
  }
}
const tmpV = new THREE.Vector3();
function updateLabels(cam) {
  const show = showLabels && (mode === 'doll' || mode === 'plan' || mode === 'walk');
  const lid = currentLevelId;
  const w2 = innerWidth / 2, h2 = innerHeight / 2;
  for (const { el, it } of labelEls) {
    let vis = show && it.level.id === lid;
    if (vis) {
      const [x, z, w, d] = it.room.r;
      tmpV.set(X(x + w / 2), it.level.elev + (mode === 'plan' ? 0.2 : 1.1), Z(z + d / 2)).project(cam);
      vis = tmpV.z < 1 && Math.abs(tmpV.x) < 1.05 && Math.abs(tmpV.y) < 1.05;
      if (vis && mode === 'walk') { const dist = cam.position.distanceTo(new THREE.Vector3(X(x + w / 2), it.level.elev + 1.1, Z(z + d / 2))); vis = dist < 9; el.style.opacity = clamp(1.4 - dist / 8, .2, 1); } else el.style.opacity = 1;
      if (vis) { el.style.left = (tmpV.x * w2 + w2) + 'px'; el.style.top = (-tmpV.y * h2 + h2) + 'px'; }
    }
    el.style.display = vis ? '' : 'none';
    el.classList.toggle('sel', selected === it);
  }
}

/* ---------------- sun ---------------- */
let sunHour = 15.5;
function setSun(h) {
  sunHour = h;
  const t = (h - 6) / 13; // 0..1 daylight
  const elev = Math.sin(Math.PI * clamp(t, 0, 1)) * 72 * Math.PI / 180 + 0.03;
  const az = (90 + 180 * t) * Math.PI / 180; // east -> south -> west (north = -Z)
  const north = (CFG.site.north || 0) * Math.PI / 180;
  const r = 70;
  const dx = Math.sin(az + north), dz = -Math.cos(az + north);
  sun.position.set(dx * Math.cos(elev) * r, Math.sin(elev) * r, dz * Math.cos(elev) * r);
  sun.target.position.set(0, 0, 0);
  const low = 1 - clamp(Math.sin(elev) / 0.5, 0, 1);
  sun.color.setRGB(1, lerp(1, .72, low), lerp(.96, .5, low));
  sun.intensity = lerp(2.4, 1.0, low) * clamp(Math.sin(elev) * 4, 0.1, 1);
  hemi.intensity = lerp(0.95, 0.45, low);
  const sky = SKY_DAY.clone().lerp(SKY_DUSK, low * 0.85);
  if (h < 6.4 || h > 18.6) sky.lerp(SKY_NIGHT, .55);
  scene.background.copy(sky); scene.fog.color.copy(sky);
  const o = $('#o-sun'); if (o) { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); o.textContent = `${hh}:${String(mm).padStart(2, '0')}`; }
}

/* ---------------- modes ---------------- */
let mode = 'orbit';
let cutH = 1.3;
function lvl(id = currentLevelId) { return activeLevels().find(l => l.id === id); }
function setMode(m) {
  if (m === 'pres') return startPres();
  if (mode === 'pres') stopPres(true);
  if (mode === 'walk' && m !== 'walk') exitWalk();
  mode = m;
  document.body.classList.toggle('walk', m === 'walk');
  $$('.modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  controls.enabled = m === 'orbit' || m === 'doll';
  orthoControls.enabled = m === 'plan';
  controls.autoRotate = $('#t-rotate').checked && m === 'orbit';
  if (m === 'plan') framePlan();
  if (m === 'walk') enterWalk();
  if (m === 'doll') { const L = lvl(); frameLevel(L); }
  applyClip();
  updateVisibility();
  applyViewOffset();
}
function applyClip() {
  if (!renderer) return;
  const L = lvl();
  if ((mode === 'doll' || mode === 'plan') && L) {
    clipPlane.constant = L.elev + Math.min(cutH, L.height - 0.05);
    renderer.clippingPlanes = [clipPlane];
  } else renderer.clippingPlanes = [];
}
function updateVisibility() {
  site.visible = showSite && mode !== 'plan';
  if (desk) desk.visible = presState.desk;
  // in plan/doll show only levels up to the current one; clipping handles the cut
  const L = lvl();
  for (const id in levelGroups) {
    const g = levelGroups[id];
    g.group.visible = !(mode === 'plan' || mode === 'doll') || g.level.elev <= L.elev + 0.01;
  }
}
function setLevel(id, frame = true) {
  currentLevelId = id;
  $$('#levels button').forEach(b => b.classList.toggle('on', b.dataset.level === id));
  $$('#hud-floors button').forEach(b => b.classList.toggle('on', b.dataset.level === id));
  const L = lvl();
  $('#s-cut').max = (L.height).toFixed(2);
  applyClip(); updateVisibility();
  if (frame && mode === 'plan') framePlan();
  if (frame && mode === 'doll') frameLevel(L);
  if (mode === 'orbit' && frame) setMode('doll');
  drawMinimap();
}

/* camera framing */
const camAnim = { t: 1, from: null, to: null, tFrom: null, tTo: null };
function flyTo(pos, target, dur = 0.9) {
  camAnim.from = camera.position.clone(); camAnim.to = pos.clone();
  camAnim.tFrom = controls.target.clone(); camAnim.tTo = target.clone();
  camAnim.t = 0; camAnim.dur = dur;
}
function stepCamAnim(dt) {
  if (camAnim.t >= 1) return;
  camAnim.t = Math.min(1, camAnim.t + dt / camAnim.dur);
  const k = smooth(camAnim.t);
  camera.position.lerpVectors(camAnim.from, camAnim.to, k);
  controls.target.lerpVectors(camAnim.tFrom, camAnim.tTo, k);
}
function houseCenterY() { const ls = activeLevels(); return (ls[0].elev + ls[ls.length - 1].elev + ls[ls.length - 1].height) / 2; }
function preset(name) {
  const R = Math.max(W, D) * 1.9, cy = houseCenterY();
  const tgt = new THREE.Vector3(0, cy * 0.7, 0);
  const P = {
    front: new THREE.Vector3(0, cy + R * 0.25, R), back: new THREE.Vector3(0, cy + R * 0.25, -R),
    left: new THREE.Vector3(-R, cy + R * 0.25, 0), right: new THREE.Vector3(R, cy + R * 0.25, 0),
    top: new THREE.Vector3(0.01, R * 1.6, 0.01), reset: new THREE.Vector3(R * 0.75, cy + R * 0.45, R * 0.85)
  }[name];
  if (mode !== 'orbit' && mode !== 'doll') setMode('orbit');
  if (name === 'reset' && mode === 'doll') setMode('orbit');
  flyTo(P, tgt);
}
function frameLevel(L) {
  const R = Math.max(W, D) * 1.35;
  flyTo(new THREE.Vector3(R * 0.55, L.elev + R * 0.9, R * 0.8), new THREE.Vector3(0, L.elev, 0));
}
function panelPx() { return (innerWidth > 760 && mode !== 'walk' && mode !== 'pres') ? 340 : 0; }
function framePlan() {
  const L = lvl(); const avail = innerWidth - panelPx(), H = innerHeight - (innerWidth > 760 ? 70 : 150);
  const sc = Math.min(avail / (W * 1.12), H / (D * 1.12)); // px per metre
  const cxPx = avail / 2, cyPx = (innerWidth > 760 ? 70 : 60) + H / 2;
  orthoCam.left = -cxPx / sc; orthoCam.right = (innerWidth - cxPx) / sc;
  orthoCam.top = cyPx / sc; orthoCam.bottom = -(innerHeight - cyPx) / sc; orthoCam.zoom = 1;
  orthoCam.position.set(0, L.elev + 60, 0.001); orthoCam.up.set(0, 0, -1); orthoCam.lookAt(0, L.elev, 0);
  orthoCam.updateProjectionMatrix();
  orthoControls.target.set(0, L.elev, 0); orthoControls.update();
}
function applyViewOffset() {
  const off = panelPx() / 2;
  if (off) camera.setViewOffset(innerWidth, innerHeight, off, 0, innerWidth, innerHeight); else camera.clearViewOffset();
}

/* ---------------- room selection ---------------- */
function selectRoom(it, fly = true) {
  selected = it;
  if (it.level.id !== currentLevelId) setLevel(it.level.id, false);
  const r = it.room; const [x, z, w, d] = r.r;
  const card = $('#room-card'); card.hidden = false;
  const area = (w * d).toFixed(1);
  card.innerHTML = `<h3>${r.name}</h3><div class="en">${r.en || ''}</div>
    <dl><dt>الدور</dt><dd>${it.level.name}</dd><dt>النوع</dt><dd>${TYPE_AR[r.type] || r.type}</dd>
    <dt>المقاس</dt><dd>${w.toFixed(2)} × ${d.toFixed(2)} م (تقريبي)</dd><dt>المساحة</dt><dd>≈ ${area} م²</dd>
    <dt>المنسوب</dt><dd>${it.level.elev >= 0 ? '+' : ''}${it.level.elev.toFixed(2)} م</dd>
    <dt>الأبواب</dt><dd>${(r.doors || []).length} · النوافذ ${(r.win || []).length}</dd></dl>
    <div class="acts"><button class="go" id="rc-walk">🚶 ادخل الغرفة</button><button id="rc-view">👁 شوف</button></div>`;
  $('#rc-walk').onclick = () => walkInto(it);
  $('#rc-view').onclick = () => { if (mode === 'orbit' || mode === 'walk') setMode('doll'); focusRoom(it); };
  $$('#room-list button').forEach(b => b.classList.toggle('sel', b.dataset.room === r.id));
  if (fly && (mode === 'doll' || mode === 'orbit')) { if (mode === 'orbit') setMode('doll'); focusRoom(it); }
  if (window.innerWidth <= 760) $('#panel').classList.add('open');
  drawMinimap();
}
function focusRoom(it) {
  const [x, z, w, d] = it.room.r; const c = new THREE.Vector3(X(x + w / 2), it.level.elev, Z(z + d / 2));
  const R = Math.max(7, Math.max(w, d) * 1.8);
  flyTo(c.clone().add(new THREE.Vector3(R * 0.6, R * 1.05, R * 0.8)), c);
}

/* ---------------- free walk ---------------- */
const player = { x: 0, z: 0, y: 0, yaw: 0, pitch: 0, eye: 1.62, vy: 0 };
const keys = {};
let joy = { x: 0, y: 0, id: null }, lookTouch = null;
function groundAt(x, z, yFeet) {
  let best = -Infinity;
  for (const s of surfaces) {
    if (x < s.x0 || x > s.x1 || z < s.z0 || z > s.z1) continue;
    const h = typeof s.h === 'function' ? s.h(x, z) : s.h;
    if (h <= yFeet + 0.45 && h > best) best = h;
  }
  return best;
}
function blocked(x, z, yFeet) {
  const r = 0.24, y0 = yFeet + 0.4, y1 = yFeet + 1.75;
  for (const c of colliders) {
    if (c.y1 < y0 || c.y0 > y1) continue;
    if (x + r > c.x0 && x - r < c.x1 && z + r > c.z0 && z - r < c.z1) return true;
  }
  return false;
}
function canStand(x, z, yFeet) {
  const g = groundAt(x, z, yFeet);
  if (g === -Infinity || yFeet - g > 0.9) return null;
  if (blocked(x, z, g)) return null;
  return g;
}
function walkInto(it) {
  const r = it.room; const [x, z, w, d] = r.r; const y = it.level.elev + 0.05;
  const cands = [];
  const dd = (r.doors || [])[0];
  if (dd) { // stand just inside the first door, looking into the room
    const o = openingsOf(r, 'doors', 0.9, 0, 2.25)[0]; const side = typeof dd === 'string' ? dd : dd.s; const m = (o.a0 + o.a1) / 2;
    const inw = { n: [0, 1], s: [0, -1], w: [1, 0], e: [-1, 0] }[side];
    const bx = o.axis === 'x' ? m : o.c, bz = o.axis === 'x' ? o.c : m;
    for (const k of [0.8, 1.1, 0.6, 1.5]) cands.push([bx + inw[0] * k, bz + inw[1] * k, Math.atan2(-inw[0], -inw[1])]);
  }
  for (let k = 0; k < 60; k++) { const a = k * 2.4, rr = k * 0.08; cands.push([x + w / 2 + Math.cos(a) * rr, z + d / 2 + Math.sin(a) * rr, null]); }
  let pick = null, g = null;
  for (const c of cands) { if (!inRect(c[0], c[1], r.r)) continue; g = canStand(c[0], c[1], y); if (g != null) { pick = c; break; } }
  if (!pick) { toast('ما قدرت ألقى مكان فاضي داخل الغرفة'); return; }
  player.x = pick[0]; player.z = pick[1]; player.y = g;
  player.yaw = pick[2] != null ? pick[2] : Math.atan2(-(x + w / 2 - pick[0]), -(z + d / 2 - pick[1]) || -1); player.pitch = -0.08;
  currentLevelId = it.level.id;
  if (mode !== 'walk') setMode('walk'); else syncWalkLevel();
  toast('داخل: ' + r.name);
}
function enterWalk() {
  if (player.y === 0 && player.x === 0) {
    // default: start at the stair landing of the current level
    const st = liftStops.find(s => s.level.id === currentLevelId) || liftStops[0];
    if (st) { player.x = st.x; player.z = st.z + (CFG.stair.landingSide === 's' ? 1.2 : -1.2); player.y = st.level.elev; player.yaw = CFG.stair.landingSide === 's' ? Math.PI : 0; }
    const g = canStand(player.x, player.z, player.y + .05); if (g == null && st) { player.x = st.x; player.z = st.z; }
  }
  $('#walk-hud').hidden = false;
  buildHudFloors();
  interiorLight.intensity = 6;
  if (!isTouch) toast('اضغط على المشهد عشان تتحكم بالماوس', 2600);
  syncWalkLevel();
}
function exitWalk() {
  $('#walk-hud').hidden = true; interiorLight.intensity = 0;
  if (document.pointerLockElement) document.exitPointerLock();
}
function buildHudFloors() {
  const host = $('#hud-floors'); host.innerHTML = '';
  for (const L of activeLevels().slice().reverse()) {
    const b = document.createElement('button'); b.textContent = shortName(L); b.dataset.level = L.id; b.title = L.name + ' (المصعد)';
    b.onclick = e => { e.stopPropagation(); liftTo(L.id); };
    host.appendChild(b);
  }
  $$('#hud-floors button').forEach(b => b.classList.toggle('on', b.dataset.level === currentLevelId));
}
function shortName(L) { return { B: 'س', G: 'أ', F1: '1', F2: '2', F2c: '2', F2f: '2', R: 'سطح' }[L.id] || L.id; }
function liftTo(id) {
  const st = liftStops.find(s => s.level.id === id); if (!st) return;
  player.x = st.x; player.z = st.z; player.y = st.level.elev;
  player.yaw = CFG.stair.landingSide === 's' ? Math.PI : 0;
  syncWalkLevel(); toast('🛗 ' + st.level.name);
}
function levelOfY(y) { let best = activeLevels()[0]; for (const L of activeLevels()) if (y >= L.elev - 0.6) best = L; return best; }
function syncWalkLevel() {
  const L = levelOfY(player.y);
  if (L.id !== currentLevelId) { currentLevelId = L.id; $$('#levels button').forEach(b => b.classList.toggle('on', b.dataset.level === L.id)); }
  $$('#hud-floors button').forEach(b => b.classList.toggle('on', b.dataset.level === currentLevelId));
  const r = topRoomAt(L, player.x, player.z);
  $('#walk-where').textContent = L.name + (r ? ' · ' + r.name : (inStair(player.x, player.z) ? ' · الدرج' : ''));
}
function stepWalk(dt) {
  let f = 0, s = 0;
  if (keys.KeyW || keys.ArrowUp) f += 1; if (keys.KeyS || keys.ArrowDown) f -= 1;
  if (keys.KeyA) s -= 1; if (keys.KeyD) s += 1;
  if (keys.ArrowLeft) player.yaw += 1.8 * dt; if (keys.ArrowRight) player.yaw -= 1.8 * dt;
  f += -joy.y; s += joy.x;
  const run = keys.ShiftLeft || keys.ShiftRight || Math.hypot(joy.x, joy.y) > 0.92;
  const sp = (run ? 3.6 : 1.7) * dt;
  const len = Math.hypot(f, s); if (len > 1) { f /= len; s /= len; }
  const sinY = Math.sin(player.yaw), cosY = Math.cos(player.yaw);
  const dx = (-sinY * f + cosY * s) * sp, dz = (-cosY * f - sinY * s) * sp;
  if (dx || dz) {
    const sub = Math.ceil(Math.hypot(dx, dz) / 0.12);
    for (let i = 0; i < sub; i++) {
      const sx = dx / sub, sz = dz / sub;
      let g = canStand(player.x + sx, player.z + sz, player.y);
      if (g != null) { player.x += sx; player.z += sz; player.y = lerp(player.y, g, 0.5); continue; }
      g = canStand(player.x + sx, player.z, player.y); if (g != null) { player.x += sx; player.y = lerp(player.y, g, 0.5); continue; }
      g = canStand(player.x, player.z + sz, player.y); if (g != null) { player.z += sz; player.y = lerp(player.y, g, 0.5); }
    }
  }
  const g = groundAt(player.x, player.z, player.y);
  if (g > -Infinity) player.y = lerp(player.y, g, clamp(dt * 14, 0, 1));
  walkCam.position.set(X(player.x), player.y + player.eye, Z(player.z));
  walkCam.rotation.set(0, 0, 0, 'YXZ');
  walkCam.rotation.order = 'YXZ'; walkCam.rotation.y = player.yaw; walkCam.rotation.x = player.pitch;
  interiorLight.position.set(walkCam.position.x, walkCam.position.y + 0.8, walkCam.position.z);
  syncWalkLevel();
}

/* pointer / touch input for walk */
function onLookDelta(dx, dy, k = 0.0024) {
  player.yaw -= dx * k; player.pitch = clamp(player.pitch - dy * k, -1.35, 1.35);
}
canvas.addEventListener('click', () => {
  if (mode === 'walk' && !isTouch && !document.pointerLockElement) canvas.requestPointerLock?.();
});
document.addEventListener('pointerlockchange', () => { $('#walk-hint').style.opacity = document.pointerLockElement ? .35 : 1; });
document.addEventListener('mousemove', e => { if (mode === 'walk' && document.pointerLockElement === canvas) onLookDelta(e.movementX, e.movementY); });
let dragLook = null;
canvas.addEventListener('pointerdown', e => {
  if (mode !== 'walk') return;
  if (e.pointerType === 'mouse' && document.pointerLockElement) return;
  dragLook = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
window.addEventListener('pointermove', e => {
  if (dragLook && e.pointerId === dragLook.id && mode === 'walk') { onLookDelta(e.clientX - dragLook.x, e.clientY - dragLook.y, 0.005); dragLook.x = e.clientX; dragLook.y = e.clientY; }
});
window.addEventListener('pointerup', e => { if (dragLook && e.pointerId === dragLook.id) dragLook = null; });
(function joystick() {
  const el = $('#joy'), k = $('#joy-k');
  const upd = (cx, cy) => {
    const r = el.getBoundingClientRect(); const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    let dx = (cx - ox) / (r.width / 2), dy = (cy - oy) / (r.height / 2); const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
    joy.x = dx; joy.y = dy; k.style.transform = `translate(${dx * 38}px,${dy * 38}px)`;
  };
  el.addEventListener('pointerdown', e => { e.stopPropagation(); joy.id = e.pointerId; el.setPointerCapture(e.pointerId); upd(e.clientX, e.clientY); });
  el.addEventListener('pointermove', e => { if (e.pointerId === joy.id) upd(e.clientX, e.clientY); });
  const end = e => { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; k.style.transform = ''; } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
})();

/* ---------------- minimap / 2D plan ---------------- */
const COLORS = { bath: '#cfe0e4', kitchen: '#e9dcc4', store: '#d9d5cd', mech: '#d0ccc4', court: '#e5dccb', garden: '#b8d39a', pool: '#8fd0ea', terrace: '#efe7d8', balcony: '#efe7d8', void: 'rgba(0,0,0,0)', corridor: '#f6f2ea', master: '#f1e4d0', bedroom: '#f4e9d8', diwaniya: '#ead8bf', reception: '#ecdcc6', living: '#efe1cb', dining: '#efe1cb' };
function drawPlan(ctx, L, cw, ch, opts = {}) {
  ctx.clearRect(0, 0, cw, ch);
  const pad = opts.pad || 8; const s = Math.min((cw - 2 * pad) / W, (ch - 2 * pad) / D);
  const ox = (cw - W * s) / 2, oz = (ch - D * s) / 2;
  const P = (x, z) => [ox + x * s, oz + z * s];
  ctx.fillStyle = opts.bg || 'rgba(255,255,255,.0)'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#999'; ctx.setLineDash([4, 3]); ctx.strokeRect(ox, oz, W * s, D * s); ctx.setLineDash([]);
  for (const r of L.rooms) {
    const [x, z, w, d] = r.r; const [a, b] = P(x, z);
    ctx.fillStyle = r.green ? '#b8d39a' : (COLORS[r.type] || '#f3ecdf');
    if (r.type === 'void') { ctx.strokeStyle = '#bbb'; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(a + w * s, b + d * s); ctx.moveTo(a + w * s, b); ctx.lineTo(a, b + d * s); ctx.stroke(); }
    else ctx.fillRect(a, b, w * s, d * s);
    if (selected && selected.room === r) { ctx.fillStyle = 'rgba(181,131,59,.45)'; ctx.fillRect(a, b, w * s, d * s); }
    ctx.strokeStyle = OPEN_TYPES.has(r.type) ? 'rgba(0,0,0,.18)' : '#333'; ctx.lineWidth = OPEN_TYPES.has(r.type) ? 1 : Math.max(1, s * 0.15);
    ctx.strokeRect(a, b, w * s, d * s);
    if (opts.text && w * s > 34 && r.type !== 'void') { ctx.fillStyle = '#222'; ctx.font = `${Math.max(9, Math.min(14, s * 0.55))}px Tahoma,sans-serif`; ctx.textAlign = 'center'; ctx.fillText(r.name, a + w * s / 2, b + d * s / 2 + 4); }
  }
  if (CFG.stair) { const [x, z, w, d] = CFG.stair.r; const [a, b] = P(x, z); ctx.fillStyle = '#ddd'; ctx.fillRect(a, b, w * s, d * s); ctx.strokeStyle = '#555'; ctx.lineWidth = 1; ctx.strokeRect(a, b, w * s, d * s); for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(a, b + i * d * s / 8); ctx.lineTo(a + w * s, b + i * d * s / 8); ctx.stroke(); } }
  return { s, ox, oz };
}
let mmXf = null;
function drawMinimap() {
  const c = $('#minimap'); const L = lvl(); if (!L) return;
  const ctx = c.getContext('2d');
  mmXf = drawPlan(ctx, L, c.width, c.height, { pad: 10, bg: 'rgba(255,255,255,.0)' });
  const { s, ox, oz } = mmXf;
  let px, pz, yaw;
  if (mode === 'walk') { px = player.x; pz = player.z; yaw = player.yaw; }
  else { const cam = mode === 'plan' ? orthoCam : camera; px = cam.position.x + W / 2; pz = cam.position.z + D / 2; const dir = new THREE.Vector3(); cam.getWorldDirection(dir); yaw = Math.atan2(-dir.x, -dir.z); }
  const a = ox + px * s, b = oz + pz * s;
  ctx.save(); ctx.translate(clamp(a, 4, c.width - 4), clamp(b, 4, c.height - 4)); ctx.rotate(-yaw);
  ctx.fillStyle = 'rgba(181,131,59,.25)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 26, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6); ctx.fill();
  ctx.fillStyle = '#b5833b'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#555'; ctx.font = '11px Tahoma'; ctx.textAlign = 'right'; ctx.fillText(L.name, c.width - 8, c.height - 6);
  // edge labels
  const e = CFG.site.edges || {}; ctx.font = '9px Tahoma'; ctx.fillStyle = '#888'; ctx.textAlign = 'center';
  if (e.n) ctx.fillText(e.n, c.width / 2, oz - 2); if (e.s) ctx.fillText(e.s, c.width / 2, oz + D * s + 9);
}
$('#minimap').addEventListener('click', ev => {
  if (!mmXf) return; const c = ev.currentTarget; const rc = c.getBoundingClientRect();
  const x = ((ev.clientX - rc.left) * c.width / rc.width - mmXf.ox) / mmXf.s, z = ((ev.clientY - rc.top) * c.height / rc.height - mmXf.oz) / mmXf.s;
  const L = lvl(); const r = topRoomAt(L, x, z);
  if (!r) return; const it = roomIndex.find(i => i.room === r && i.level === L); if (!it) return;
  if (mode === 'walk') walkInto(it); else selectRoom(it);
});

/* ---------------- scene picking ---------------- */
const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
let downAt = null;
canvas.addEventListener('pointerdown', e => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', e => {
  if (!downAt || mode === 'walk' || mode === 'pres') return;
  if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  const cam = mode === 'plan' ? orthoCam : camera;
  ray.setFromCamera(ndc, cam);
  const hits = ray.intersectObject(house, true).filter(h => {
    let o = h.object; while (o) { if (!o.visible) return false; o = o.parent; }
    if (renderer.clippingPlanes.length && h.point.y > clipPlane.constant + 0.01) return false;
    return true;
  });
  if (!hits.length) return;
  const p = hits[0].point; const x = p.x + W / 2, z = p.z + D / 2;
  const L = levelOfY(p.y + 0.3);
  const cand = [L, ...activeLevels().filter(l => l !== L).reverse()];
  for (const lv of cand) { if (lv.elev > p.y + 0.4) continue; const r = topRoomAt(lv, x, z); if (r && r.type !== 'void') { const it = roomIndex.find(i => i.room === r); if (it) { selectRoom(it, mode === 'orbit'); return; } } }
});

/* ---------------- UI wiring ---------------- */
function buildUIForLevels() {
  const ls = activeLevels();
  const host = $('#levels'); host.innerHTML = '';
  for (const L of ls.slice().reverse()) {
    const b = document.createElement('button'); b.textContent = L.name.replace(/ \(.+\)/, ''); b.dataset.level = L.id; b.title = L.en;
    b.onclick = () => setLevel(L.id);
    b.classList.toggle('on', L.id === currentLevelId); host.appendChild(b);
  }
  const vh = $('#variants'); vh.innerHTML = '';
  for (const v of (CFG.variants || [])) {
    const b = document.createElement('button'); b.textContent = v.name; b.title = v.en; b.classList.toggle('on', v.id === variant);
    b.onclick = () => { if (variant === v.id) return; const wasWalk = mode === 'walk'; variant = v.id; const keep = currentLevelId; build(); buildLabels(); buildRoomList(); if (!lvl(keep)) { const L = activeLevels().find(l => Math.abs(l.elev - (CFG.levels.find(q => q.id === keep) || {}).elev) < .01); if (L) currentLevelId = L.id; } setLevel(currentLevelId, false); if (wasWalk) buildHudFloors(); toast(v.name); };
    vh.appendChild(b);
  }
}
function buildRoomList(filter = '') {
  const host = $('#room-list'); host.innerHTML = '';
  const f = filter.trim();
  for (const L of activeLevels().slice().reverse()) {
    const items = roomIndex.filter(i => i.level === L && (!f || i.room.name.includes(f) || (i.room.en || '').toLowerCase().includes(f.toLowerCase())));
    if (!items.length) continue;
    const h = document.createElement('div'); h.className = 'lv'; h.textContent = `${L.name} · ${L.elev >= 0 ? '+' : ''}${L.elev.toFixed(2)}`; host.appendChild(h);
    for (const it of items) {
      const b = document.createElement('button'); b.dataset.room = it.room.id;
      b.innerHTML = `<span>${it.room.name}</span><small>${(it.room.r[2] * it.room.r[3]).toFixed(1)} م²</small>`;
      b.onclick = () => selectRoom(it);
      host.appendChild(b);
    }
  }
}
function buildInfo() {
  const m = CFG.meta; const ls = activeLevels();
  $('#t-title').textContent = m.title; $('#t-sub').textContent = m.location;
  $('#info').innerHTML = `<h4>${m.title} — ${m.titleEn}</h4>
  <p>${m.location}<br><span class="muted">${m.source}</span></p>
  <p><b>الأرض:</b> ${W} × ${D} م (${(W * D).toFixed(0)} م²) · ${Object.entries(CFG.site.edges || {}).map(([k, v]) => ({ n: 'شمال', s: 'جنوب', e: 'شرق', w: 'غرب' }[k] + ': ' + v)).join(' · ')}</p>
  <p><b>الأدوار والمناسيب (من المخطط):</b></p><ul>${CFG.levels.map(l => `<li>${l.name}: ${l.elev >= 0 ? '+' : ''}${l.elev.toFixed(2)} م · ارتفاع الدور ${l.height.toFixed(2)} م</li>`).join('')}</ul>
  <p><b>الافتراضات:</b></p><ul>
   <li>المقاسات مقروءة من المخططات (1:100) ومقربة؛ النموذج <b>تصوري</b> مو للتنفيذ.</li>
   <li>الدرج مرسوم كدرج «U» مبسّط داخل بيت الدرج والمصعد بالوسط؛ عدد الدرجات الحقيقي بالمخطط.</li>
   <li>سماكة الجدران 20 سم، الأبواب 2.25 م، جلسة الشبابيك 0.9 م — افتراضات عامة.</li>
   <li>الأثاث رمزي، والمواد (رخام/باركيه/سيراميك) اقتراح للعرض.</li>
   <li>اتجاه الشمال مفترض لأعلى المخطط (للشمس فقط).</li>
   <li>الواجهات ما كانت ضمن الملفات، فالشكل الخارجي مبسّط (لياسة فاتحة + زجاج).</li>
   ${CFG.variants ? '<li>الدور الثاني له خيارين بالمخطط: الحالي والمستقبلي — بدّل بينهم من الأعلى.</li>' : ''}
  </ul>
  <p class="muted">${m.disclaimer}</p>
  <p class="muted">عدّل <code>house-config.json</code> (الغرف بالمتر: [x, z, عرض, عمق] من زاوية الأرض الشمالية الغربية) وحمّله من تبويب «التحكم».</p>
  <p class="muted">Three.js r160 © three.js authors (MIT).</p>`;
  $('#phase-list').innerHTML = PROG.map(p => `<div><span>${p.ar}</span><small>${p.w[0]}–${p.w[1]}</small></div>`).join('');
  void ls;
}

/* ---------------- presentation (scroll-driven): Atelier 1:100 -> Sequence 38 weeks ---------------- */
const presState = { on: false, p: 0, desk: false, card: false };
const SCENES = [
  { p: [0, .14], k: 'ATELIER 1:100', h: 'مجسم كرتون على طاولة المعماري', t: 'نفس المخطط اللي رسمه المكتب — كمجسم أبيض بمقياس ١:١٠٠. كمّل تمرير.' },
  { p: [.14, .24], k: 'SCALE 1:1', h: 'من المجسم… للبيت الحقيقي', t: 'المجسم يكبر لين يصير بالحجم الطبيعي على الأرض.' },
  { p: [.24, .88], k: 'SEQUENCE // A-901', h: '', t: '' },
  { p: [.88, 1.01], k: 'HANDOVER', h: 'التسليم', t: 'الأسبوع ٣٨ — البيت جاهز. ابدأ التجول الحر وامشِ بكل غرفة.' }
];
function buildDesk() {
  desk = new THREE.Group(); scene.add(desk);
  const ls = activeLevels(); const y0 = ls[0].elev - 0.32;
  const S = 100; // 1:100 illusion — the desk is 100x so the full-size house reads as a model
  const top = new THREE.Mesh(boxGeo, MAT.desk); top.scale.set(1.8 * S, 0.04 * S, 1.0 * S); top.position.set(0, y0 - 0.04 * S, 0); top.receiveShadow = true; desk.add(top);
  // drawing sheet with the plan
  const c = document.createElement('canvas'); c.width = 1400; c.height = 990; const g = c.getContext('2d');
  g.fillStyle = '#fbfaf7'; g.fillRect(0, 0, 1400, 990); g.strokeStyle = '#222'; g.lineWidth = 3; g.strokeRect(30, 30, 1340, 930);
  const L = ls.find(l => l.elev >= 0) || ls[0];
  g.save(); g.translate(60, 60); drawPlan(g, L, 900, 870, { pad: 20, text: true, bg: '#fbfaf7' }); g.restore();
  g.fillStyle = '#222'; g.font = 'bold 34px Tahoma'; g.textAlign = 'left'; g.fillText(CFG.meta.titleEn.toUpperCase(), 990, 120);
  g.font = '24px Tahoma'; g.fillText(L.en.toUpperCase() + ' PLAN — 1:100', 990, 160); g.fillText('SHEET A-901', 990, 200);
  g.strokeRect(970, 70, 380, 160);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.594 * S, 0.42 * S), new THREE.MeshStandardMaterial({ map: tex, roughness: 1 }));
  sheet.rotation.x = -Math.PI / 2; sheet.rotation.z = 0.06; sheet.position.set(-0.42 * S, y0 + 0.02, 0.18 * S); sheet.receiveShadow = true; desk.add(sheet);
  // cutting mat under the model
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(0.45 * S, 0.36 * S), new THREE.MeshStandardMaterial({ color: 0x2f5d4a, roughness: 1 }));
  mat.rotation.x = -Math.PI / 2; mat.position.set(0, y0 + 0.01, 0); mat.receiveShadow = true; desk.add(mat);
  // pencil + scale rule
  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.18 * S, 6), M({ color: 0xe0b23a, roughness: .5 }));
  pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.5; pen.position.set(0.3 * S, y0 + 0.004 * S, 0.22 * S); pen.castShadow = true; desk.add(pen);
  const rule = new THREE.Mesh(boxGeo, M({ color: 0xf2f2f2, roughness: .4 })); rule.scale.set(0.3 * S, 0.004 * S, 0.03 * S); rule.position.set(0.05 * S, y0, -0.24 * S); rule.rotation.y = -0.2; rule.castShadow = true; desk.add(rule);
  desk.visible = false;
}
let realMats = null;
function setCard(on) {
  if (presState.card === on) return; presState.card = on;
  if (on) {
    realMats = new Map();
    house.traverse(o => { if (o.isMesh) { realMats.set(o, o.material); o.material = o.material.transparent ? MAT.cardGlass : MAT.card; } });
    site.traverse(o => { if (o.isMesh && !o.userData.siteGround) { realMats.set(o, o.material); o.material = MAT.card; } });
    if (!edgesGroup) {
      edgesGroup = new THREE.Group(); const lm = new THREE.LineBasicMaterial({ color: 0x8a8578, transparent: true, opacity: .55 });
      const eg = new THREE.EdgesGeometry(boxGeo);
      house.traverse(o => { if (o.isMesh && o.geometry === boxGeo && (o.userData.wall || o.parent?.parent === house || o.userData.lift)) { const l = new THREE.LineSegments(eg, lm); l.matrixAutoUpdate = false; o.updateWorldMatrix(true, false); l.matrix.copy(o.matrixWorld); edgesGroup.add(l); } });
    }
    scene.add(edgesGroup);
  } else {
    if (realMats) for (const [o, m] of realMats) o.material = m;
    realMats = null; if (edgesGroup) scene.remove(edgesGroup);
  }
}
function startPres() {
  if (mode === 'walk') exitWalk();
  mode = 'pres'; presState.on = true;
  document.body.classList.add('pres'); document.body.classList.remove('walk');
  $$('.modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === 'pres'));
  if (!desk) buildDesk();
  controls.enabled = false; orthoControls.enabled = false; renderer && (renderer.clippingPlanes = []);
  for (const id in levelGroups) levelGroups[id].group.visible = true;
  $('#pres').hidden = false; $('#pres-ui').hidden = false;
  $('#pres-tiles').innerHTML = PROG.map((p, i) => `<div data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b>${p.k}<br>${p.ar}</div>`).join('');
  camera.clearViewOffset();
  $('#pres').scrollTop = 0; $('#pres').focus();
  onPresScroll();
}
function stopPres(silent) {
  presState.on = false; document.body.classList.remove('pres');
  $('#pres').hidden = true; $('#pres-ui').hidden = true;
  setCard(false); presState.desk = false; if (desk) desk.visible = false;
  setWeek(+$('#s-week').value);
  applyFurniture();
  if (!silent) { mode = 'orbit'; setMode('orbit'); preset('reset'); }
}
function onPresScroll() {
  const el = $('#pres'); const max = el.scrollHeight - el.clientHeight;
  presState.p = clamp(el.scrollTop / Math.max(1, max), 0, 1);
}
$('#pres').addEventListener('scroll', onPresScroll, { passive: true });
function weekAt(p) { const t = clamp((p - .24) / (.88 - .24), 0, 1); return 38 * (0.65 * t + 0.35 * smooth(t)); }
let presSmooth = 0;
function stepPres(dt) {
  presSmooth = lerp(presSmooth, presState.p, clamp(dt * 6, 0, 1));
  const p = presSmooth;
  const sc = SCENES.find(s => p >= s.p[0] && p < s.p[1]) || SCENES[SCENES.length - 1];
  const cy = houseCenterY(); const R = Math.max(W, D);
  // desk & card phases
  const inAtelier = p < .2;
  presState.desk = p < .24; if (desk) desk.visible = presState.desk;
  site.visible = !presState.desk;
  setCard(inAtelier);
  let wk;
  if (p < .24) { wk = 38; for (const id in levelGroups) levelGroups[id].furn.children.forEach(c => c.userData.furnHidden = true); }
  else { for (const id in levelGroups) levelGroups[id].furn.children.forEach(c => c.userData.furnHidden = !showFurn); wk = weekAt(p); }
  setWeek(wk, true);
  // camera path
  const ang = lerp(-0.7, 2.4, p);
  let dist, hgt, tY;
  if (p < .14) { const t = p / .14; dist = lerp(R * 6.5, R * 4.2, smooth(t)); hgt = lerp(R * 4.6, R * 2.4, smooth(t)); tY = activeLevels()[0].elev; }
  else if (p < .24) { const t = smooth((p - .14) / .1); dist = lerp(R * 4.2, R * 1.9, t); hgt = lerp(R * 2.4, R * 0.9, t); tY = lerp(activeLevels()[0].elev, cy * .6, t); }
  else if (p < .88) { const t = (p - .24) / .64; dist = lerp(R * 1.9, R * 1.5, t); hgt = lerp(R * 1.2, R * 0.55, t) + Math.sin(t * Math.PI) * R * .3; tY = lerp(cy * .3, cy * .6, t); }
  else { const t = smooth((p - .88) / .12); dist = lerp(R * 1.5, R * 1.7, t); hgt = lerp(R * .55, R * .4, t); tY = cy * .55; }
  camera.position.set(Math.sin(ang) * dist, tY + hgt, Math.cos(ang) * dist);
  camera.lookAt(0, tY, 0);
  // captions
  const pi = PROG.findIndex(q => wk >= q.w[0] && wk < q.w[1]);
  if (sc.k.startsWith('SEQUENCE')) {
    const ph = PROG[pi < 0 ? PROG.length - 1 : pi];
    $('#pres-kicker').textContent = `SEQUENCE // SHEET A-901 · WEEK ${wk.toFixed(0).padStart(2, '0')} / 38`;
    $('#pres-h').textContent = ph.ar; $('#pres-p').textContent = `${ph.k} — الأسابيع ${ph.w[0]}–${ph.w[1]} (جدول تصوري)`;
  } else { $('#pres-kicker').textContent = sc.k; $('#pres-h').textContent = sc.h; $('#pres-p').textContent = sc.t; }
  $$('#pres-tiles div').forEach((d, i) => { d.classList.toggle('on', p >= .24 && i === pi); d.classList.toggle('done', p >= .24 && (wk >= PROG[i].w[1])); });
  $('#pres-bar i').style.width = (p * 100).toFixed(1) + '%';
}
$('#pres-exit').onclick = () => stopPres(false);
$('#pres-walk').onclick = () => { stopPres(true); mode = 'orbit'; setMode('walk'); };

/* ---------------- screenshot / config ---------------- */
function screenshot() {
  render();
  const url = renderer.domElement.toDataURL('image/png');
  const a = document.createElement('a'); a.href = url; a.download = `${CFG.meta.id}-${mode}-${Date.now()}.png`; a.click();
  toast('تم حفظ الصورة');
}
$('#btn-shot').onclick = screenshot;
$('#btn-cfg').onclick = () => {
  const blob = new Blob([JSON.stringify(CFG, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'house-config.json'; a.click();
};
$('#cfg-file').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const c = JSON.parse(await f.text()); validateCfg(c); loadConfig(c); toast('تم تحميل الإعدادات'); }
  catch (err) { toast('ملف غير صالح: ' + err.message, 4000); }
};
function validateCfg(c) {
  if (!c.site || !c.levels || !c.levels.length) throw new Error('ينقصه site أو levels');
  for (const l of c.levels) for (const r of l.rooms) if (!Array.isArray(r.r) || r.r.length !== 4) throw new Error('غرفة بدون r صحيح: ' + (r.id || r.name));
}
function loadConfig(c) {
  CFG = c; variant = (CFG.variants && CFG.variants[0].id) || null; currentLevelId = null; selected = null; $('#room-card').hidden = true;
  if (desk) { scene.remove(desk); desk = null; }
  build(); buildLabels(); buildRoomList(); buildInfo(); setSun(sunHour); drawMinimap();
  player.x = player.z = player.y = 0;
  if (mode !== 'orbit') setMode('orbit'); preset('reset');
}

/* ---------------- controls wiring ---------------- */
$$('.modes button').forEach(b => b.onclick = () => setMode(b.dataset.mode));
$$('.tabs button').forEach(b => b.onclick = () => {
  $$('.tabs button').forEach(x => x.classList.toggle('on', x === b));
  $$('section[data-pane]').forEach(s => s.classList.toggle('on', s.dataset.pane === b.dataset.tab));
  if (innerWidth <= 760) $('#panel').classList.add('open');
});
$$('.presets button').forEach(b => b.onclick = () => preset(b.dataset.preset));
$('#s-cut').oninput = e => { cutH = +e.target.value; $('#o-cut').textContent = cutH.toFixed(2) + ' م'; if (mode === 'orbit') setMode('doll'); applyClip(); };
$('#s-sun').oninput = e => setSun(+e.target.value);
$('#s-week').oninput = e => { stopPlay(); setWeek(+e.target.value, true); };
$('#t-labels').onchange = e => { showLabels = e.target.checked; };
$('#t-furn').onchange = e => { showFurn = e.target.checked; applyFurniture(); };
$('#t-rotate').onchange = e => { controls.autoRotate = e.target.checked && mode === 'orbit'; if (e.target.checked && mode !== 'orbit') setMode('orbit'); };
$('#t-site').onchange = e => { showSite = e.target.checked; updateVisibility(); };
$('#room-filter').oninput = e => buildRoomList(e.target.value);
$('#btn-help').onclick = () => { $('#help').hidden = false; };
$('#help-x').onclick = () => { $('#help').hidden = true; };
$('#help').onclick = e => { if (e.target.id === 'help') $('#help').hidden = true; };
$('#btn-exit-walk').onclick = () => setMode('orbit');
$('#grab').onclick = () => $('#panel').classList.toggle('open');
let playing = null;
function stopPlay() { if (playing) { cancelAnimationFrame(playing); playing = null; $('#btn-play').textContent = '▶ تشغيل المراحل'; } }
$('#btn-play').onclick = () => {
  if (playing) return stopPlay();
  let w = week >= 37.9 ? 0 : week; $('#btn-play').textContent = '⏸ إيقاف';
  if (mode === 'doll' || mode === 'plan') setMode('orbit');
  let last = performance.now();
  const tick = now => { w += (now - last) / 1000 * 3.2; last = now; setWeek(Math.min(38, w)); if (w < 38) playing = requestAnimationFrame(tick); else stopPlay(); };
  playing = requestAnimationFrame(tick);
};
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' && e.target.type !== 'range' && e.target.type !== 'checkbox') return;
  keys[e.code] = true;
  if (mode === 'walk' && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (mode === 'pres' && e.code === 'Escape') return stopPres(false);
  if (e.code === 'Escape') { if (!$('#help').hidden) { $('#help').hidden = true; return; } if (mode === 'walk' && !document.pointerLockElement) setMode('orbit'); }
  if (mode === 'pres') return;
  if (e.repeat) return;
  const map = { Digit1: 'orbit', Digit2: 'doll', Digit3: 'plan', Digit4: 'walk', Digit5: 'pres' };
  if (map[e.code]) setMode(map[e.code]);
  if (e.code === 'KeyH' || e.key === '?') $('#help').hidden = !$('#help').hidden;
  if (e.code === 'KeyL') { $('#t-labels').click(); }
  if (e.code === 'KeyF') { $('#t-furn').click(); }
  if (e.code === 'KeyR' && mode !== 'walk') { $('#t-rotate').click(); }
  if (e.code === 'KeyP') screenshot();
  if (e.code === 'PageUp' || e.code === 'PageDown') {
    e.preventDefault(); const ls = activeLevels(); const i = ls.findIndex(l => l.id === currentLevelId);
    const j = clamp(i + (e.code === 'PageUp' ? 1 : -1), 0, ls.length - 1);
    if (mode === 'walk') liftTo(ls[j].id); else setLevel(ls[j].id);
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

/* ---------------- loop ---------------- */
let lastT = performance.now(), mmT = 0;
function render() {
  const cam = mode === 'walk' ? walkCam : (mode === 'plan' ? orthoCam : camera);
  renderer.render(scene, cam);
  return cam;
}
function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (mode === 'walk') stepWalk(dt);
  else if (mode === 'pres') stepPres(dt);
  else { stepCamAnim(dt); if (mode === 'plan') orthoControls.update(); else controls.update(); }
  const cam = render();
  updateLabels(cam);
  mmT += dt; if (mmT > 0.1) { mmT = 0; drawMinimap(); }
  requestAnimationFrame(loop);
}
function onResize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = walkCam.aspect = w / h; camera.updateProjectionMatrix(); walkCam.updateProjectionMatrix();
  applyViewOffset();
  if (mode === 'plan') framePlan();
}

/* ---------------- no-WebGL fallback ---------------- */
function showNoGL() {
  $('#loader').classList.add('done');
  $('#nogl').hidden = false; ['#top', '#panel', '#minimap'].forEach(s => $(s).style.display = 'none');
  W = CFG.site.w; D = CFG.site.d;
  const host = $('#nogl-levels'); const c = $('#nogl-c');
  const show = L => { $$('#nogl-levels button').forEach(b => b.classList.toggle('on', b.dataset.l === L.id)); drawPlan(c.getContext('2d'), L, c.width, c.height, { pad: 30, text: true, bg: '#faf8f3' }); };
  for (const L of CFG.levels) { const b = document.createElement('button'); b.textContent = L.name; b.dataset.l = L.id; b.onclick = () => show(L); host.appendChild(b); }
  show(CFG.levels.find(l => l.elev >= 0) || CFG.levels[0]);
}

/* ---------------- boot ---------------- */
async function boot() {
  // when served over http(s), prefer the editable house-config.json next to index.html
  if (/^https?:/.test(location.protocol)) {
    try { const r = await fetch('house-config.json', { cache: 'no-store' }); if (r.ok) { const c = await r.json(); validateCfg(c); CFG = c; } } catch (e) { /* keep embedded copy */ }
  }
  variant = (CFG.variants && CFG.variants[0].id) || null;
  const qv = new URLSearchParams(location.search);
  if (qv.get('variant') && CFG.variants?.some(v => v.id === qv.get('variant'))) variant = qv.get('variant');
  if (!renderer) { buildInfo(); return showNoGL(); }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = false;
  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.08; controls.maxPolarAngle = Math.PI * 0.495; controls.minDistance = 3; controls.maxDistance = 220; controls.autoRotateSpeed = 0.8;
  controls.addEventListener('start', () => { camAnim.t = 1; });
  orthoControls = new OrbitControls(orthoCam, canvas);
  orthoControls.enableRotate = false; orthoControls.screenSpacePanning = true; orthoControls.enabled = false; orthoControls.minZoom = 0.5; orthoControls.maxZoom = 8;
  orthoControls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
  orthoControls.touches = { ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_PAN };
  build(); buildLabels(); buildRoomList(); buildInfo();
  setSun(sunHour); $('#o-cut').textContent = cutH.toFixed(2) + ' م';
  onResize(); window.addEventListener('resize', onResize);
  const R = Math.max(W, D) * 1.9; const cy = houseCenterY();
  camera.position.set(R * 0.75, cy + R * 0.45, R * 0.85); controls.target.set(0, cy * 0.7, 0); controls.update();
  // deep links: ?mode=walk&level=G&room=g-master&week=20&sun=17
  const m = qv.get('mode'), lv = qv.get('level'), rm = qv.get('room'), wk = qv.get('week'), sn = qv.get('sun');
  if (sn) { $('#s-sun').value = sn; setSun(+sn); }
  if (wk != null) { $('#s-week').value = wk; setWeek(+wk); }
  if (lv && lvl(lv)) setLevel(lv, false);
  if (m && m !== 'orbit') setMode(m);
  if (rm) { const it = roomIndex.find(i => i.room.id === rm); if (it) { if (m === 'walk') walkInto(it); else selectRoom(it); } }
  if (qv.get('p') && mode === 'pres') { requestAnimationFrame(() => { const el = $('#pres'); el.scrollTop = (+qv.get('p')) * (el.scrollHeight - el.clientHeight); presSmooth = +qv.get('p'); onPresScroll(); presSmooth = presState.p; }); }
  requestAnimationFrame(loop);
  setTimeout(() => $('#loader').classList.add('done'), 150);
  window.__villa = { setMode, setLevel, walkInto, roomIndex: () => roomIndex, player, keys, setWeek, liftTo, get mode() { return mode; }, get level() { return currentLevelId; }, groundAt, canStand, presState, stepWalk };
}
boot();
