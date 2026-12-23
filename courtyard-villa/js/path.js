// Camera poses, timeline and chapters. Pure math: shared by the renderer and the clearance test.
// Pose convention: offset = d * [sin(yaw)cos(pitch), sin(pitch), cos(yaw)cos(pitch)],
// camera = target + offset, looking at target. Angles in degrees.
import { levelById, SECTION, CUT_FULL, PLOT, ROW } from './data.js';
import { X, Z } from './geom.js';

const RAD = Math.PI / 180;
const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export const smoothstep = (a, b, x) => smooth((x - a) / (b - a));

const B = levelById.B1.y, G = levelById.GF.y, F1 = levelById['1F'].y, F2 = levelById['2F'].y, RF = levelById.RF.y;
const cutOf = (y) => y + SECTION;

export function buildPath({ aspect = 16 / 9, portrait = false, topInset = 0.22 } = {}) {
  const planYaw = portrait ? 90 : 0;
  const poses = [];

  // frame height that keeps `w` (along u) by `d` (along v) metres inside the viewport
  const fit = (w, d, fill = 0.8) => {
    const across = portrait ? d : w, down = portrait ? w : d;
    return Math.max(down / fill, across / (aspect * 0.86));
  };

  const add = (p) => {
    const pose = { hold: 0, travel: 100, cut: CUT_FULL, ...p };
    if (pose.dist != null && pose.frame == null) pose.frame = 2 * pose.dist * Math.tan((pose.fov * RAD) / 2);
    poses.push(pose);
    return pose;
  };
  // top-down sheet view of a level
  const plan = (y, o = {}) => add({
    target: [X(o.c ? o.c[0] : PLOT.w / 2), y, Z(o.c ? o.c[1] : PLOT.d / 2)],
    yaw: planYaw, pitch: 89.4, fov: o.fov || 3,
    frame: fit(o.w || PLOT.w + 5.2, o.d || PLOT.d + 5.2, o.fill || 0.8),
    cut: cutOf(y), sheet: true, ...o.p,
  });
  const orbit = (c, yaw, pitch, fov, dist, o = {}) => add({ target: [X(c[0]), c[2], Z(c[1])], yaw, pitch, fov, dist, ...o });
  // eye/look pose inside a level: heights are above that level's finished floor
  const eye = (base, e, l, fov, o = {}) => {
    const ex = X(e[0]), ey = base + e[2], ez = Z(e[1]);
    const lx = X(l[0]), ly = base + l[2], lz = Z(l[1]);
    const dx = ex - lx, dy = ey - ly, dz = ez - lz;
    const dist = Math.hypot(dx, dy, dz);
    return add({ target: [lx, ly, lz], yaw: Math.atan2(dx, dz) / RAD, pitch: Math.asin(dy / dist) / RAD, fov, dist, walk: true, ...o });
  };
  const again = (o) => add({ ...poses[poses.length - 1], hold: 0, chapter: undefined, sheet: false, ...o });

  // ---------------------------------------------------------------- ground floor
  const startFill = 1 - topInset - 0.06;
  plan(G, { fill: startFill * 0.92, p: { hold: 80, travel: 0, chapter: 'sheet', inset: 1 } });
  orbit([12.5, 8.4, 0.5], -30, 50, 36, 47, { travel: 150 });
  // the street: six plots drawn almost flat, a day of sun across them, then the villa's own plot
  {
    const fov = 5, v0 = -ROW.slot * ROW.pitch, v1 = (ROW.slots - ROW.slot) * ROW.pitch, mid = (v0 + v1) / 2;
    const flat = (v, y, frame, o) => orbit([0, v, y], -90, 9, fov, frame / (2 * Math.tan((fov * RAD) / 2)), o);
    if (portrait) {
      // a phone shows two and a half plots and walks along the row with the sun
      const frame = 2.5 * ROW.pitch / (aspect * 0.96), y = 8.5 - frame * 0.1;
      flat(v0 + 1.2 * ROW.pitch, y, frame, { travel: 150, hold: 100, chapter: 'row' });
      flat(v1 - 1.2 * ROW.pitch, y, frame, { travel: 190, hold: 100, chapter: 'sun' });
      const near = 21 / (aspect * 0.96);
      flat(PLOT.d / 2, 8.5 - near * 0.1, near, { travel: 130, hold: 100, chapter: 'plot' });
    } else {
      const frame = Math.max((v1 - v0 + 8) / (aspect * 0.96), 44), y = 8.5 - frame * 0.17;
      flat(mid, y, frame, { travel: 150, hold: 100, chapter: 'row' });
      flat(mid + 1, y + frame * 0.02, frame * 0.94, { travel: 170, hold: 100, chapter: 'sun' });
      const near = Math.max(23 / 0.72, 21 / (aspect * 0.9));
      flat(PLOT.d / 2 - Math.min(5.5, near * aspect * 0.12), 8.5 - near * 0.04, near, { travel: 130, hold: 100, chapter: 'plot' });
    }
  }
  orbit([1.5, 7.75, 2.4], -90, 12, 44, 12.5, { travel: 150 });
  eye(G, [-2.6, 7.75, 1.6], [4.4, 7.75, 1.8], 50, { travel: 80, hold: 100, chapter: 'threshold' });
  eye(G, [2.2, 7.75, 1.55], [6.6, 7.75, 1.5], 56, { travel: 70 });
  eye(G, [5.6, 7.75, 1.55], [9.6, 7.9, 1.45], 60, { travel: 55, hold: 100, chapter: 'hall' });
  eye(G, [14.2, 7.9, 1.55], [17.9, 10.6, 1.2], 58, { travel: 120, hold: 110, chapter: 'reception' });
  eye(G, [16.0, 10.9, 1.55], [16.3, 13.6, 1.3], 58, { travel: 65 });
  eye(G, [16.0, 12.35, 1.55], [17.6, 14.6, 1.5], 58, { travel: 40 });
  eye(G, [14.3, 13.0, 1.6], [18.4, 14.5, 1.75], 58, { travel: 50, hold: 100, chapter: 'garden' });
  eye(G, [16.0, 12.3, 1.55], [16.0, 9.0, 1.4], 58, { travel: 60 });
  eye(G, [16.0, 8.2, 1.55], [16.6, 5.0, 1.3], 56, { travel: 60 });
  eye(G, [16.35, 6.05, 1.55], [18.1, 3.9, 1.1], 56, { travel: 45, hold: 100, chapter: 'kitchen' });
  again({ cut: cutOf(G), travel: 45 });
  plan(G, { c: [3.85, 4.1], w: 10.5, d: 7.5, fov: 4, p: { travel: 120, hold: 30 } });
  orbit([3.8, 4.1, 0.5], 50, 50, 44, 11, { travel: 90, cut: cutOf(G) });
  eye(G, [6.3, 4.95, 1.5], [2.6, 3.9, 1.1], 58, { travel: 90, cut: cutOf(G) });
  again({ cut: CUT_FULL, travel: 45, hold: 100, chapter: 'dewaniya' });

  // ---------------------------------------------------------------- basement
  again({ cut: cutOf(G), travel: 40 });
  plan(G, { p: { travel: 110 } });
  plan(B, { p: { travel: 90, hold: 80, chapter: 'plan-b1' } });
  orbit([18, 11, B + 0.5], -40, 48, 44, 12, { travel: 90, cut: cutOf(B) });
  eye(B, [15.3, 7.75, 1.55], [18.9, 11.6, 1.0], 60, { travel: 80, cut: cutOf(B) });
  again({ cut: CUT_FULL, travel: 45, hold: 100, chapter: 'b-reception' });
  eye(B, [11.0, 7.6, 1.55], [7.5, 7.3, 1.4], 58, { travel: 80 });
  eye(B, [8.4, 7.3, 1.55], [6.0, 5.0, 1.2], 58, { travel: 50 });
  eye(B, [8.3, 5.75, 1.55], [4.6, 4.7, 1.0], 58, { travel: 45, hold: 100, chapter: 'b-dining' });
  eye(B, [8.2, 7.2, 1.55], [7.6, 10.5, 1.2], 58, { travel: 60 });
  eye(B, [7.15, 8.3, 1.55], [8.8, 12.0, 1.2], 60, { travel: 45 });
  eye(B, [7.25, 9.9, 1.55], [10.2, 12.9, 1.75], 62, { travel: 45, hold: 110, chapter: 'b-living' });
  eye(B, [7.1, 11.7, 1.55], [3.0, 11.0, 1.4], 58, { travel: 50 });
  eye(B, [5.3, 11.9, 1.5], [2.2, 9.0, 1.9], 58, { travel: 50, hold: 110, chapter: 'b-court' });

  // ---------------------------------------------------------------- first floor
  again({ cut: cutOf(B), travel: 40 });
  plan(B, { p: { travel: 110 } });
  plan(F1, { p: { travel: 110, hold: 80, chapter: 'plan-1f' } });
  orbit([6.2, 4.1, F1 + 0.5], -50, 50, 44, 11, { travel: 90, cut: cutOf(F1) });
  eye(F1, [3.7, 5.7, 1.5], [7.7, 3.9, 1.0], 58, { travel: 80, cut: cutOf(F1) });
  again({ cut: CUT_FULL, travel: 45, hold: 100, chapter: 'f-master' });
  eye(F1, [5.2, 5.6, 1.55], [5.3, 8.5, 1.4], 58, { travel: 50 });
  eye(F1, [5.3, 7.6, 1.55], [5.5, 10.5, 1.4], 58, { travel: 50 });
  eye(F1, [5.45, 9.6, 1.55], [7.5, 11.5, 1.3], 58, { travel: 50 });
  eye(F1, [5.5, 11.25, 1.55], [8.5, 11.5, 1.2], 58, { travel: 40 });
  eye(F1, [7.05, 11.3, 1.55], [9.8, 11.7, 1.1], 60, { travel: 40, hold: 90, chapter: 'f-dressing' });
  eye(F1, [5.55, 11.4, 1.55], [3.0, 10.5, 1.2], 58, { travel: 60 });
  eye(F1, [4.05, 11.6, 1.55], [3.0, 9.4, 0.9], 58, { travel: 45, hold: 100, chapter: 'f-bath' });

  // ---------------------------------------------------------------- second floor
  again({ cut: cutOf(F1), travel: 40 });
  plan(F1, { p: { travel: 110 } });
  plan(F2, { p: { travel: 100, hold: 80, chapter: 'plan-2f' } });
  orbit([4.5, 5.5, F2 + 0.5], 45, 50, 44, 12, { travel: 90, cut: cutOf(F2) });
  eye(F2, [8.0, 9.0, 1.55], [4.0, 5.0, 1.3], 60, { travel: 80, cut: cutOf(F2) });
  again({ cut: CUT_FULL, travel: 45, hold: 100, chapter: 's-studio' });
  eye(F2, [8.7, 7.3, 1.55], [11.5, 7.3, 1.4], 58, { travel: 50 });
  eye(F2, [12.6, 7.3, 1.55], [16.0, 7.2, 1.4], 58, { travel: 60 });
  eye(F2, [15.9, 7.15, 1.55], [19.6, 4.3, 1.1], 58, { travel: 50, hold: 100, chapter: 's-office' });
  eye(F2, [18.0, 7.0, 1.55], [17.0, 10.5, 1.3], 58, { travel: 50 });
  eye(F2, [18.05, 8.9, 1.55], [13.5, 11.9, 1.2], 58, { travel: 45, hold: 110, chapter: 's-terrace' });

  // ---------------------------------------------------------------- roof and finale
  eye(F2, [18.05, 8.9, 9.8], [15.5, 10.3, 0.4], 50, { travel: 70 });
  plan(RF, { p: { travel: 110, hold: 80, chapter: 'plan-rf' } });
  orbit([12.5, 8.2, 4.5], -34, 30, 36, 52, { travel: 120, hold: 90, chapter: 'overview' });
  // street and service-street elevations: afternoon, dusk, and back to daylight on the far side
  const elev = (u, yaw, o) => {
    const fov = portrait ? 60 : 46;
    const frame = Math.max(17.8 / 0.86, 19.5 / (aspect * 0.94));
    const dist = frame / (2 * Math.tan((fov * RAD) / 2));
    // on wide screens the house sits right of the text card
    const side = portrait ? 0 : Math.min(5.5, frame * aspect * 0.12) * (yaw < 0 ? -1 : 1);
    return orbit([u, 8 + side, 6.3], yaw, -Math.asin(Math.min(0.5, 5.0 / dist)) / RAD, fov, dist, o);
  };
  const front = elev(0.5, -90, { travel: 150, hold: 100, chapter: 'front-day' });
  again({ frame: front.frame * 0.93, travel: 120, hold: 100, chapter: 'front-night' });
  orbit([12.5, 8, 6.5], 0, 15, front.fov, front.dist * 1.25, { travel: 150 });
  const rear = elev(24.5, 90, { travel: 150, hold: 100, chapter: 'rear-night' });
  again({ frame: rear.frame * 0.93, travel: 120, hold: 100, chapter: 'rear-day' });
  plan(G, { fill: startFill * 0.92, p: { travel: 160, hold: 130, chapter: 'asbuilt', inset: 1 } });

  // continuous, unwrapped yaw
  for (let i = 1; i < poses.length; i++) {
    while (poses[i].yaw - poses[i - 1].yaw > 180) poses[i].yaw -= 360;
    while (poses[i].yaw - poses[i - 1].yaw < -180) poses[i].yaw += 360;
  }

  // ---------------------------------------------------------------- timeline
  let T = 0;
  const runs = [];
  let run = null;
  poses.forEach((p, i) => {
    if (i > 0) {
      if (!run) { run = { t0: T, from: i - 1, segs: [] }; runs.push(run); }
      run.segs.push({ i, d: p.travel });
      T += p.travel;
    }
    p.t0 = T; // arrival
    if (p.hold > 0 || i === poses.length - 1) {
      if (run) { run.t1 = T; run = null; }
      T += p.hold;
    }
    p.t1 = T;
  });
  const total = T;

  // Two parametrisations of every pose: by target (sheet and orbit moves, where the framing
  // height is interpolated) and by eye (walking moves, where the eye must stay in clear space).
  const offsetOf = (yaw, pitch, dist) => {
    const cy = Math.cos(pitch * RAD);
    return [Math.sin(yaw * RAD) * cy * dist, Math.sin(pitch * RAD) * dist, Math.cos(yaw * RAD) * cy * dist];
  };
  const distOf = (fov, frame) => frame / (2 * Math.tan((fov * RAD) / 2));
  const vecT = (p) => [p.target[0], p.target[1], p.target[2], p.yaw, p.pitch, Math.log(p.fov), Math.log(p.frame)];
  const vecE = (p) => {
    const o = offsetOf(p.yaw, p.pitch, distOf(p.fov, p.frame));
    return [p.target[0] + o[0], p.target[1] + o[1], p.target[2] + o[2], p.yaw, p.pitch, Math.log(p.fov), Math.log(p.frame)];
  };
  const tangents = (P, D) => {
    const n = P.length, M = P.map(() => new Array(7).fill(0));
    for (let k = 0; k < n; k++) for (let c = 0; c < 7; c++) {
      if (k === 0) M[k][c] = (P[1][c] - P[0][c]) / D[0];
      else if (k === n - 1) M[k][c] = (P[k][c] - P[k - 1][c]) / D[k - 1];
      else {
        // bounded (monotone) cubic: no overshoot past either neighbour
        const s0 = (P[k][c] - P[k - 1][c]) / D[k - 1], s1 = (P[k + 1][c] - P[k][c]) / D[k];
        if (s0 * s1 <= 0) M[k][c] = 0;
        else { const m = (s0 + s1) / 2, lim = 3 * Math.min(Math.abs(s0), Math.abs(s1)); M[k][c] = Math.sign(m) * Math.min(Math.abs(m), lim); }
      }
    }
    return M;
  };
  for (const r of runs) {
    r.idx = [r.from, ...r.segs.map((s) => s.i)];
    r.D = r.segs.map((s) => s.d);
    r.PT = r.idx.map((i) => vecT(poses[i])); r.MT = tangents(r.PT, r.D);
    r.PE = r.idx.map((i) => vecE(poses[i])); r.ME = tangents(r.PE, r.D);
    r.dur = r.t1 - r.t0;
  }

  function finish(v, cut, byEye) {
    const fov = Math.exp(v[5]), frame = Math.exp(v[6]);
    const dist = distOf(fov, frame);
    const off = offsetOf(v[3], v[4], dist);
    const a = [v[0], v[1], v[2]];
    const target = byEye ? [a[0] - off[0], a[1] - off[1], a[2] - off[2]] : a;
    const pos = byEye ? a : [a[0] + off[0], a[1] + off[1], a[2] + off[2]];
    return { target, yaw: v[3], pitch: v[4], fov, frame, dist, cut, pos };
  }

  function sample(t) {
    t = Math.max(0, Math.min(total, t));
    for (const r of runs) {
      if (t >= r.t0 && t <= r.t1 && r.dur > 0) {
        const e = smooth((t - r.t0) / r.dur) * r.dur;
        let acc = 0, k = 0;
        while (k < r.D.length - 1 && e > acc + r.D[k]) { acc += r.D[k]; k++; }
        const d = r.D[k], w = Math.max(0, Math.min(1, (e - acc) / d));
        const w2 = w * w, w3 = w2 * w;
        const h00 = 2 * w3 - 3 * w2 + 1, h10 = w3 - 2 * w2 + w, h01 = -2 * w3 + 3 * w2, h11 = w3 - w2;
        const A = poses[r.idx[k]], Bp = poses[r.idx[k + 1]];
        const byEye = !!(A.walk && Bp.walk);
        const P = byEye ? r.PE : r.PT, M = byEye ? r.ME : r.MT;
        const v = new Array(7);
        for (let c = 0; c < 7; c++) v[c] = h00 * P[k][c] + h10 * d * M[k][c] + h01 * P[k + 1][c] + h11 * d * M[k + 1][c];
        return finish(v, A.cut + (Bp.cut - A.cut) * smooth(w), byEye);
      }
    }
    // inside a hold
    let p = poses[0];
    for (const q of poses) if (q.t0 <= t + 1e-9) p = q;
    return finish(vecT(p), p.cut, false);
  }

  const stops = poses.filter((p) => p.chapter).map((p) => ({ id: p.chapter, t0: p.t0, t1: p.t1, hold: p.hold, sheet: !!p.sheet, inset: p.inset || 0 }));
  return { poses, runs, total, sample, stops, planYaw };
}

