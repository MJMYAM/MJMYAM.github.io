// The house, as a list of parts: here it is a real villa, read from its plans (villa-config.js, made from house-config.json).
// 1 unit = 1 metre of house. On the desk that is 1 cm, so the desk is built a hundred times its size
// and this file never has to know it is a model.
// World frame of the page: x runs from the plot's north edge to its south edge (the sun and the view are at +x),
// z runs from the east boundary to the street on the west (+z). y up; the natural ground is at -3.20.
// Phases: 1 footings, 2 basement, 3 ground slab, 4 upper floors, 5 stairs, 6 roof, 7 glass, 8 fit out.
import VILLA from './villa-config.js';
import { villaParts, frameOf } from './villa-parts.js';

export function makeRnd(s) {
  let seed = s;
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const GRADE = -3.2; // the natural ground, where the little figure stands
export const VP = villaParts(VILLA.cfg, VILLA.story.variant);
export const F = frameOf(VP, { cx: 11, cz: -2, oy: GRADE });
const S = VILLA.story;
export const META = VILLA.cfg.meta;
export const LEVELS = VP.levels.map((L) => ({ id: L.id, elev: L.elev, height: L.height, y: L.elev + GRADE, name: L.en || L.name }));

// semantic materials of the plan -> this page's materials
const MAT = {
  conc: 'conc', extWall: 'conc', intWall: 'plaster', ceiling: 'plaster', gravel: 'gravel', liftCore: 'conc', tank: 'white',
  marble: 'stone', wood: 'oak', tile: 'floorL', screed: 'floorL', pave: 'pave', grass: 'turf', poolTile: 'poolTile', stairTop: 'stone',
  frame: 'steel', doorFrame: 'walnut', glass: 'glass', water: 'water',
  darkwood: 'walnut', fabric: 'fabric', majlis: 'rust', cushion: 'linen', bed: 'linen', throw: 'ochre', white: 'white',
  counter: 'charcoal', cabinet: 'ceramic', carpet: 'rug', stone: 'stone', dark: 'charcoal', metal: 'steel', mirror: 'mirror',
};
const mapM = (m) => (typeof m === 'string' ? MAT[m] || m : { all: MAT[m.all] || m.all, top: m.top && (MAT[m.top] || m.top), bot: m.bot && (MAT[m.bot] || m.bot) });

// world rectangles kept clear of furniture so the walk never passes through a chair: [x0, z0, x1, z1] in the plot frame
const clearRects = (S.clear || []).map(([x, z, w, d, lvl]) => ({ b: F.bx([x, -99, z, x + w, 99, z + d]), lvl }));
const cleared = (p) => p.k === 'furn' && clearRects.some((c) => (c.lvl == null || c.lvl === p.lvl) && p.b[0] < c.b[3] && p.b[3] > c.b[0] && p.b[2] < c.b[5] && p.b[5] > c.b[2]);

let CACHE = null;
export function houseParts() {
  if (CACHE) return CACHE.map((p) => ({ ...p }));
  const out = [];
  for (const p of VP.parts) {
    const q = { ...p, b: F.bx(p.b), m: mapM(p.m) };
    if (cleared(q)) continue;
    out.push(q);
  }
  CACHE = out;
  return out.map((p) => ({ ...p }));
}

// plot point (x, elevation, z) -> world
export const W = (x, y, z) => F.pt(x, y, z);

// trees: the gardens of the plan, then the street trees and the open land around the plot
const kinds = ['olive', 'round', 'cypress'];
export const TREES = [];
VP.trees.forEach((t, i) => {
  if ((S.dropTrees || []).some(([x, z]) => Math.hypot(t.x - x, t.z - z) < 0.6)) return; const [x, y, z] = W(t.x, t.y, t.z); TREES.push([t.s < 0.8 ? 'round' : kinds[i % 2], x, y, z, true]); });
for (const [kind, x, z] of S.outsideTrees || []) TREES.push([kind, x, GRADE, z, false]);
// people: [x, y, z, rotation], placed in the plot frame by the story
export const PEOPLE = (S.people || []).map(([x, y, z, r]) => { const p = W(x, y, z); return [p[0], p[1], p[2], r]; });

// ---------------------------------------------------------------- the story of this villa, in world coordinates
// The story file gives everything in the plot frame (x east, z south, y = elevation); the page reads it here.
const elevAt = (lvlId) => VP.levels.find((l) => l.id === lvlId).elev;
const v3 = (a) => { const p = W(a[0], a[1], a[2]); return p; };
const key = (k) => ({ p: v3(k.slice(0, 3)), t: v3(k.slice(3, 6)) });
const dk = S.desk, dElev = elevAt(dk.level);
const dw = W(dk.x, dElev + 0.76, dk.z);
const face = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[dk.chair]; // where the chair stands, from the desk, in the plot
const cp = W(dk.x + face[0] * 0.95, dElev, dk.z + face[1] * 0.95);
const fw = [dw[0] - cp[0], dw[2] - cp[2]];
const lampsOut = [];
for (const L of VP.lights) {
  const room = VP.rooms.find((r) => r.id === L.room); if (!room) continue;
  if (!['living', 'dining', 'reception', 'diwaniya', 'kitchen'].includes(room.type)) continue;
  const top = room.y + room.H - 0.3, p = W(L.x, L.y, L.z);
  lampsOut.push({ p, kind: 'pendant', cord: Math.max(0.2, top - L.y), k: L.k, lvl: L.lvl });
}
export const STORY = {
  ...S,
  deskW: { x: dw[0], y: dw[1], z: dw[2], floor: dElev + GRADE, axis: dk.axis === 'x' ? 'z' : 'x', chair: [cp[0], cp[2], Math.atan2(-fw[0], -fw[1])] },
  lamps: lampsOut,
  plants: (S.plants || []).map(([x, y, z, k]) => { const p = W(x, y, z); return [p[0], p[1], p[2], k]; }),
  walk: S.walk.map(key),
  back: S.back.map(key),
  spot: key(S.spot),
  lightsW: [
    ...lampsOut.filter((l) => S.lightLevels.includes(l.lvl)).slice(0, 5).map((l) => [l.p[0], l.p[1] - 0.15, l.p[2], 3.0 * l.k, 0]),
    [dw[0] - 0.05, dw[1] + 0.6, dw[2] + 0.05, 0.95, 2.5],
  ],
  centre: [F.x0 + VP.D / 2, (VP.top + GRADE + GRADE) / 2, F.z0 + VP.W / 2],
};

