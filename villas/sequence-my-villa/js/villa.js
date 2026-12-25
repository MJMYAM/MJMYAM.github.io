// The villa this film builds: its plans (house-config.json, through villa-config.js) turned into the boxes,
// the excavation, the site and the camera's walk that world.js, stage.js and main.js read.
// World frame: x runs toward the south front (the sun side), z toward the west, y is the drawings' elevation (natural ground at 0).
import VILLA from './villa-config.js';
import { villaParts, frameOf } from './villa-parts.js';

const S = VILLA.story;
export const VP = villaParts(VILLA.cfg, S.variant || undefined);
export const F = frameOf(VP, { cx: 13, cz: -2, oy: 0 });
export const META = VP.meta;
export const LV = VP.levels;
const lv = (id) => LV.find((l) => l.id === id) || LV[0];

// the plot in the world
export const X0 = F.x0, X1 = F.x1, Z0 = F.z0, Z1 = F.z1;
export const CX = (X0 + X1) / 2, CZ = (Z0 + Z1) / 2;
export const BASE = LV[0].elev;                         // the lowest floor
export const GL = LV[1] ? LV[1].elev : 0;                // the ground floor
export const TOP = VP.top;
export const FOOT = BASE - 1.0;                           // underside of the raft
// the excavation: the plot and a working margin, battered at 1 : 1.15 up to natural ground
export const PIT = { x0: X0 - 0.6, x1: X1 + 0.6, z0: Z0 - 0.6, z1: Z1 + 0.6, y: FOOT, k: 1.15 };
export const BATTER = -FOOT * PIT.k;
export const FENCE = [X0 - 15, X1 + 9.5, Z0 - 9.5, Z1 + 7.5];
export const BLOCK = [X0 - 13, Z0 - 8, X1 + 11, Z1 + 6];
export const HEAP = [-6.5, Z1 + 3.0, 3.6, 2.1];

// plot frame -> world
export const W = (x, y, z) => F.pt(x, y, z);
const key = (k) => [...W(k[0], k[1], k[2]), ...W(k[3], k[4], k[5])];

// the camera: the dive ends at the pit's south edge; the walk is the one into the lowest living room
export const EDGE = [[X1 + 0.6 + BATTER + 1.2, 1.62, CZ + 3.0], [CX - 0.5, FOOT + 1.4, CZ - 0.8]];
export const WALK = (S.seqWalk || S.walk.slice(0, 6)).map(key);
export const END_KEYS = (S.seqEnd || []).map(key);

// the week of each piece of structure: by level, rising floor by floor
const ys = [GL, ...LV.slice(2).map((l) => l.elev), TOP];
const ws = [11.0, 13.5, 16.0, 18.5, 21.0];
while (ws.length < ys.length) ws.splice(ws.length - 1, 0, ws[ws.length - 2] + 1.2);
export function structWeek(y) {
  if (y <= ys[0]) return ws[0];
  for (let i = 1; i < ys.length; i++) if (y <= ys[i]) return ws[i - 1] + (ws[i] - ws[i - 1]) * (y - ys[i - 1]) / Math.max(1e-3, ys[i] - ys[i - 1]);
  return ws[ys.length - 1];
}

// pendant and room lights for the rooms the walk passes through
const walkLevel = S.desk ? S.desk.level : LV[0].id;
export const LIGHTS = VP.lights
  .filter((l) => LV[l.lvl] && LV[l.lvl].id === walkLevel && ['living', 'dining', 'reception', 'diwaniya', 'kitchen', 'corridor'].includes((VP.rooms.find((r) => r.id === l.room) || {}).type))
  .slice(0, 8).map((l) => ({ p: W(l.x, l.y, l.z), k: 0.7 }));

// the notes inside drawing 01
const fmt = (v) => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(2);
export const NOTES = [
  { p: [X0 - BATTER - 2.5, 0, Z0 + 3], t: '±0.00 NATURAL GROUND', dx: -22, dy: -28 },
  { p: [CX - 1, FOOT, CZ + 1], t: fmt(FOOT) + ' FORMATION', dx: 24, dy: -32 },
  { p: [X1 + 0.6, FOOT + 0.7, CZ - 4], t: 'RAFT FOOTING 0.7M', dx: 26, dy: 38, acc: true },
  { p: [X1 + BATTER * 0.5, FOOT / 2, Z1 + 2], t: 'BATTER 1 : 1.15', dx: -24, dy: 30 },
  { p: [X0 + 1, BASE, Z1 - 1], t: fmt(BASE) + ' ' + (LV[0].en || 'BASEMENT').toUpperCase(), dx: -26, dy: 32 },
  { p: [X1 + 4, 0, Z0 - 2], t: `PLOT ${VP.W} × ${VP.D} M`, dx: 20, dy: -26 },
];
export const TEXT = S.seqText || {};
export const LEVEL_TEXT = LV.map((l) => `${fmt(l.elev)} ${l.en || l.id}`);