// ------------------------------------------------------------------ chapters
// Text shown in the hold. `rooms` drive the facts, `reveal` drives the material reveal:
// each entry is [roomId or box, ...] and `origin` is [u, v, height above that level's floor].
export const CHAPTERS = [
  {
    id: 'sheet', level: 'GF', kicker: 'A-101 · Ground floor plan', title: 'The drawing',
    text: 'A 25 × 16 m plot between two neighbours, a street on one short side and a service street on the other. The section plane sits 1.20 m above the finished floor. Scroll and the sheet stands up.',
    facts: [['Plot', '25.00 × 16.00 m'], ['Levels', 'B1 · 00 · 01 · 02 · RF'], ['Datum', 'FFL +0.45 = world 0.00']],
  },
  {
    id: 'row', level: 'GF', view: true, sheet: 'A-200', kicker: 'A-200 · Street elevation', title: 'Six houses on the street',
    text: 'The villa takes one 16-metre plot in a row of six. It is drawn from its plans. The five neighbours are plain blocks added for context: they are illustrative and not real buildings.',
    facts: [['Villa plot', '16.00 m wide'], ['Neighbours', 'Fictional massing, not surveyed'], ['Lens', '5°, drawn almost flat']],
  },
  {
    id: 'sun', level: 'GF', view: true, sheet: 'A-200', kicker: 'Street elevation · Morning to late afternoon', title: 'A day of sun',
    text: 'The sun comes up behind the row, crosses over the roofs and swings round to the street. In the morning the street front stands in its own shade. By late afternoon the light falls straight onto it.',
    facts: [['Shown', '07:00 to 17:00'], ['Sun path', 'Illustrative: the site orientation is not surveyed']],
  },
  {
    id: 'plot', level: 'GF', view: true, sheet: 'A-200', kicker: 'Street elevation · The plot', title: 'The fourth house',
    text: 'Sixteen metres of street front: a cream box over a charcoal planter band, and a travertine portal that marks the way in. Scroll on to walk up to the door.',
    facts: [['Street front', '16.00 m'], ['Plot depth', '25.00 m'], ['Levels', 'Basement, three floors, roof rooms']],
    finishes: ['stucco', 'travertine', 'render'],
  },
  {
    id: 'threshold', level: 'GF', kicker: 'Ground · Street side', title: 'Threshold', rooms: ['g-porch'],
    reveal: { rooms: ['g-porch'], origin: [4.4, 7.7, 1.4], pad: [0.4, 0.6], drop: 0.5 },
    text: 'A recessed porch steps up twice from the street inside a travertine-faced portal. The dark slatted metal leaf turns on an off-centre pivot.',
    finishes: ['travertine', 'steel', 'concrete'],
  },
  {
    id: 'hall', level: 'GF', kicker: 'Ground · 8.70 × 2.00 m', title: 'Entrance hall', rooms: ['g-hall'],
    reveal: { rooms: ['g-hall', 'g-stair'], origin: [8.5, 7.7, 0.2] },
    text: 'The hall runs straight from the door to the reception room. On the right a glass balustrade looks down into the living area one storey below.',
    finishes: ['travertine', 'concrete', 'oak'],
  },
  {
    id: 'reception', level: 'GF', kicker: 'Ground · 7.60 × 5.10 m', title: 'Reception and dining', rooms: ['g-reception'],
    reveal: { rooms: ['g-reception', 'g-powder', 'g-wash2', 'g-wc2', 'g-svc'], origin: [17.6, 9.8, 0.6] },
    text: 'Seating and a table for seven share one room. Sliding glass on the long side opens it to the garden court.',
    finishes: ['travertine', 'oak', 'fabric'],
  },
  {
    id: 'garden', level: 'GF', kicker: 'Ground · 7.40 × 3.80 m', title: 'Garden court', rooms: ['g-garden'],
    reveal: { rooms: ['g-garden'], origin: [17.2, 14.2, 0.3] },
    text: 'A planted court one step below the reception floor. The first floor covers most of it and leaves a slot of sky along the boundary wall.',
    finishes: ['grass', 'foliage', 'plaster'],
  },
  {
    id: 'kitchen', level: 'GF', kicker: 'Ground · 5.80 × 4.80 m', title: 'Clean kitchen', rooms: ['g-kitchen', 'g-dirty'],
    reveal: { rooms: ['g-kitchen', 'g-dirty'], origin: [17.9, 4.0, 0.9] },
    text: 'A show kitchen with a stone island faces the dining table through sliding glass. The working kitchen sits behind it with its own door to the side passage.',
    finishes: ['travertine', 'oak', 'steel'],
  },
  {
    id: 'dewaniya', level: 'GF', kicker: 'Ground · 7.30 × 4.80 m', title: 'Dewaniya', rooms: ['g-dewaniya', 'g-wash', 'g-wc'],
    reveal: { rooms: ['g-dewaniya', 'g-wash', 'g-wc'], origin: [3.6, 4.1, 0.4] },
    text: 'The guest sitting room has its own door from the side passage, a wash area and a WC, so visitors never cross the family hall.',
    finishes: ['oak', 'fabric', 'plaster'],
  },
  {
    id: 'plan-b1', level: 'B1', kicker: 'A-100 · Basement plan', title: 'One level down',
    text: 'The section plane drops 4.10 m and the ground floor lifts away. The basement fills the whole plot: a long reception room, the family living area and a sunken courtyard.',
    facts: [['Finished floor', '−3.65'], ['Storey height', '4.10 m'], ['Cut', '1.20 m above floor']],
  },
  {
    id: 'b-reception', level: 'B1', kicker: 'Basement · 9.60 × 8.80 m', title: 'Reception', rooms: ['b-reception'],
    reveal: { rooms: ['b-reception', 'b-svc'], origin: [18, 11.2, 0.5] },
    text: 'The largest room in the house, laid out for gatherings with seating round the walls and four low tables in the middle.',
    finishes: ['travertine', 'fabric', 'oak'],
  },
  {
    id: 'b-dining', level: 'B1', kicker: 'Basement · 9.30 × 4.00 m', title: 'Open kitchen and dining', rooms: ['b-dining'],
    reveal: { rooms: ['b-dining', 'b-wash', 'b-wc', 'b-store1'], origin: [4.7, 4.9, 0.8] },
    text: 'A long table for thirteen beside an open kitchen counter. The glazed wall looks over the water feature in the courtyard.',
    finishes: ['travertine', 'oak', 'steel'],
  },
  {
    id: 'b-living', level: 'B1', kicker: 'Basement · 6.70 × 6.60 m', title: 'Living area', rooms: ['b-living'],
    reveal: { rooms: ['b-living', 'b-stair'], origin: [9.9, 12.3, 0.4], stretch: 0.62 },
    text: 'The family room is two storeys high. The entrance hall overlooks it from the ground floor and a glass wall separates it from the courtyard.',
    finishes: ['travertine', 'oak', 'fabric', 'concrete'],
  },
  {
    id: 'b-court', level: 'B1', kicker: 'Basement · FFL −3.80', title: 'Sunken courtyard', rooms: ['b-court'],
    reveal: { rooms: ['b-court'], origin: [3.2, 10.2, 0.2], stretch: 0.62 },
    text: 'Paving, a planted bed with two trees and a still pool, 15 cm below the living floor. A stair along the street wall climbs back to the pavement.',
    finishes: ['pebble', 'grass', 'water', 'concrete'],
  },
  {
    id: 'plan-1f', level: '1F', kicker: 'A-102 · First floor plan', title: 'The bedroom floor',
    text: 'Raise the section plane to 1.20 m above the first floor: four bedroom suites round a corridor, with a balcony at each end of the house.',
    facts: [['Finished floor', '+5.15'], ['Storey height', '4.20 m'], ['Suites', '4']],
  },
  {
    id: 'f-master', level: '1F', kicker: 'First · 6.70 × 4.80 m', title: 'Master bedroom', rooms: ['f-master1', 'f-balcony1'],
    reveal: { rooms: ['f-master1', 'f-balcony1'], origin: [6.4, 4.1, 0.4] },
    text: 'The principal suite faces the street through full-height glass and a planted balcony.',
    finishes: ['oak', 'linen', 'larch'],
  },
  {
    id: 'f-dressing', level: '1F', kicker: 'First · 5.40 × 5.40 m', title: 'Dressing room', rooms: ['f-dress1'],
    reveal: { rooms: ['f-dress1', 'f-pass', 'f-lobby', 'f-store'], origin: [9.0, 11.6, 0.5] },
    text: 'A square room lined with oak wardrobes on three sides and a stone-topped island in the middle.',
    finishes: ['oak', 'travertine'],
  },
  {
    id: 'f-bath', level: '1F', kicker: 'First · 3.00 × 3.70 m', title: 'Bath', rooms: ['f-wash', 'f-shower', 'f-wc'],
    reveal: { rooms: ['f-wash', 'f-shower', 'f-wc'], origin: [3.2, 10.6, 0.3] },
    text: 'A freestanding tub under the window, a double vanity, and a separate shower and WC behind it.',
    finishes: ['terrazzo', 'ceramic', 'travertine'],
  },
  {
    id: 'plan-2f', level: '2F', kicker: 'A-103 · Second floor plan', title: 'Work and terrace',
    text: 'The second floor is half building, half open roof: a photography studio and an office share a terrace that runs the length of the house.',
    facts: [['Finished floor', '+9.35'], ['Storey height', '4.20 m'], ['Terrace', '21.10 m long']],
  },
  {
    id: 's-studio', level: '2F', kicker: 'Second · 7.80 × 8.40 m', title: 'Photography studio', rooms: ['s-studio'],
    reveal: { rooms: ['s-studio', 's-bath1', 's-pantry1', 's-store'], origin: [4.2, 5.2, 0.4] },
    text: 'A tall, plain room with two street windows, a paper sweep and space to move lights. A pantry and bath sit in the corner.',
    finishes: ['concrete', 'plaster', 'linen'],
  },
  {
    id: 's-office', level: '2F', kicker: 'Second · 5.60 × 6.20 m', title: 'Office', rooms: ['s-office'],
    reveal: { rooms: ['s-office', 's-bath2', 's-pantry2', 's-stair'], origin: [19.8, 4.6, 0.6] },
    text: 'The office opens onto the terrace through four sliding panels.',
    finishes: ['oak', 'fabric', 'plaster'],
  },
  {
    id: 's-terrace', level: '2F', kicker: 'Second · 21.10 × 4.00 m', title: 'Roof terrace', rooms: ['s-terrace'],
    reveal: { rooms: ['s-terrace'], origin: [16, 11, 0.2] },
    text: 'Outdoor seating by the office, a barbecue table at the far end and planters along the parapet.',
    finishes: ['larch', 'concrete', 'foliage'],
  },
  {
    id: 'plan-rf', level: 'RF', kicker: 'A-104 · Roof plan', title: 'Roof',
    text: 'Above the stair: a staff room, laundry and plant room, with the water tank on the upper roof.',
    facts: [['Finished floor', '+13.55'], ['Rooms', 'Staff room · Laundry · Plant'], ['Upper roof', 'Water tank']],
  },
  {
    id: 'overview', level: 'GF', view: true, kicker: 'All levels', title: 'The house, built',
    text: 'Every surface now carries its material. Five levels, two courts and one stair core on a 400 m² plot.',
    facts: [['Plot', '400 m²'], ['Floor area as drawn', '789.71 m²'], ['Height above street', 'about 16.8 m']],
  },
  {
    id: 'front-day', level: 'GF', view: true, sheet: 'A-201', kicker: 'Street elevation · Afternoon', title: 'Street front',
    text: 'Three stacked volumes face the street: a cream rendered box with two windows, a charcoal planter band along the balcony, and a travertine-faced portal around the entrance.',
    facts: [['Width', '16.00 m'], ['To roof parapet', 'about 14.5 m above the street (est.)'], ['Light', 'Late afternoon']],
    finishes: ['stucco', 'travertine', 'render', 'steel'],
  },
  {
    id: 'front-night', level: 'GF', view: true, sheet: 'A-201', kicker: 'Street elevation · After dark', title: 'Street front at night',
    text: 'Low washers graze the travertine and the boundary wall, downlights sit under the overhang, and the rooms glow through black-framed glass.',
    facts: [['Lighting', 'Warm wall washers and soffit downlights'], ['Status', 'Illustrative layout (est.)']],
    finishes: ['stucco', 'travertine', 'render'],
  },
  {
    id: 'rear-night', level: 'GF', view: true, sheet: 'A-202', kicker: 'Service-street elevation · After dark', title: 'Rear at night',
    text: 'The service side repeats the palette: a cream balcony box, travertine on the upper volume and a charcoal frame that ties the roof to the first floor.',
    facts: [['Lighting', 'Washers along the wall, downlights under the balcony'], ['Status', 'Illustrative layout (est.)']],
    finishes: ['stucco', 'travertine', 'render'],
  },
  {
    id: 'rear-day', level: 'GF', view: true, sheet: 'A-202', kicker: 'Service-street elevation · Daylight', title: 'Rear elevation',
    text: 'An oak door under the balcony is the everyday way in. Ornamental grasses line the foot of the wall on both sides of the steps.',
    facts: [['Width', '16.00 m'], ['Door', 'Oak, 1.10 m wide (est.)']],
    finishes: ['stucco', 'travertine', 'render', 'oak'],
  },
  {
    id: 'asbuilt', level: 'GF', kicker: 'A-101 · Ground floor, as built', title: 'Back to the sheet',
    text: 'The same plan and the same cut as the opening sheet, with its materials in place.',
    facts: [['Section', '1.20 m above FFL +0.45'], ['Sheet', 'A-101 rev. B']],
  },
];
export const chapterById = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

