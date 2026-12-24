// Pure geometry builder: turns the plan data into boxes, caps, lines and floors.
// No DOM and no three.js here, so the same model drives the renderer and the clearance test.
import { LEVELS, levelById, WALLS, SLABS, ROOMS, FURNITURE, OPENINGS, STAIR_LEVELS } from './villa-data.js';

export const X = (u) => u - 12.5;
export const Z = (v) => v - 8;

const EPS = 1e-6;

function mergeIntervals(iv) {
  const s = iv.map((i) => [Math.min(i[0], i[1]), Math.max(i[0], i[1])]).sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [a, b] of s) {
    if (out.length && a <= out[out.length - 1][1] + EPS) out[out.length - 1][1] = Math.max(out[out.length - 1][1], b);
    else out.push([a, b]);
  }
  return out;
}

// Rectangles `pos` minus rectangles `neg`, returned as merged cells plus the outline of the union.
export function rectCells(pos, neg) {
  const us = new Set(), vs = new Set();
  for (const r of [...pos, ...neg]) { us.add(r[0]); us.add(r[2]); vs.add(r[1]); vs.add(r[3]); }
  const U = [...us].sort((a, b) => a - b), V = [...vs].sort((a, b) => a - b);
  const inside = (list, u, v) => list.some((r) => u > r[0] && u < r[2] && v > r[1] && v < r[3]);
  const grid = [];
  for (let j = 0; j < V.length - 1; j++) {
    grid.push([]);
    for (let i = 0; i < U.length - 1; i++) {
      const cu = (U[i] + U[i + 1]) / 2, cv = (V[j] + V[j + 1]) / 2;
      grid[j].push(inside(pos, cu, cv) && !inside(neg, cu, cv));
    }
  }
  const cells = [];
  for (let j = 0; j < V.length - 1; j++) {
    let start = -1;
    for (let i = 0; i <= U.length - 1; i++) {
      const on = i < U.length - 1 && grid[j][i];
      if (on && start < 0) start = i;
      if (!on && start >= 0) { cells.push([U[start], V[j], U[i], V[j + 1]]); start = -1; }
    }
  }
  // vertical merge of identical spans
  cells.sort((a, b) => a[0] - b[0] || a[2] - b[2] || a[1] - b[1]);
  const merged = [];
  for (const c of cells) {
    const m = merged[merged.length - 1];
    if (m && m[0] === c[0] && m[2] === c[2] && Math.abs(m[3] - c[1]) < EPS) m[3] = c[3];
    else merged.push(c.slice());
  }
  const outline = [];
  const at = (j, i) => j >= 0 && j < V.length - 1 && i >= 0 && i < U.length - 1 && grid[j][i];
  for (let j = 0; j < V.length - 1; j++) for (let i = 0; i < U.length - 1; i++) {
    if (!grid[j][i]) continue;
    if (!at(j - 1, i)) outline.push([U[i], V[j], U[i + 1], V[j]]);
    if (!at(j + 1, i)) outline.push([U[i], V[j + 1], U[i + 1], V[j + 1]]);
    if (!at(j, i - 1)) outline.push([U[i], V[j], U[i], V[j + 1]]);
    if (!at(j, i + 1)) outline.push([U[i + 1], V[j], U[i + 1], V[j + 1]]);
  }
  return { cells: merged, outline };
}

