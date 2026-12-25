// villa-parts.js: one villa, read from its house-config.json, as a plain list of boxes.
// No renderer here: the ATELIER and SEQUENCE pages each turn these boxes into their own materials.
//
// Plot frame: x runs east from the plot's north-west corner, z runs south, y is the level elevation in metres
// (the same datum as the drawings). A part is { b: [x0, y0, z0, x1, y1, z1], m, k, ph, lvl }:
//   m   a semantic material name, or { all, top, bot } for a slab with a floor finish and a ceiling
//   k   'struct' | 'frame' | 'glass' | 'stair' | 'furn' | 'land'
//   ph  1 footings, 2 lowest level, 3 its roof slab, 4 upper floors, 5 stairs, 6 roof, 7 glazing, 8 fit out
//   lvl index of the level in elevation order (-1 for the footings)

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

export const OPEN_TYPES = new Set(['corridor', 'void', 'court', 'garden', 'pool', 'terrace', 'balcony']);
export const OUTDOOR = new Set(['court', 'garden', 'pool', 'terrace', 'balcony', 'void']);
export const FINISH = { living: 'marble', reception: 'marble', dining: 'marble', corridor: 'marble', diwaniya: 'marble', master: 'wood', bedroom: 'wood', dressing: 'wood', office: 'wood', studio: 'screed', prayer: 'wood', bath: 'tile', kitchen: 'tile', laundry: 'tile', store: 'screed', mech: 'screed', court: 'pave', terrace: 'pave', balcony: 'pave', garden: 'grass', pool: 'poolTile' };