// Timeline positions that depend on the path (door swing, global reveal).
export function schedule(path) {
  const stop = Object.fromEntries(path.stops.map((s) => [s.id, s]));
  const th = stop.threshold, rf = stop['plan-rf'], ov = stop.overview;
  const rw = stop.row, sn = stop.sun, pl = stop.plot, hl = stop.hall;
  const fd = stop['front-day'], fn = stop['front-night'], rn = stop['rear-night'], rd = stop['rear-day'];
  return {
    door: [th.t0 + th.hold * 0.25, th.t0 + th.hold * 0.95],
    global: [rf.t0 + 8, ov.t0 + ov.hold * 0.35],
    night: [fd.t1 + 8, fn.t0 - 12, rn.t1 + 8, rd.t0 - 12], // dusk falls, then lifts
    street: [ov.t1, fd.t0 - 40, rd.t1 + 10, rd.t1 + 105], // paving fades in for the elevations only
    // street row: the houses draw one after another, the sun runs from morning to late afternoon,
    // the material wash travels along the street with it, then the villa's plot is picked out
    row: {
      draw: [rw.t0 - 120, rw.t0 + 15],
      on: [rw.t0 - 125, hl.t0 + 25],
      day: [rw.t1 - 25, sn.t1 - 20],
      wash: [rw.t1 - 5, sn.t0 + 35],
      mark: [pl.t0 - 45, pl.t0 + 5, pl.t1 + 15, pl.t1 + 70],
      dial: [rw.t1 - 40, rw.t1 - 10, pl.t0 - 5, pl.t0 + 30],
      wide: [rw.t0 - 125, th.t0 - 70],
    },
    stop,
  };
}
