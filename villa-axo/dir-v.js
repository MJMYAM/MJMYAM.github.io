// Direction V, "Courtyard Villa": the exploded axo of a five-level courtyard house, in ink.
// The levels land one on another in building order, then the long lens widens and the walk begins.
// Written for this variant on top of core.js; the house itself comes from villa-data.js.
import {
  THREE, Part, bx, cyl, ball, V, clamp, ease, win,
  scene, camera, lineMat, toneMat, segs, liveLine, eyeKey, canvasTex, ctx, ACCENT, INK, patchFill,
} from './core.js';
import { LEVELS, SLABS, ROOMS } from './villa-data.js';
import { buildModel, rectCells, X, Z } from './villa-geom.js';
import { WALK, LEVEL_Y } from './villa-walk.js';

const ORDER = LEVELS.map(l => l.id);                         // B1, GF, 1F, 2F, RF
const SLAB_LEVEL = { b1: 'B1', gf: 'GF', '1f': '1F', '2f': '2F', rf: 'RF', ur: 'RF' };
const slabLevel = id => SLAB_LEVEL[id] || SLAB_LEVEL[id.split('-')[0]];
const SHEET_Y = -4.53;                                       // the plan lies just under the basement slab

// tone, shading mode and texture scale per finish (finishes are sample assumptions, as in the data)
const TONE = {
  plaster: ['#fbfaf6', 0, 1.0], stucco: ['#f6f2e8', 0, 1.0], render: ['#ece7dc', 0, 1.0],
  concrete: ['#dfdbd2', 2, 1.0], travertine: ['#f1e9d9', 2, 0.6], terrazzo: ['#f3f0e9', 2, 1.4],
  oak: ['#f2e2c6', 1, 1.6], larch: ['#ecd8b6', 1, 1.4], steel: ['#8a857b', 3, 2.0],
  fabric: ['#f4efe6', 4, 1.0], linen: ['#f8f5ee', 4, 1.4], ceramic: ['#fbfaf6', 0, 1.0],
  bark: ['#dccbb0', 1, 2.0], foliage: ['#e3ebd3', 0, 1.0], pebble: ['#e9e4d9', 2, 2.0],
  grass: ['#e2ecd0', 4, 0.8], water: ['#cfe3e8', 0, 1.0], gravel: ['#e8e4da', 2, 2.2],
};