export function buildModel() {
  const boxes = []; // {u0,v0,u1,v1,y0,y1,mat,cls,lvl,e,solid,cap}
  const cyls = [];
  const sphs = [];
  const lines = []; // {a:[x,y,z], b:[x,y,z], w}
  const floors = []; // {u0,v0,u1,v1,y,mat,room,lvl}
  const arcs = [];
  let pivot = null;

  const box = (o) => { boxes.push({ e: 1, solid: true, cap: 0, ...o }); };

  // ------------------------------------------------------------------ walls
  for (const L of LEVELS) {
    const runs = new Map();
    for (const d of WALLS[L.id] || []) {
      const [axis, c, a, b, ops = [], o = {}] = d;
      const t = o.t ?? 0.2;
      const y0 = L.y + (o.y0 ?? 0);
      const y1 = o.h != null ? y0 + o.h : L.top;
      const key = [axis, c.toFixed(3), t, y0.toFixed(3), y1.toFixed(3), o.m || ''].join('|');
      let r = runs.get(key);
      if (!r) runs.set(key, (r = { axis, c, t, y0, y1, m: o.m || 'plaster', iv: [], ops: [] }));
      r.iv.push([a, b]);
      r.ops.push(...ops);
    }
    for (const r of runs.values()) {
      const place = (a, b, y0, y1, extra) => {
        const base = r.axis === 'H'
          ? { u0: a, u1: b, v0: r.c, v1: r.c + r.t }
          : { u0: r.c, u1: r.c + r.t, v0: a, v1: b };
        box({ ...base, y0, y1, mat: r.m, cls: 'wall', lvl: L.id, cap: 1, ...extra });
      };
      const thin = (a, b, y0, y1, mat, cls, extra) => {
        const mid = r.c + r.t / 2, h = 0.015;
        const base = r.axis === 'H' ? { u0: a, u1: b, v0: mid - h, v1: mid + h } : { u0: mid - h, u1: mid + h, v0: a, v1: b };
        box({ ...base, y0, y1, mat, cls, lvl: L.id, ...extra });
      };
      const H = r.y1 - r.y0;
      for (const [A, B] of mergeIntervals(r.iv)) {
        const ops = r.ops
          .filter((o) => o[0] < B - EPS && o[1] > A + EPS)
          .map((o) => [Math.max(A, o[0]), Math.min(B, o[1]), o[2], o[3] || {}])
          .sort((p, q) => p[0] - q[0]);
        let cur = A;
        for (const [a, b, type, extra] of ops) {
          if (a > cur + EPS) place(cur, a, r.y0, r.y1);
          cur = Math.max(cur, b);
          const spec = { ...OPENINGS[type], ...extra };
          const head = spec.head != null && spec.head < H - 0.05 ? spec.head : null;
          const sill = spec.sill || 0;
          if (head != null) place(a, b, r.y0 + head, r.y1, { e: 2 });
          if (sill > 0) place(a, b, r.y0, r.y0 + sill, { e: 2 });
          const top = r.y0 + (head != null ? head : H);
          if (spec.glass) {
            const spans = spec.gap ? [[a, Math.max(a, spec.gap[0])], [Math.min(b, spec.gap[1]), b]] : [[a, b]];
            for (const [ga, gb] of spans) {
              if (gb - ga < 0.05) continue;
              const n = Math.max(1, Math.ceil((gb - ga) / 1.7));
              for (let i = 0; i < n; i++) thin(ga + ((gb - ga) * i) / n, ga + ((gb - ga) * (i + 1)) / n, r.y0 + sill, top, 'glass', 'glass');
              // thin dark frame: jambs and mullions, head and sill rails
              const fw = 0.05, mid = r.c + r.t / 2, fd = 0.045;
              const bar = (p, q, y0, y1) => {
                const base = r.axis === 'H' ? { u0: p, u1: q, v0: mid - fd, v1: mid + fd } : { u0: mid - fd, u1: mid + fd, v0: p, v1: q };
                box({ ...base, y0, y1, mat: 'steel', cls: 'frame', lvl: L.id, e: 0 });
              };
              for (let i = 0; i <= n; i++) { const x = ga + ((gb - ga) * i) / n; bar(Math.max(ga, x - fw / 2), Math.min(gb, x + fw / 2), r.y0 + sill, top); }
              bar(ga, gb, top - fw, top); bar(ga, gb, r.y0 + sill, r.y0 + sill + fw);
            }
            if (spec.gap) {
              // the open leaf, slid behind its neighbour
              const off = 0.05, g0 = spec.gap[0], g1 = spec.gap[1];
              const shift = g0 - a < b - g1 ? g1 - g0 : -(g1 - g0);
              const la = g0 + shift, lb = g1 + shift;
              if (la >= a - EPS && lb <= b + EPS) {
                const mid = r.c + r.t / 2 + off, h = 0.012;
                const base = r.axis === 'H' ? { u0: la, u1: lb, v0: mid - h, v1: mid + h } : { u0: mid - h, u1: mid + h, v0: la, v1: lb };
                box({ ...base, y0: r.y0, y1: top, mat: 'glass', cls: 'glass', lvl: L.id });
              }
            }
          }
          if (spec.leaf) {
            // leaf standing open at 90 degrees, hinged on the `a` jamb
            const side = spec.side || 1, len = b - a, th = 0.045;
            const from = side > 0 ? r.c + r.t : r.c;
            const lo = Math.min(from, from + side * len), hi = Math.max(from, from + side * len);
            const base = r.axis === 'H' ? { u0: a, u1: a + th, v0: lo, v1: hi } : { u0: lo, u1: hi, v0: a, v1: a + th };
            box({ ...base, y0: r.y0, y1: top - 0.02, mat: 'oak', cls: 'leaf', lvl: L.id });
            const pts = [];
            for (let k = 0; k <= 12; k++) {
              const ang = (Math.PI / 2) * (k / 12);
              const along = a + Math.sin(ang) * len, out = from + side * Math.cos(ang) * len;
              pts.push(r.axis === 'H' ? [along, out] : [out, along]);
            }
            arcs.push({ lvl: L.id, y: r.y0 + 0.012, pts });
          }
          if (spec.pivot) {
            pivot = { axis: r.axis, c: r.c + r.t / 2, a, b, y0: r.y0, y1: top, lvl: L.id };
          }
        }
        if (cur < B - EPS) place(cur, B, r.y0, r.y1);
      }
    }
  }

  // ------------------------------------------------------------------ slabs
  for (const s of SLABS) {
    const { cells, outline } = rectCells(s.pos, s.neg);
    for (const c of cells) box({ u0: c[0], v0: c[1], u1: c[2], v1: c[3], y0: s.top - s.t, y1: s.top, mat: s.m || 'plaster', cls: 'slab', lvl: s.id, e: 0, cap: 1 });
    for (const o of outline) {
      for (const y of [s.top, s.top - s.t]) lines.push({ a: [X(o[0]), y, Z(o[1])], b: [X(o[2]), y, Z(o[3])], w: 0.85 });
    }
  }

  // ------------------------------------------------------------------ room floors
  for (const r of ROOMS) {
    if (r.noFloor) continue;
    const L = levelById[r.level];
    for (const q of r.rects) {
      if (q[2] - q[0] < 0.01 || q[3] - q[1] < 0.01) continue;
      floors.push({ u0: q[0], v0: q[1], u1: q[2], v1: q[3], y: L.y + (r.yOff || 0) + (r.noBox ? 0.012 : 0.006), mat: r.floor, room: r.id, lvl: r.level });
    }
  }
  // the sunken courtyard floor sits 15 cm below the basement finish level: add its kerb faces
  // (a thin plinth keeps the neighbouring floor edge closed)

  // ------------------------------------------------------------------ furniture
  for (const f of FURNITURE) {
    const L = levelById[f[1]];
    if (f[0] === 'b') {
      const [, , u0, v0, u1, v1, y0, y1, mat, o] = f;
      box({ u0, v0, u1, v1, y0: L.y + y0, y1: L.y + y1, mat, cls: 'furn', lvl: L.id, e: o.e ?? 1, cap: y1 - y0 > 1.25 || y1 > 1.25 ? 2 : 0 });
    } else if (f[0] === 'c') {
      const [, , u, v, rad, y0, y1, mat] = f;
      cyls.push({ u, v, r: rad, y0: L.y + y0, y1: L.y + y1, mat, lvl: L.id });
    } else if (f[0] === 's') {
      const [, , u, v, y, rad, mat] = f;
      sphs.push({ u, v, y: L.y + y, r: rad, mat, lvl: L.id });
    }
  }

  // ------------------------------------------------------------------ stairs
  for (const id of STAIR_LEVELS) {
    const L = levelById[id];
    const rise = (L.top - L.y) / 27;
    const tread = (u0, v0, u1, v1, n, thick = 0.16) => box({ u0, v0, u1, v1, y0: L.y + n * rise - thick, y1: L.y + n * rise, mat: 'travertine', cls: 'stair', lvl: L.id });
    for (let i = 0; i < 8; i++) tread(11.2 + 0.3 * i, 5.3, 11.5 + 0.3 * i, 6.5, i + 1);
    tread(13.6, 5.3, 14.8, 6.5, 9, 0.2);
    for (let i = 0; i < 8; i++) tread(13.6, 5.0 - 0.3 * i, 14.8, 5.3 - 0.3 * i, 10 + i);
    tread(13.6, 1.7, 14.8, 2.9, 18, 0.2);
    for (let i = 0; i < 8; i++) tread(13.3 - 0.3 * i, 1.7, 13.6 - 0.3 * i, 2.9, 19 + i);
  }
  {
    // external stair from the street edge down to the sunken courtyard
    const G = levelById.GF, drop = 4.25 / 27;
    for (let i = 0; i < 16; i++) box({ u0: 0.2, v0: 8.9 + 0.3 * i, u1: 1.4, v1: 9.2 + 0.3 * i, y0: G.y - (i + 1) * drop - 0.16, y1: G.y - (i + 1) * drop, mat: 'concrete', cls: 'stair', lvl: 'GF' });
    box({ u0: 0.2, v0: 13.7, u1: 1.4, v1: 15.5, y0: G.y - 17 * drop - 0.2, y1: G.y - 17 * drop, mat: 'concrete', cls: 'stair', lvl: 'GF' });
    for (let i = 0; i < 7; i++) box({ u0: 1.4 + 0.3 * i, v0: 13.7, u1: 1.7 + 0.3 * i, v1: 15.5, y0: -4.25, y1: G.y - (18 + i) * drop, mat: 'concrete', cls: 'stair', lvl: 'GF' });
    // service stair on the service-street side
    const sd = 4.1 / 24;
    for (let i = 0; i < 23; i++) box({ u0: 23.0, v0: 14.3 - 0.3 * i, u1: 24.8, v1: 14.6 - 0.3 * i, y0: G.y - (i + 1) * sd - 0.16, y1: G.y - (i + 1) * sd, mat: 'concrete', cls: 'stair', lvl: 'GF' });
  }

  // glass balustrades round the double-height living area
  const G = levelById.GF;
  box({ u0: 6.5, v0: 8.86, u1: 13.2, v1: 8.9, y0: G.y, y1: G.y + 1.05, mat: 'glass', cls: 'glass', lvl: 'GF' });
  box({ u0: 13.2, v0: 8.9, u1: 13.24, v1: 11.8, y0: G.y, y1: G.y + 1.05, mat: 'glass', cls: 'glass', lvl: 'GF' });

  return { boxes, cyls, sphs, lines, floors, arcs, pivot };
}

// Solids used by the camera clearance test: [minX, minY, minZ, maxX, maxY, maxZ]
export function collisionSolids(model) {
  const out = [];
  for (const b of model.boxes) if (b.solid) out.push([X(b.u0), b.y0, Z(b.v0), X(b.u1), b.y1, Z(b.v1), b.cls]);
  for (const c of model.cyls) out.push([X(c.u) - c.r, c.y0, Z(c.v) - c.r, X(c.u) + c.r, c.y1, Z(c.v) + c.r, 'furn']);
  for (const s of model.sphs) { const k = s.r * 0.8; out.push([X(s.u) - k, s.y - k, Z(s.v) - k, X(s.u) + k, s.y + k, Z(s.v) + k, 'furn']); }
  return out;
}