export function activeLevels(cfg, variant) {
  const v = variant || (cfg.variants && cfg.variants[0].id);
  return cfg.levels.filter((l) => !l.variant || l.variant === v).slice().sort((a, b) => a.elev - b.elev);
}
function roomWalls(r) { return r.walls ? r.walls : OPEN_TYPES.has(r.type) ? [] : ['n', 's', 'e', 'w']; }
function edgeOf(r, side) {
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
    const e = edgeOf(r, o.s), len = e.a1 - e.a0;
    let w = o.w || (key === 'win' ? Math.min(2.4, len * 0.5) : defW);
    w = Math.min(w, len - 0.3);
    const t = o.t == null ? 0.5 : o.t;
    const m = clamp(e.a0 + t * len, e.a0 + w / 2 + 0.15, e.a1 - w / 2 - 0.15);
    out.push({ axis: e.axis, c: e.c, a0: m - w / 2, a1: m + w / 2, y0: sill, y1: head, kind: key, room: r.id, side: o.s });
  }
  return out;
}
const inRect = (x, z, r) => x > r[0] && x < r[0] + r[2] && z > r[1] && z < r[1] + r[3];
function topRoomAt(L, x, z) { let hit = null; for (const r of L.rooms) if (inRect(x, z, r.r)) hit = r; return hit; }
function mergeCells(ax, az, keyAt) {
  const rects = [], nx = ax.length - 1, nz = az.length - 1;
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
function mergeSegs(segs) {
  const groups = new Map();
  for (const s of segs) { const key = s.axis + '|' + (Math.round(s.c * 20) / 20).toFixed(2); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(s); }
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

export function villaParts(cfg, variant) {
  const W = cfg.site.w, D = cfg.site.d;
  const levels = activeLevels(cfg, variant);
  const n = levels.length;
  const P = [], trees = [], rooms = [], openingsAll = [], lights = [];
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const box = (x0, y0, z0, x1, y1, z1, m, k, ph, lvl, extra) => {
    if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3 || z1 - z0 < 1e-3) return null;
    const p = { b: [x0, y0, z0, x1, y1, z1], m, k, ph, lvl }; if (extra) Object.assign(p, extra); P.push(p); return p;
  };
  const phOf = (i) => (i === 0 ? { slab: 2, walls: 2 } : i === n - 1 ? { slab: 6, walls: 6 } : i === 1 ? { slab: 3, walls: 4 } : { slab: 4, walls: 4 });
  const st = cfg.stair && cfg.stair.r;
  const inStair = (x, z) => st && inRect(x, z, st);

  // footings: a raft under the lowest level, a little wider than the rooms it carries
  {
    const B = levels[0];
    let x0 = W, z0 = D, x1 = 0, z1 = 0;
    for (const r of B.rooms) { if (r.type === 'pool') continue; x0 = Math.min(x0, r.r[0]); z0 = Math.min(z0, r.r[1]); x1 = Math.max(x1, r.r[0] + r.r[2]); z1 = Math.max(z1, r.r[1] + r.r[3]); }
    box(x0 - 0.3, B.elev - 1.0, z0 - 0.3, x1 + 0.3, B.elev - 0.3, z1 + 0.3, 'conc', 'struct', 1, -1);
  }

  levels.forEach((L, i) => {
    const U = levels[i + 1], y = L.elev, H = L.height, ph = phOf(i);
    const xs = new Set([0, W]), zs = new Set([0, D]);
    for (const r of L.rooms) { xs.add(r.r[0]); xs.add(r.r[0] + r.r[2]); zs.add(r.r[1]); zs.add(r.r[1] + r.r[3]); }
    if (st) { xs.add(st[0]); xs.add(st[0] + st[2]); zs.add(st[1]); zs.add(st[1] + st[3]); }
    const ax = [...xs].sort((a, b) => a - b), az = [...zs].sort((a, b) => a - b);
    const cx = (k) => (ax[k] + ax[k + 1]) / 2, cz = (k) => (az[k] + az[k + 1]) / 2;
    // floors, keyed by finish
    const floorKey = (a, b) => {
      const x = cx(a), z = cz(b);
      if (inStair(x, z)) return null;
      const r = topRoomAt(L, x, z); if (!r || r.type === 'void') return null;
      if (r.type === 'pool') return 'pool';
      if (r.green) return 'grass';
      return FINISH[r.type] || 'marble';
    };
    for (const c of mergeCells(ax, az, floorKey)) {
      if (c.k === 'pool') {
        const dep = 1.4;
        box(c.x0, y - dep - 0.25, c.z0, c.x1, y - dep, c.z1, { all: 'conc', top: 'poolTile' }, 'struct', ph.slab, i);
        box(c.x0, y - dep, c.z0, c.x1, y - 0.12, c.z1, 'water', 'glass', 8, i, { water: true });
        continue;
      }
      const outdoor = c.k === 'pave' || c.k === 'grass';
      box(c.x0, y - 0.3, c.z0, c.x1, y, c.z1, { all: 'conc', top: c.k, bot: 'ceiling' }, 'struct', ph.slab, i, { floor: true, outdoor });
    }
    // roof caps over enclosed rooms the level above leaves open
    const capKey = (a, b) => {
      const x = cx(a), z = cz(b);
      if (inStair(x, z) && U) return null;
      const r = topRoomAt(L, x, z);
      if (!(r && !OUTDOOR.has(r.type)) && !inStair(x, z)) return null;
      if (U && topRoomAt(U, x, z)) return null;
      return 'cap';
    };
    for (const c of mergeCells(ax, az, capKey)) box(c.x0 - 0.1, y + H - 0.3, c.z0 - 0.1, c.x1 + 0.1, y + H, c.z1 + 0.1, { all: 'conc', top: 'gravel', bot: 'ceiling' }, 'struct', i === n - 1 ? 6 : U ? 6 : 6, i, { cap: true });

    // walls with their openings
    const segs = [];
    for (const r of L.rooms) for (const s of roomWalls(r)) segs.push(edgeOf(r, s));
    const openings = [];
    for (const r of L.rooms) { openings.push(...openingsOf(r, 'doors', 0.9, 0, 2.25)); openings.push(...openingsOf(r, 'win', 2, 0.9, 2.5)); }
    if (st) {
      for (const side of ['n', 's', 'e', 'w']) segs.push(Object.assign(edgeOf({ r: st }, side), { core: true }));
      const e = edgeOf({ r: st }, cfg.stair.landingSide || 's'), m = (e.a0 + e.a1) / 2;
      openings.push({ axis: e.axis, c: e.c, a0: m - 0.75, a1: m + 0.75, y0: 0, y1: 2.3, kind: 'doors', room: 'stair', side: cfg.stair.landingSide || 's' });
    }
    for (const o of openings) openingsAll.push(Object.assign({ lvl: i, y }, o));
    const outside = (x, z) => { const r = topRoomAt(L, x, z); return !r || OUTDOOR.has(r.type); };
    const t = 0.1;
    for (const sg of mergeSegs(segs)) {
      const ops = openings.filter((o) => o.axis === sg.axis && Math.abs(o.c - sg.c) < 0.16 && o.a1 > sg.a0 && o.a0 < sg.a1).sort((a, b) => a.a0 - b.a0);
      const mid = (sg.a0 + sg.a1) / 2;
      const ext = sg.axis === 'x' ? outside(mid, sg.c - 0.25) || outside(mid, sg.c + 0.25) : outside(sg.c - 0.25, mid) || outside(sg.c + 0.25, mid);
      const mat = ext ? 'extWall' : 'intWall';
      const rect = (a0, a1, tt) => (sg.axis === 'x' ? [a0, a1, sg.c - tt, sg.c + tt] : [sg.c - tt, sg.c + tt, a0, a1]);
      const piece = (a0, a1, y0, y1) => { if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return; const [x0, x1, z0, z1] = rect(a0, a1, t); box(x0, y + y0, z0, x1, y + y1, z1, mat, 'struct', ph.walls, i, { wall: true, ext }); };
      let a = sg.a0 - t;
      for (const o of ops) {
        const o0 = Math.max(o.a0, sg.a0), o1 = Math.min(o.a1, sg.a1);
        if (o0 <= a) continue;
        piece(a, o0, 0, H);
        if (o.y0 > 0) piece(o0, o1, 0, o.y0);
        piece(o0, o1, o.y1, H);
        const fr = (a0, a1, y0, y1, tt, m) => { const [x0, x1, z0, z1] = rect(a0, a1, tt); box(x0, y + y0, z0, x1, y + y1, z1, m, 'frame', 7, i); };
        if (o.kind === 'win') {
          const [x0, x1, z0, z1] = rect(o0, o1, 0.012);
          box(x0, y + o.y0, z0, x1, y + o.y1, z1, 'glass', 'glass', 7, i);
          fr(o0, o1, o.y0 - 0.04, o.y0, 0.05, 'frame'); fr(o0, o1, o.y1, o.y1 + 0.04, 0.05, 'frame');
          fr(o0, o0 + 0.05, o.y0, o.y1, 0.05, 'frame'); fr(o1 - 0.05, o1, o.y0, o.y1, 0.05, 'frame');
          if (o1 - o0 > 2.6) { const m = (o0 + o1) / 2; fr(m - 0.025, m + 0.025, o.y0, o.y1, 0.05, 'frame'); }
        } else {
          fr(o0, o0 + 0.05, 0, o.y1, t + 0.01, 'doorFrame'); fr(o1 - 0.05, o1, 0, o.y1, t + 0.01, 'doorFrame'); fr(o0, o1, o.y1, o.y1 + 0.06, t + 0.01, 'doorFrame');
        }
        a = o1;
      }
      piece(a, sg.a1 + t, 0, H);
    }
    // rails and parapets
    for (const r of L.rooms) for (const s of (r.rail || [])) {
      const e = edgeOf(r, s), solid = !!r.solidRail;
      const [x0, x1, z0, z1] = e.axis === 'x' ? [e.a0, e.a1, e.c - 0.06, e.c + 0.06] : [e.c - 0.06, e.c + 0.06, e.a0, e.a1];
      if (solid) box(x0 - 0.04, y, z0 - 0.04, x1 + 0.04, y + 1.1, z1 + 0.04, 'extWall', 'struct', ph.walls, i, { parapet: true });
      else {
        const [g0, g1, h0, h1] = e.axis === 'x' ? [e.a0, e.a1, e.c - 0.012, e.c + 0.012] : [e.c - 0.012, e.c + 0.012, e.a0, e.a1];
        box(g0, y + 0.06, h0, g1, y + 1.04, h1, 'glass', 'glass', 7, i, { rail: true });
        box(x0, y, z0, x1, y + 0.06, z1, 'frame', 'frame', 7, i); box(x0, y + 1.04, z0, x1, y + 1.1, z1, 'frame', 'frame', 7, i);
      }
    }
    // rooms and their furniture
    for (const r of L.rooms) {
      rooms.push({ id: r.id, name: r.name, en: r.en, type: r.type, r: r.r, lvl: i, level: L.id, y, H });
      furnish(r, L, i);
    }
  });

  // stairs and lift
  if (st) {
    const s = cfg.stair, [x0, z0, w, d] = st, x1 = x0 + w, z1 = z0 + d;
    const lane = s.lane || 1, land = s.landing || 1, south = (s.landingSide || 's') === 's';
    const zAt = (u) => (south ? z1 - u : z0 + u);
    const zr = (u0, u1) => { const a = zAt(u0), b = zAt(u1); return [Math.min(a, b), Math.max(a, b)]; };
    const tread = { all: 'conc', top: 'stairTop' };
    levels.forEach((L, i) => {
      const y = L.elev, [la, lb] = zr(0, land);
      box(x0, y - 0.3, la, x1, y, lb, tread, 'stair', i === 0 ? 2 : 5, i);
      const U = levels[i + 1]; if (!U) return;
      const h = U.elev - y, hm = y + h / 2, [ma, mb] = zr(d - land, d);
      box(x0, hm - 0.3, ma, x1, hm, mb, tread, 'stair', 5, i);
      const steps = Math.max(8, Math.round(h / 2 / 0.16));
      const flight = (lx0, lx1, yA, uFrom, uTo) => {
        for (let k = 0; k < steps; k++) {
          const u0 = lerp(uFrom, uTo, k / steps), u1 = lerp(uFrom, uTo, (k + 1) / steps), top = yA + (k + 1) * (h / 2) / steps;
          const [a, b] = zr(Math.min(u0, u1), Math.max(u0, u1));
          box(lx0, top - 0.18, a, lx1, top, b, tread, 'stair', 5, i);
        }
        const [a, b] = zr(Math.min(uFrom, uTo), Math.max(uFrom, uTo));
        const wx = lx0 === x0 ? lx1 : lx0;
        box(wx - 0.012, yA + 0.1, a, wx + 0.012, yA + h / 2 + 1.0, b, 'glass', 'glass', 7, i, { rail: true });
      };
      flight(x0, x0 + lane, y, land, d - land);
      flight(x1 - lane, x1, hm, d - land, land);
    });
    if (s.lift && w - 2 * lane > 0.6) {
      const bot = levels[0].elev - 0.3, top = levels[n - 1].elev + levels[n - 1].height, [a, b] = zr(land + 0.15, d - land - 0.15);
      box(x0 + lane + 0.08, bot, a, x1 - lane - 0.08, top, b, 'liftCore', 'struct', 4, 0, { lift: true });
    }
  }
  // the plot's retaining walls: from the basement floor up to a low wall above the natural ground
  {
    const yb = levels[0].elev - 0.3, yt = 0.9, t = 0.2;
    for (const [a, c, e, f] of [[0, 0, W, t], [0, D - t, W, D], [0, t, t, D - t], [W - t, t, W, D - t]]) box(a, yb, c, e, yt, f, 'extWall', 'struct', 2, 0, { perimeter: true });
  }
  // extras (the water tank on the roof)
  for (const e of (cfg.extras || [])) {
    const i = levels.findIndex((l) => l.id === e.level); if (i < 0) continue;
    const [x, z, w, d] = e.r, y = levels[i].elev + (e.y || 0);
    box(x, y, z, x + w, y + e.h, z + d, e.mat === 'tank' ? 'tank' : 'conc', 'struct', 6, i);
  }

  function furnish(r, L, lvl) {
    if (r.noFurn) return;
    const [x, z, w, d] = r.r, y = L.elev, cx = x + w / 2, cz = z + d / 2;
    const doorSides = (r.doors || []).map((o) => (typeof o === 'string' ? o : o.s));
    const opp = { n: 's', s: 'n', e: 'w', w: 'e' };
    const head = doorSides.length ? opp[doorSides[0]] : d >= w ? 'n' : 'w';
    const pad = 0.15;
    const b = (m, x0, y0, z0, x1, y1, z1, extra) => box(x0, y + y0, z0, x1, y + y1, z1, m, 'furn', 8, lvl, Object.assign({ room: r.id }, extra));
    const place = (side, along, depth, len, y0, y1, m, off = 0, extra) => {
      if (side === 'n') return b(m, along - len / 2, y0, z + pad + off, along + len / 2, y1, z + pad + off + depth, extra);
      if (side === 's') return b(m, along - len / 2, y0, z + d - pad - off - depth, along + len / 2, y1, z + d - pad - off, extra);
      if (side === 'w') return b(m, x + pad + off, y0, along - len / 2, x + pad + off + depth, y1, along + len / 2, extra);
      return b(m, x + w - pad - off - depth, y0, along - len / 2, x + w - pad - off, y1, along + len / 2, extra);
    };
    const alongC = (side) => (side === 'n' || side === 's' ? cx : cz);
    const sideLen = (side) => (side === 'n' || side === 's' ? w : d);
    const tree = (tx, tz, s) => trees.push({ x: tx, y, z: tz, s, lvl });
    const lamp = (lx, ly, lz, k = 1) => lights.push({ x: lx, y: y + ly, z: lz, k, lvl, room: r.id });
    const dining = (dcx, dcz, dw, dd) => {
      const along = dw >= dd, len = clamp((along ? dw : dd) - 2.2, 1.2, 4.2), wid = 1.0;
      const [hx, hz] = along ? [len / 2, wid / 2] : [wid / 2, len / 2];
      b('wood', dcx - hx, 0.72, dcz - hz, dcx + hx, 0.77, dcz + hz, { tableTop: true });
      b('darkwood', dcx - hx + 0.15, 0, dcz - hz + 0.15, dcx - hx + 0.22, 0.72, dcz + hz - 0.15);
      b('darkwood', dcx + hx - 0.22, 0, dcz - hz + 0.15, dcx + hx - 0.15, 0.72, dcz + hz - 0.15);
      const k = Math.max(2, Math.floor(len / 0.65));
      for (let q = 0; q < k; q++) {
        const tt = -len / 2 + (q + 0.5) * len / k;
        for (const sg of [-1, 1]) {
          const px = along ? dcx + tt : dcx + sg * (wid / 2 + 0.35), pz = along ? dcz + sg * (wid / 2 + 0.35) : dcz + tt;
          b('fabric', px - 0.21, 0.4, pz - 0.21, px + 0.21, 0.46, pz + 0.21, { chair: true });
          for (const [lx, lz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) b('darkwood', px + lx - 0.02, 0, pz + lz - 0.02, px + lx + 0.02, 0.4, pz + lz + 0.02, { chair: true });
          const bx = along ? 0 : sg * 0.19, bz = along ? sg * 0.19 : 0;
          if (along) b('darkwood', px - 0.21, 0.46, pz + bz - 0.025, px + 0.21, 0.92, pz + bz + 0.025, { chair: true });
          else b('darkwood', px + bx - 0.025, 0.46, pz - 0.21, px + bx + 0.025, 0.92, pz + 0.21, { chair: true });
        }
      }
      lamp(dcx, 2.2, dcz, 1.2);
    };
    switch (r.type) {
      case 'master': case 'bedroom': {
        const bw = r.type === 'master' ? 2.0 : w * d < 12 ? 1.2 : 1.6, bl = 2.1;
        if (Math.min(w, d) < 2.4) break;
        place(head, alongC(head), 0.08, bw + 0.5, 0, 1.2, 'darkwood');
        place(head, alongC(head), bl, bw, 0, 0.42, 'darkwood', 0.08);
        place(head, alongC(head), bl - 0.1, bw - 0.06, 0.42, 0.62, 'bed', 0.12, { bed: true });
        place(head, alongC(head), 0.4, bw - 0.25, 0.62, 0.78, 'cushion', 0.16);
        place(head, alongC(head), 0.55, bw + 0.02, 0.6, 0.66, 'throw', bl - 0.55);
        place(head, alongC(head) - bw / 2 - 0.35, 0.45, 0.5, 0, 0.5, 'darkwood');
        place(head, alongC(head) + bw / 2 + 0.35, 0.45, 0.5, 0, 0.5, 'darkwood');
        place(head, alongC(head), bl + 1.4, bw + 1.2, 0, 0.012, 'carpet', -0.2);
        const n = { n: [0, 1], s: [0, -1], w: [1, 0], e: [-1, 0] }[head];
        const hx = head === 'w' ? x + pad + 0.3 : head === 'e' ? x + w - pad - 0.3 : alongC(head) - bw / 2 - 0.35;
        const hz = head === 'n' ? z + pad + 0.3 : head === 's' ? z + d - pad - 0.3 : alongC(head) - bw / 2 - 0.35;
        lamp(hx + n[0] * 0, 0.8, hz + n[1] * 0, 0.5);
        if (r.type === 'master' && sideLen(head) > 4) { const os = opp[head]; if (!doorSides.includes(os)) place(os, alongC(os), 0.45, Math.min(2.2, sideLen(os) - 1.5), 0, 0.6, 'cabinet'); }
        break;
      }
      case 'living': case 'reception': case 'diwaniya': {
        if (r.dining) { dining(cx, cz, w, d); break; }
        const majlis = r.type === 'diwaniya';
        const sides = ['n', 's', 'e', 'w'].filter((s) => !doorSides.includes(s));
        const use = majlis ? sides : sides.slice(0, 2);
        for (const s of use) {
          const len = sideLen(s) - (majlis ? 1.0 : 2.0); if (len < 1) continue;
          place(s, alongC(s), 0.85, len, 0, 0.4, majlis ? 'majlis' : 'fabric', 0, { sofa: true });
          place(s, alongC(s), 0.22, len, 0.4, 0.84, majlis ? 'majlis' : 'fabric', 0, { sofa: true });
          place(s, alongC(s), 0.62, len - 0.1, 0.4, 0.52, 'cushion', 0.22, { sofa: true });
        }
        const cwid = Math.min(w - 2.4, 3.5), cdep = Math.min(d - 2.4, 2.6);
        if (cwid > 0.5 && cdep > 0.5) b('carpet', cx - cwid / 2, 0.003, cz - cdep / 2, cx + cwid / 2, 0.015, cz + cdep / 2, { rug: true });
        b('darkwood', cx - 0.6, 0.34, cz - 0.4, cx + 0.6, 0.4, cz + 0.4, { coffee: true });
        b('darkwood', cx - 0.5, 0, cz - 0.3, cx + 0.5, 0.34, cz + 0.3);
        b('stone', cx - 0.12, 0.4, cz - 0.12, cx + 0.12, 0.5, cz + 0.12);
        const tv = majlis ? null : sides.find((s) => !use.includes(s) && sideLen(s) > 3 && roomWalls(r).includes(s));
        if (tv) { place(tv, alongC(tv), 0.05, 1.9, 0.6, 1.2, 'dark', 0.02); place(tv, alongC(tv), 0.42, 2.4, 0, 0.45, 'wood'); }
        lamp(cx, 2.4, cz, 1.3);
        break;
      }
      case 'dining': dining(cx, cz, w, d); break;
      case 'kitchen': {
        const s = head, len = sideLen(s) - 0.4;
        place(s, alongC(s), 0.62, len, 0, 0.9, 'cabinet');
        place(s, alongC(s), 0.64, len, 0.9, 0.94, 'counter');
        place(s, alongC(s), 0.35, len, 1.5, 2.2, 'cabinet');
        const s2 = s === 'n' || s === 's' ? 'w' : 'n';
        if (!doorSides.includes(s2) && sideLen(s2) > 2.5) { place(s2, alongC(s2), 0.62, sideLen(s2) - 1.8, 0, 0.9, 'cabinet'); place(s2, alongC(s2), 0.64, sideLen(s2) - 1.8, 0.9, 0.94, 'counter'); }
        if (r.island && w > 3.2 && d > 3.2) { b('wood', cx - 1.1, 0, cz - 0.45, cx + 1.1, 0.9, cz + 0.45); b('stone', cx - 1.15, 0.9, cz - 0.5, cx + 1.15, 0.95, cz + 0.5); lamp(cx, 2.2, cz, 0.9); }
        if (r.dining) dining(cx + w * 0.22, cz + d * 0.15, w * 0.5, d * 0.5);
        break;
      }
      case 'bath': {
        const s = head, len = Math.min(sideLen(s) - 0.4, 1.8);
        place(s, alongC(s) - sideLen(s) / 2 + len / 2 + 0.2, 0.5, len, 0, 0.85, 'wood');
        place(s, alongC(s) - sideLen(s) / 2 + len / 2 + 0.2, 0.52, len, 0.85, 0.9, 'stone');
        place(s, alongC(s) - sideLen(s) / 2 + len / 2 + 0.2, 0.02, len * 0.8, 1.1, 2.0, 'mirror');
        if (sideLen(s) > 1.6) { place(s, alongC(s) + sideLen(s) / 2 - 0.5, 0.65, 0.4, 0, 0.42, 'white'); place(s, alongC(s) + sideLen(s) / 2 - 0.5, 0.18, 0.4, 0.42, 0.8, 'white'); }
        break;
      }
      case 'dressing': {
        for (const s of ['n', 's', 'e', 'w'].filter((s) => !doorSides.includes(s)).slice(0, 3)) place(s, alongC(s), 0.6, sideLen(s) - 0.6, 0, 2.4, 'cabinet');
        b('cushion', cx - 0.5, 0, cz - 0.5, cx + 0.5, 0.45, cz + 0.5);
        break;
      }
      case 'store': case 'mech': { const s = head; place(s, alongC(s), 0.5, sideLen(s) - 0.4, 0, 2.0, r.type === 'mech' ? 'metal' : 'cabinet'); break; }
      case 'laundry': { const s = head; place(s, alongC(s) - 0.35, 0.6, 0.62, 0, 0.88, 'white'); place(s, alongC(s) + 0.35, 0.6, 0.62, 0, 0.88, 'white'); break; }
      case 'studio': case 'office': {
        // a drawing table, a chair and a pinboard: where the 1:100 model can stand
        const along = w >= d;
        const dw = 1.9, dd = 0.95;
        const dx = along ? cx : x + 1.4, dz = along ? z + 1.4 : cz;
        const [hx, hz] = along ? [dw / 2, dd / 2] : [dd / 2, dw / 2];
        b('wood', dx - hx, 0.72, dz - hz, dx + hx, 0.77, dz + hz, { studyDesk: true });
        b('darkwood', dx - hx + 0.05, 0, dz - hz + 0.05, dx - hx + 0.1, 0.72, dz + hz - 0.05);
        b('darkwood', dx + hx - 0.1, 0, dz - hz + 0.05, dx + hx - 0.05, 0.72, dz + hz - 0.05);
        place(along ? 'n' : 'w', along ? cx : cz, 0.36, Math.min((along ? w : d) - 1.2, 3.2), 0, 2.2, 'wood', 0, { shelf: true });
        lamp(dx, 1.3, dz, 0.8);
        break;
      }
      case 'prayer': b('carpet', x + 0.4, 0.003, z + 0.4, x + w - 0.4, 0.018, z + d - 0.4, { rug: true }); break;
      case 'garden': {
        const k = r.trees || Math.max(1, Math.round(w * d / 14));
        for (let q = 0; q < k; q++) { const tt = (q + 0.5) / k; tree(w >= d ? x + tt * w : cx, w >= d ? cz : z + tt * d, Math.min(1, Math.min(w, d) / 2.6) * 0.9 + 0.2); }
        break;
      }
      case 'court': if (w > 1.4 && d > 1.4 && !/درج|جلسة/.test(r.name)) tree(cx, cz, Math.min(1.1, Math.min(w, d) / 2.4)); if (/جلسة/.test(r.name)) dining(cx, cz, w, d); break;
      case 'terrace': case 'balcony': {
        if (r.green) { for (let q = 0; q < 5; q++) tree(x + 0.6 + rnd() * (w - 1.2), z + 0.6 + rnd() * (d - 1.2), 0.7); break; }
        if (r.bbq) { b('counter', x + 1, 0, z + d - 1.2, x + 3.4, 0.9, z + d - 0.5); dining(x + w * 0.55, cz, 4, 3); }
        if (r.lounge) { b('fabric', cx - 2, 0, cz - 0.4, cx + 2, 0.42, cz + 0.4); b('fabric', cx - 2, 0, cz + 1.6, cx + 2, 0.42, cz + 2.4); b('darkwood', cx - 0.6, 0, cz + 0.7, cx + 0.6, 0.35, cz + 1.3); }
        break;
      }
      default: break;
    }
  }

  const top = Math.max(...P.map((p) => p.b[4]));
  const bot = Math.min(...P.map((p) => p.b[1]));
  return { W, D, levels, parts: P, trees, rooms, openings: openingsAll, lights, top, bot, meta: cfg.meta, cfg };
}

// Turn the plot frame into a page's world frame: a quarter turn about y, so that the south face looks along +X
// and the street (west) face along +Z, then a shift. (x, z) -> (ox + z, oz + W - x); y -> y + oy.
export function frameOf(v, { cx, cz, oy }) {
  const ox = cx - v.D / 2, oz = cz - v.W / 2;
  const X = (x, z) => ox + z, Z = (x, z) => oz + v.W - x, Y = (y) => y + oy;
  const pt = (x, y, z) => [X(x, z), Y(y), Z(x, z)];
  const bx = (b) => [ox + b[2], b[1] + oy, oz + v.W - b[3], ox + b[5], b[4] + oy, oz + v.W - b[0]];
  return { ox, oz, oy, X, Y, Z, pt, bx, x0: ox, x1: ox + v.D, z0: oz, z1: oz + v.W };
}