export async function build(labels) {
  const model = buildModel();

  // ---- palette: one fill per finish, in four line weights (main, mid, thin, none)
  const fills = {};
  const fill = (m) => {
    if (fills[m]) return fills[m];
    if (m === 'glass') return (fills[m] = toneMat('#dce8eb', { opacity: 0.16, mode: 5 }));
    const t = TONE[m] || TONE.plaster;
    return (fills[m] = toneMat(t[0], { mode: t[1], scale: t[2] }));
  };
  const PAL = {};
  const K = (m, v = 'L') => {
    const key = m + '|' + v;
    if (!PAL[key]) {
      PAL[key] = { mat: fill(m) };
      if (v === 'M') PAL[key].w = 'mid';
      if (v === 'T') PAL[key].w = 'thin';
      if (v === 'N') PAL[key].edges = false;
      if (m === 'foliage') { PAL[key].edges = false; PAL[key].hull = 1; }
    }
    return key;
  };
  const dashMat = lineMat({ w: 0.9, color: INK, dashed: true, dash: 0.45, gap: 0.4, opacity: 0.75 });

  // ---- the plan the house stands on
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(40, 28).rotateX(-Math.PI / 2), patchFill(new THREE.MeshBasicMaterial({ map: drawSheet(model) })));
  sheet.position.y = SHEET_Y; scene.add(sheet);

  // ---- one layer per level
  const INFO = {
    B1: ['Basement', 'Living area, sunken courtyard · FFL −3.65'],
    GF: ['Ground floor', 'Entrance, dewaniya, reception · FFL +0.45'],
    '1F': ['First floor', 'Four master suites · FFL +5.15'],
    '2F': ['Second floor', 'Studio, office, roof terrace · FFL +9.35'],
    RF: ['Roof', 'Service rooms and plant · FFL +13.55'],
  };
  const layers = ORDER.map((id, i) => {
    const g = new THREE.Group(); scene.add(g);
    const line = lineMat({ w: 1.25 }), mid = lineMat({ w: 0.85 }), thin = lineMat({ w: 0.55, opacity: 0.62 });
    return { id, i, no: String(i + 1).padStart(2, '0'), name: INFO[id][0], sub: INFO[id][1], g, lines: [line, mid, thin], mid, thin, part: new Part(g, PAL, line, { mid, thin }) };
  });
  const byId = Object.fromEntries(layers.map(L => [L.id, L]));

  const VAR = { wall: 'L', slab: 'N', frame: 'N', glass: 'T', furn: 'T', leaf: 'M', stair: 'M' };
  for (const b of model.boxes) {
    let id = b.cls === 'slab' ? slabLevel(b.lvl) : b.lvl;
    if (b.lvl === 'GF' && b.cls === 'stair' && b.y1 < -0.05) id = 'B1';   // the outside stairs go down with the basement
    const v = b.e === 0 ? 'N' : VAR[b.cls] || 'L';
    // anything that rises through more than one storey is cut at each floor, so it comes apart with them
    let i = ORDER.indexOf(id), y0 = b.y0;
    while (i < ORDER.length - 1 && b.y1 > LEVELS[i].top + 0.5) {
      layers[i].part.add(K(b.mat, v), bx(X(b.u0), y0, Z(b.v0), X(b.u1), LEVELS[i].top, Z(b.v1)));
      y0 = LEVELS[i].top; i++;
    }
    layers[i].part.add(K(b.mat, v), bx(X(b.u0), y0, Z(b.v0), X(b.u1), b.y1, Z(b.v1)));
  }
  for (const c of model.cyls) byId[c.lvl].part.add(K(c.mat, 'T'), cyl(c.r, c.y1 - c.y0, X(c.u), c.y0, Z(c.v), 20));
  for (const s of model.sphs) byId[s.lvl].part.add(K(s.mat, 'N'), ball(s.r, X(s.u), s.y, Z(s.v), 2));
  for (const f of model.floors) byId[f.lvl].part.add(K(f.mat, 'N'), bx(X(f.u0), f.y - 0.004, Z(f.v0), X(f.u1), f.y, Z(f.v1)));

  // slab edges: the outline of each slab, top and bottom, and a short line down every corner
  for (const s of SLABS) {
    const L = byId[slabLevel(s.id)], list = [], ends = new Map();
    for (const o of rectCells(s.pos, s.neg).outline) {
      for (const y of [s.top, s.top - s.t]) list.push([X(o[0]), y, Z(o[1]), X(o[2]), y, Z(o[3])]);
      const dir = o[1] === o[3] ? 1 : 2;
      for (const [u, v] of [[o[0], o[1]], [o[2], o[3]]]) { const k = u + ',' + v; ends.set(k, (ends.get(k) || 0) | dir); }
    }
    for (const [k, d] of ends) if (d === 3) { const [u, v] = k.split(',').map(Number); list.push([X(u), s.top, Z(v), X(u), s.top - s.t, Z(v)]); }
    segs(L.g, list, L.mid);
  }
  // door swings, drawn on the floor as on a plan
  for (const L of layers) {
    const list = [];
    for (const a of model.arcs) if (a.lvl === L.id) for (let k = 0; k < a.pts.length - 1; k++) list.push([X(a.pts[k][0]), a.y, Z(a.pts[k][1]), X(a.pts[k + 1][0]), a.y, Z(a.pts[k + 1][1])]);
    segs(L.g, list, L.thin);
  }
  // the entrance door turns on its pivot as the camera comes up the path
  const door = new THREE.Group();
  if (model.pivot) {
    const P = model.pivot; // a wall running along v at u = c; the pivot stands 0.35 m in from the jamb
    door.position.set(X(P.c), 0, Z(P.a + 0.35)); byId.GF.g.add(door);
    new Part(door, PAL, byId.GF.lines[0], { mid: byId.GF.mid, thin: byId.GF.thin })
      .add(K('oak', 'M'), bx(-0.025, P.y0 + 0.02, -0.35, 0.025, P.y1 - 0.02, P.b - P.a - 0.35))
      .add(K('steel', 'N'), bx(-0.05, P.y0 + 0.95, P.b - P.a - 0.5, 0.05, P.y0 + 1.25, P.b - P.a - 0.46)).build();
  }
  for (const L of layers) L.part.build();

  // ---- the stack: how far each level floats above the one below, and when it lands
  const GAP = [1.7, 4.3, 4.3, 4.3, 4.3];
  const T0 = 0.03, STEP = 0.05, DUR = 0.062;
  const landAt = i => [T0 + i * STEP, T0 + i * STEP + DUR];
  const AXO_END = landAt(ORDER.length - 1)[1];               // 0.292
  const BASE = [-4.5, -0.3, 4.4, 8.6, 12.8];                 // underside of each level's slab
  const TOP = 17.8;

  // ---- labels in a column right of the drawing, each on its level's far corner
  const anchor = {
    B1: V(X(25), -4.1, Z(16)), GF: V(X(25), 0, Z(16)), '1F': V(X(25), 4.7, Z(16)),
    '2F': V(X(23), 8.9, Z(14.5)), RF: V(X(23), 13.1, Z(8.1)),
  };
  const SHORT = { B1: 'Basement', GF: 'Ground', '1F': 'First', '2F': 'Second', RF: 'Roof' };   // phone widths
  for (const L of layers) L.label = labels.add({ no: L.no, name: L.name, short: SHORT[L.id], sub: L.sub, obj: L.g, at: anchor[L.id], rank: 10 - L.i });

  // ---- dotted lines between the floating levels
  const dash = liveLine(dashMat);
  const CORNERS = [
    [[0, 0], [25, 0], [25, 16], [0, 16]],
    [[0, 0], [25, 0], [25, 16], [0, 16]],
    [[1.5, 1.5], [23, 1.5], [25, 16], [1.5, 14.5]],
    [[1.5, 1.5], [23, 1.5], [23, 14.5], [1.5, 14.5]],
    [[1.5, 1.5], [23, 1.5], [23, 8.1], [1.5, 10.3]],
  ];

  // ---- camera: the long lens over the whole stack, a dolly zoom to the street door, then the walk
  const WALK0 = 0.46, WALK1 = 0.985;
  const stackTop = TOP + GAP.reduce((a, b) => a + b, 0);
  const cy = (SHEET_Y + stackTop) / 2 - 1;
  const keys = [
    { at: 0, t: [0, cy, 0], az: 135, el: 27, fov: 1.5, h: 58, sx: -0.02, ph: { h: 112, sx: -0.26, sy: -0.12 } },
    { at: AXO_END, t: [0, cy, 0], az: 135, el: 27, fov: 1.5, h: 58, sx: -0.02, ph: { h: 112, sx: -0.26, sy: -0.12 } },
    { at: 0.35, t: [0, 6.2, 0], az: 135, el: 27, fov: 1.5, h: 37, sx: 0.14, ph: { h: 78, sx: 0, sy: -0.22 } },
    { at: 0.385, t: [-2, 5.4, 0], az: 152, el: 21, fov: 1.6, h: 34, sx: 0.1, ph: { h: 72, sx: 0, sy: -0.18 } },
  ];
  const W3 = k => [X(k.eye[0]), LEVEL_Y[k.lvl] + k.eye[2], Z(k.eye[1])];
  const T3 = k => [X(k.look[0]), LEVEL_Y[k.lvl] + k.look[2], Z(k.look[1])];
  // scroll spent on each leg: longer for a longer walk or a wider turn
  const cost = [0];
  for (let i = 1; i < WALK.length; i++) {
    const a = WALK[i - 1], b = WALK[i], A = W3(a), B = W3(b);
    const dist = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    const ha = Math.atan2(a.look[1] - a.eye[1], a.look[0] - a.eye[0]), hb = Math.atan2(b.look[1] - b.eye[1], b.look[0] - b.eye[0]);
    const turn = Math.abs(((hb - ha) * 180 / Math.PI + 540) % 360 - 180);
    cost.push(cost[i - 1] + (0.55 + dist / 4.2 + turn / 130) * (b.w || 1));
  }
  const atOf = i => WALK0 + (WALK1 - WALK0) * cost[i] / cost[cost.length - 1];
  WALK.forEach((k, i) => {
    const sy = k.stop === 'entry' ? -0.12 : -0.06;
    keys.push(eyeKey(atOf(i), W3(k), T3(k), k.fov, { sy, ph: eyeKey(atOf(i), W3(k), T3(k), k.fov + 14, { sy: sy * 0.8 }) }));
  });
  const last = WALK[WALK.length - 1];
  keys.push(eyeKey(1, W3(last), T3(last), last.fov, { sy: -0.06, ph: eyeKey(1, W3(last), T3(last), last.fov + 14, { sy: -0.05 }) }));

  // ---- the stops: where a caption opens, and which button it lights
  const TEXT = {
    entry: ['GROUND FLOOR · FFL +0.45', 'THE ENTRANCE', 'Street side  ·  covered porch  ·  pivot door'],
    hall: ['GROUND FLOOR · FFL +0.45', 'ENTRANCE HALL', '8.7 × 2.0 m as drawn  ·  dewaniya and stair to the left  ·  void to the right'],
    dining: ['GROUND FLOOR · FFL +0.45', 'RECEPTION · DINING', '7.6 × 5.1 m as drawn  ·  garden beyond the glass'],
    kitchen: ['GROUND FLOOR · FFL +0.45', 'CLEAN KITCHEN', '5.8 × 4.8 m as drawn  ·  dirty kitchen behind'],
    living: ['BASEMENT · FFL −3.65', 'LIVING AREA', '6.7 × 6.6 m as drawn  ·  double height  ·  open to the courtyard'],
    court: ['BASEMENT · FFL −3.65', 'SUNKEN COURTYARD', 'Open to the sky  ·  water and planting  ·  stair up to the street'],
    master: ['FIRST FLOOR · FFL +5.15', 'MASTER BEDROOM', '6.7 × 4.8 m as drawn  ·  one of four suites'],
    studio: ['SECOND FLOOR · FFL +9.35', 'PHOTOGRAPHY STUDIO', '7.8 × 8.4 m as drawn  ·  bath and pantry alongside'],
    office: ['SECOND FLOOR · FFL +9.35', 'THE OFFICE', '5.6 × 6.2 m as drawn  ·  bath and pantry alongside'],
    roof: ['SECOND FLOOR · OPEN AIR', 'ROOF TERRACE', '21.1 × 4.0 m as drawn  ·  open to the sky'],
    // notes on the way between stops
    void: ['GROUND FLOOR → BASEMENT', 'OVER THE VOID', 'Glass balustrade  ·  the living area lies one level down'],
    lift1: ['BASEMENT → FIRST FLOOR', 'THE LIFT', 'Stair and lift core  ·  serves every level'],
    lift2: ['FIRST FLOOR → SECOND FLOOR', 'THE LIFT', 'Stair and lift core  ·  serves every level'],
  };
  const BTN = { hall: 'entry', void: '', lift1: '', lift2: '' };
  const NOTE = { void: 1, lift1: 1, lift2: 1 };
  const STOPS = [];
  WALK.forEach((k, i) => {
    if (!k.stop) return;
    const at = atOf(i), prev = i ? atOf(i - 1) : 0.385;
    const [lv, t, m] = TEXT[k.stop];
    const n = NOTE[k.stop] ? '' : String(STOPS.filter(s => s.n).length + 1).padStart(2, '0');
    // a caption closes when the next one opens, or when the camera reaches the next key if that is not a stop
    STOPS.push({ id: k.stop, btn: BTN[k.stop] ?? k.stop, at, a: at - (at - prev) * 0.6, n, lv, t, m, leave: i < WALK.length - 1 ? atOf(i + 1) : 1.01 });
  });
  STOPS.forEach((s, i) => { s.b = i < STOPS.length - 1 ? Math.min(STOPS[i + 1].a, s.leave) : 1.01; });
  const stopAt = Object.fromEntries(STOPS.map(s => [s.id, +s.at.toFixed(4)]));
  const NAMES = Object.fromEntries(LEVELS.map(l => [l.id, l.name.toUpperCase()]));

  const tmp = V(0, 0, 0);
  function update(p) {
    const land = ORDER.map((_, i) => { const [a, b] = landAt(i); return ease(win(p, a, b)); });
    const lift = []; let acc = 0;
    for (let i = 0; i < ORDER.length; i++) { acc += GAP[i] * (1 - land[i]); lift.push(acc); }
    const cur = ORDER.reduce((c, _, i) => p >= landAt(i)[0] - 0.006 ? i : c, -1);
    for (const L of layers) {
      L.g.position.y = lift[L.i];
      // the level in the air while it lands is drawn in the accent colour
      const b = landAt(L.i)[1];
      const on = L.i === cur && p < b + 0.012;
      for (const m of L.lines) m.color.set(on ? ACCENT : INK);
      L.label.on = on;
      L.label.op = (p > b + 0.012 ? 0.5 : 1) * (1 - win(p, 0.305, 0.345));
    }
    // keep the label column clear of the radar: place the labels from the lowest level up
    const gap = ctx.phone ? 26 : 48; let next = ctx.H - (ctx.phone ? 125 : 254);
    for (const L of layers) {
      tmp.copy(anchor[L.id]); tmp.y += lift[L.i]; tmp.project(camera);
      const ay = (-tmp.y * 0.5 + 0.5) * ctx.H, ly = Math.min(ay, next);
      L.label.dy = ly - ay; next = ly - gap;
    }
    door.rotation.y = -Math.PI / 2 * ease(win(p, 0.385, 0.455));

    // dotted lines: sheet to basement, then each level to the one below it
    const ls = [];
    for (let i = 0; i < ORDER.length; i++) {
      const below = i ? lift[i - 1] : 0;
      if (lift[i] - below < 0.05) continue;
      for (const [u, v] of CORNERS[i]) ls.push([X(u), BASE[i] + lift[i], Z(v), X(u), i ? BASE[i] + below : SHEET_Y, Z(v)]);
    }
    dash.set(ls);

    const landed = land.filter(v => v > 0.98).length;
    let cap = '', capOp = 0, stop = p < 0.36 ? 'axo' : 'entry';
    for (const s of STOPS) {
      // fully open on arrival, and held until the camera has left for the next stop
      const out = s.b > 1 ? 1 : 1 - win(p, Math.max(s.at + 0.002, s.b - 0.012), s.b);
      const v = win(p, s.a, Math.min(s.at - (s.at - s.a) * 0.35, s.a + 0.014)) * out;
      if (v > capOp) { capOp = v; cap = `<span class="lv">${s.n ? 'STOP ' + s.n : 'ON THE WAY'} // ${s.lv}</span><span class="t">${s.t}</span><span class="m">${s.m}</span>`; }
      if (p >= s.a - 0.004) stop = s.btn;
    }
    let lvl = '';
    if (p >= WALK0) { let i = 0; while (i < WALK.length - 1 && p > atOf(i) + (atOf(i + 1) - atOf(i)) / 2) i++; lvl = NAMES[WALK[i].lvl]; }

    return {
      hero: 1 - clamp((p - 0.3) / 0.04),
      counter: p < 0.37 ? `Level <b>${String(Math.min(5, landed + (p > T0 ? 1 : 0))).padStart(2, '0')}</b> / 05` : '',
      hint: p < 0.3 ? 'Scroll to build it' : p < 0.47 ? 'Scroll to walk inside' : p < 0.97 ? 'Scroll through the house' : '',
      cap, capOp, stop,
      radarLbl: lvl ? `LEVEL // ${lvl}` : '',
    };
  }

  const zone = (stop, tag, u0, v0, u1, v1, p = stopAt[stop]) => ({ stop: BTN[stop] ?? stop, p, tag, x: X(u0), y: Z(v0), w: u1 - u0, h: v1 - v0 });
  return {
    update, keys, R: 80,
    colX: () => ctx.phone ? ctx.W - 112 : ctx.W * 0.725,
    draw: { dir: [0, 1, 0], radial: 0, min: SHEET_Y - 1, max: stackTop + 1, soft: 1.6 },
    radar: {
      scale: '1:200',
      viewBox: '-16.4 -9.2 30.2 18.4',
      plan: 'M-12.5 -8 H12.5 V8 H-12.5 Z M-12.3 -1.4 H10.3 M-1.3 -6.3 H2.3 V-1.5 H-1.3 Z M-8 0.9 H0.7 V7.5 M-6.2 0.9 V7.5 M0.7 3.8 H8.3 V-1.4 M0.9 4 H8.3 V7.8',
      strokeW: 0.36, dotR: 1.05, coneW: 0.3, coneLen: 5.2,
      clampX: [-15.4, 12.3], clampZ: [-7.8, 7.8],
      axoDot: [-14.2, 7.2], axoAng: -0.785,
      zones: [
        zone('entry', '01 // ENTRANCE', 0, 6.7, 4.4, 8.9),
        zone('hall', '02 // ENTRANCE HALL', 4.4, 6.7, 13.2, 8.9),
        zone('dining', '03 // RECEPTION · DINING', 13.2, 6.7, 22.85, 11.8),
        zone('kitchen', '04 // CLEAN KITCHEN', 15, 1.7, 20.8, 6.5),
        zone('living', '05 // LIVING AREA −3.65', 6.5, 8.9, 13.2, 15.5),
        zone('court', '06 // SUNKEN COURTYARD', 0.2, 8.9, 6.3, 15.5),
        zone('master', '07 // MASTER BEDROOM +5.15', 2.8, 1.7, 9.5, 6.5),
        zone('roof', '10 // ROOF TERRACE +9.35', 13.2, 11.8, 22.85, 15.8),
      ],
      stops: [
        { stop: 'axo', p: 0.13, tag: 'AXO STACK // 01-05', label: 'AXO' },
        { stop: 'entry', p: stopAt.entry, tag: '01 // ENTRANCE', label: 'ENTRY' },
        { stop: 'dining', p: stopAt.dining, tag: '03 // RECEPTION · DINING', label: 'DINING' },
        { stop: 'kitchen', p: stopAt.kitchen, tag: '04 // CLEAN KITCHEN', label: 'KITCHEN' },
        { stop: 'living', p: stopAt.living, tag: '05 // LIVING AREA −3.65', label: 'LIVING' },
        { stop: 'court', p: stopAt.court, tag: '06 // SUNKEN COURTYARD', label: 'COURT' },
        { stop: 'master', p: stopAt.master, tag: '07 // MASTER BEDROOM +5.15', label: 'MASTER' },
        { stop: 'studio', p: stopAt.studio, tag: '08 // STUDIO +9.35', label: 'STUDIO' },
        { stop: 'office', p: stopAt.office, tag: '09 // OFFICE +9.35', label: 'OFFICE' },
        { stop: 'roof', p: stopAt.roof, tag: '10 // ROOF TERRACE +9.35', label: 'ROOF' },
      ],
    },
    chrome: {
      title: 'Courtyard Villa · Exploded axo',
      dwg: 'AXO.V1',
      brand: 'Courtyard Villa', brandSub: 'Private house',
      nav: 'Plan     Levels     Walk', cta: 'Walk inside',
      kicker: 'Axonometric · Five levels · Plot 25 × 16 m',
      loader: 'Plotting the villa',
      h1: 'From drawing<br>to <em>doorway.</em>',
      lede: 'Five levels drawn from the plans. Scroll to set them down one on another, then walk in from the street, down to the courtyard and up to the roof terrace. Room sizes follow the plans; heights, openings and furniture are estimates.',
      spec: [['Plot', '25 × 16 m'], ['Levels', 'Basement + 3 + roof'], ['Heights', 'Estimated']],
      hint: 'Scroll to build it',
    },
  };
}

// ---- the basement plan, drawn once into a canvas from the same data as the model
function drawSheet(model) {
  const S = 70, W = 40, H = 28, PX = x => (x + W / 2) * S, PY = z => (z + H / 2) * S;
  const B1 = LEVELS[0], cut = B1.y + 1.2;
  return canvasTex(W * S, H * S, (g) => {
    g.fillStyle = '#f2efe7'; g.fillRect(0, 0, W * S, H * S);
    g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(36, 36, W * S - 72, H * S - 72);
    g.lineWidth = 1.6; g.strokeRect(48, 48, W * S - 92, H * S - 92);
    const line = (x0, z0, x1, z1, w = 2, dash = []) => { g.setLineDash(dash); g.lineWidth = w; g.beginPath(); g.moveTo(PX(x0), PY(z0)); g.lineTo(PX(x1), PY(z1)); g.stroke(); g.setLineDash([]); };
    const rect = (b, w, fillStyle) => {
      const x = PX(X(b.u0)), y = PY(Z(b.v0)), ww = (b.u1 - b.u0) * S, hh = (b.v1 - b.v0) * S;
      if (fillStyle) { g.fillStyle = fillStyle; g.fillRect(x, y, ww, hh); }
      if (w) { g.lineWidth = w; g.strokeRect(x, y, ww, hh); }
    };
    const inB1 = b => b.lvl === 'B1' || (b.lvl === 'GF' && b.cls === 'stair' && b.y1 < -0.05);
    // floor finishes left white; furniture and stairs in thin line
    g.strokeStyle = INK;
    for (const b of model.boxes) if (inB1(b) && b.cls === 'furn' && b.y0 < cut && b.y1 - b.y0 > 0.05) rect(b, 1.4);
    for (const b of model.boxes) if (inB1(b) && b.cls === 'stair') rect(b, 1.5);
    for (const c of model.cyls) if (c.lvl === 'B1') { g.lineWidth = 1.4; g.beginPath(); g.arc(PX(X(c.u)), PY(Z(c.v)), c.r * S, 0, 7); g.stroke(); }
    for (const s of model.sphs) if (s.lvl === 'B1') { g.lineWidth = 1.4; g.beginPath(); g.arc(PX(X(s.u)), PY(Z(s.v)), s.r * S, 0, 7); g.stroke(); }
    // door leaves and their swings
    for (const b of model.boxes) if (b.lvl === 'B1' && b.cls === 'leaf') rect(b, 2);
    for (const a of model.arcs) if (a.lvl === 'B1') { g.lineWidth = 1.6; g.beginPath(); a.pts.forEach(([u, v], i) => (i ? g.lineTo(PX(X(u)), PY(Z(v))) : g.moveTo(PX(X(u)), PY(Z(v))))); g.stroke(); }
    // glazing as a thin double line, walls in poché
    for (const b of model.boxes) if (b.lvl === 'B1' && b.cls === 'glass' && b.y0 <= cut && b.y1 > cut) {
      const t = 0.05, long = b.u1 - b.u0 > b.v1 - b.v0, mu = (b.u0 + b.u1) / 2, mv = (b.v0 + b.v1) / 2;
      rect(long ? { u0: b.u0, u1: b.u1, v0: mv - t, v1: mv + t } : { u0: mu - t, u1: mu + t, v0: b.v0, v1: b.v1 }, 1.8);
    }
    for (const b of model.boxes) if (b.lvl === 'B1' && b.cls === 'wall' && b.y0 <= cut && b.y1 > cut) rect(b, 0, INK);
    // room names, with the clear size where the plans give one
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const r of ROOMS) {
      if (r.level !== 'B1' || !r.name) continue;
      const q = r.rects[0], area = (q[2] - q[0]) * (q[3] - q[1]);
      const [u, v] = r.label || [(q[0] + q[2]) / 2, (q[1] + q[3]) / 2];
      const big = area > 14;
      g.font = big ? '700 30px "Chakra Petch"' : '600 15px "Chakra Petch"';
      const words = big || q[2] - q[0] > 2.6 ? [r.name.toUpperCase()] : r.name.toUpperCase().split(' ');
      const tw = Math.max(...words.map(w => g.measureText(w).width)), lh = big ? 34 : 17, n = words.length + (big && r.dims ? 1 : 0);
      g.fillStyle = '#f2efe7'; g.fillRect(PX(X(u)) - tw / 2 - 6, PY(Z(v)) - lh * n / 2 - 3, tw + 12, lh * n + 6);
      g.fillStyle = INK;
      words.forEach((w, i) => g.fillText(w, PX(X(u)), PY(Z(v)) + (i - (n - 1) / 2) * lh));
      if (big && r.dims) { g.font = '500 20px "IBM Plex Mono"'; g.fillText(`${r.dims[0].toFixed(1)} × ${r.dims[1].toFixed(1)} M`, PX(X(u)), PY(Z(v)) + (words.length - (n - 1) / 2) * lh); }
    }
    // the plot, dimensioned along two sides
    g.strokeStyle = INK; g.fillStyle = INK;
    const tick = (x, z) => line(x - 0.22, z + 0.22, x + 0.22, z - 0.22, 3.5);
    line(X(0), Z(16) + 1.6, X(25), Z(16) + 1.6, 2.4); tick(X(0), Z(16) + 1.6); tick(X(25), Z(16) + 1.6);
    line(X(0), Z(16) + 0.4, X(0), Z(16) + 2.0, 1.6); line(X(25), Z(16) + 0.4, X(25), Z(16) + 2.0, 1.6);
    g.font = '500 36px "IBM Plex Mono"'; g.fillText('25 000', PX(0), PY(Z(16) + 1.6) - 28);
    line(X(25) + 1.6, Z(0), X(25) + 1.6, Z(16), 2.4); tick(X(25) + 1.6, Z(0)); tick(X(25) + 1.6, Z(16));
    line(X(25) + 0.4, Z(0), X(25) + 2.0, Z(0), 1.6); line(X(25) + 0.4, Z(16), X(25) + 2.0, Z(16), 1.6);
    g.save(); g.translate(PX(X(25) + 1.6), PY(0)); g.rotate(-Math.PI / 2); g.fillText('16 000', 0, -28); g.restore();
    // the two streets
    g.font = '600 34px "Chakra Petch"';
    g.save(); g.translate(PX(X(0) - 2.4), PY(0)); g.rotate(-Math.PI / 2); g.fillText('S T R E E T', 0, 0); g.restore();
    g.save(); g.translate(PX(X(25) + 4.2), PY(0)); g.rotate(-Math.PI / 2); g.fillText('S E R V I C E   S T R E E T', 0, 0); g.restore();
    line(X(0) - 1.2, -11, X(0) - 1.2, 11, 2, [22, 8, 4, 8]); line(X(25) + 3.2, -11, X(25) + 3.2, 11, 2, [22, 8, 4, 8]);
    // title block and scale bar
    g.textAlign = 'left'; g.font = '700 52px "Chakra Petch"'; g.fillText('BASEMENT PLAN', PX(-18.6), PY(11.7));
    g.font = '500 26px "IBM Plex Mono"'; g.fillText('COURTYARD VILLA · 1:100 · SHEET A-100 · HEIGHTS AND OPENINGS ESTIMATED', PX(-18.6), PY(12.65));
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i % 2 === 0 ? INK : '#f2efe7';
      g.fillRect(PX(12.4 + i), PY(12.0), S, 14); g.strokeStyle = INK; g.lineWidth = 1.6; g.strokeRect(PX(12.4 + i), PY(12.0), S, 14);
    }
    g.fillStyle = INK; g.font = '500 24px "IBM Plex Mono"'; g.fillText('0', PX(12.4), PY(12.62)); g.fillText('5 M', PX(17.0), PY(12.62));
  });
}
