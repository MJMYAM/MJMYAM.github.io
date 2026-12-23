// Courtyard Villa — page controller.
// Everything the canvas shows is a pure function of one number: timeline position t.
// Scroll sets a target for t; nothing else keeps state, so every move plays backwards too.
import { LEVELS, levelById, ROOMS, roomById, SECTION, CUT_FULL, ROW, PLOT } from './data.js';
import { X, Z } from './geom.js';
import { buildPath, CHAPTERS, chapterById, schedule, smoothstep } from './path.js';
import { MATERIALS, swatch, cssColor } from './textures.js';

const qs = new URLSearchParams(location.search);
const flag = (k) => qs.has(k) && qs.get(k) !== '0';
const $ = (id) => document.getElementById(id);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const TEST = { slow: Number(qs.get('slow')) || 0, fail: flag('fail'), nogl: flag('nogl'), capture: flag('capture') };
const LOADER_TIMEOUT = 8000;
const NR = 32;

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v; else if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids) if (k != null) n.append(k);
  return n;
};
const fmt = (n) => n.toFixed(2);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// ------------------------------------------------------------------ content derived from the model data
const planChapter = { B1: 'plan-b1', GF: 'sheet', '1F': 'plan-1f', '2F': 'plan-2f', RF: 'plan-rf' };
const chapterOfRoom = {};
for (const ch of CHAPTERS) for (const id of ch.rooms || []) chapterOfRoom[id] = ch.id;
const areaOf = (r) => r.rects.reduce((s, q) => s + (q[2] - q[0]) * (q[3] - q[1]), 0);
const swatchCache = {};
function swatchEl(name) {
  const i = el('i', { 'aria-hidden': 'true' });
  i.style.backgroundColor = cssColor(name);
  if (!(name in swatchCache)) swatchCache[name] = swatch(name, 64);
  if (swatchCache[name]) i.style.backgroundImage = `url(${swatchCache[name]})`;
  return i;
}
function factsFor(ch, full) {
  const L = levelById[ch.level];
  if (ch.facts && !full) return ch.facts;
  const rows = [];
  for (const id of ch.rooms || []) {
    const r = roomById[id];
    if (r.dims) rows.push([r.name, `${fmt(r.dims[0])} × ${fmt(r.dims[1])} m`]);
    if (full) {
      rows.push([`${r.name} · floor`, `≈ ${areaOf(r).toFixed(1)} m² · ${MATERIALS[r.floor].name.toLowerCase()} (est.)`]);
    }
  }
  if (full) for (const f of ch.facts || []) rows.push(f);
  rows.push(['Finished floor', L.ffl]);
  rows.push(['Storey height', `${fmt(L.top - L.y)} m`]);
  if (full) rows.push(['Clear height', `≈ ${fmt(L.top - L.y - 0.3)} m (est.)`]);
  return full ? rows : rows.slice(0, 4);
}
const dl = (node, rows) => { node.replaceChildren(); for (const [k, v] of rows) node.append(el('dt', { text: k }), el('dd', { text: v })); };

function buildChapters() {
  const ol = $('chapters'), rail = $('rail').querySelector('ol');
  CHAPTERS.forEach((ch, i) => {
    const L = levelById[ch.level];
    const isSheet = !ch.rooms && !ch.view;
    const alt = isSheet
      ? `${L.name} plan of the villa drawn in ink on paper, with room labels.`
      : ch.id === 'overview' ? 'The whole house seen from above the street corner, with its materials.'
        : ch.view ? `${ch.title}: the model seen from the ${ch.id.startsWith('front') ? 'street' : 'service street'}${ch.id.endsWith('night') ? ' after dark, with warm lighting' : ' in daylight'}.`
        : `Rendered view of the ${ch.title.toLowerCase()} on the ${L.name.toLowerCase()}.`;
    const img = el('img', { 'data-src': `stills/${ch.id}.jpg`, alt, width: 1600, height: 900, decoding: 'async' });
    img.addEventListener('error', () => { img.parentNode.classList.add('is-missing'); img.remove(); });
    const facts = el('dl', { class: 'card__f' });
    dl(facts, factsFor(ch, false));
    const chips = el('ul', { class: 'chips', 'aria-label': 'Finishes (estimated)' });
    for (const m of ch.finishes || []) chips.append(el('li', {}, swatchEl(m), MATERIALS[m].name));
    const prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1];
    const actions = el('p', { class: 'card__a' },
      ch.rooms ? el('button', { type: 'button', class: 'card__file', 'data-file': ch.id, 'aria-haspopup': 'dialog', text: 'Room file' }) : null,
      el('button', { type: 'button', class: 'nav sp', 'data-step': -1, 'aria-label': prev ? `Previous: ${prev.title}` : 'Previous', disabled: !prev, text: '←' }),
      el('button', { type: 'button', class: 'nav', 'data-step': 1, 'aria-label': next ? `Next: ${next.title}` : 'Next', disabled: !next, text: '→' }));
    const card = el('article', { class: 'card', 'aria-labelledby': `t-${ch.id}`, tabindex: -1 },
      el('p', { class: 'card__k' }, el('span', { text: ch.kicker }), el('b', { text: `${String(i + 1).padStart(2, '0')} / ${CHAPTERS.length}` })),
      el('h2', { class: 'card__t', id: `t-${ch.id}`, text: ch.title }),
      el('p', { class: 'card__x', text: ch.text }),
      facts, ch.finishes ? chips : null, actions);
    const li = el('li', { class: 'chapter' + (ch.id === 'sheet' || ch.id === 'asbuilt' ? ' no-card' : ''), id: `ch-${ch.id}`, 'data-id': ch.id },
      el('figure', { class: 'chapter__still' }, img), card);
    ol.append(li);
    rail.append(el('li', {}, el('a', { href: `#ch-${ch.id}`, class: isSheet ? 'is-sheet' : null, 'data-id': ch.id }, el('span', { text: ch.title }))));
  });
}

function buildSchedule() {
  const host = $('schedTables');
  for (const L of LEVELS) {
    const rooms = ROOMS.filter((r) => r.level === L.id && r.name);
    const tb = el('tbody');
    for (const r of rooms) {
      const ch = chapterOfRoom[r.id];
      tb.append(el('tr', {},
        el('th', { scope: 'row', text: r.name }),
        el('td', { class: 'n', text: r.dims ? `${fmt(r.dims[0])} × ${fmt(r.dims[1])}` : '—' }),
        el('td', { class: 'n', text: `≈ ${areaOf(r).toFixed(1)}` }),
        el('td', { text: MATERIALS[r.floor].name }),
        el('td', {}, ch ? el('a', { href: `#ch-${ch}`, text: 'View', 'aria-label': `View ${r.name} in the walkthrough` }) : '')));
    }
    host.append(el('div', { class: 'level' },
      el('div', { class: 'level__h' }, L.name,
        el('small', { text: `${L.sheet} · FFL ${L.ffl} · storey ${fmt(L.top - L.y)} m` }),
        el('a', { class: 'level__go', href: `#ch-${planChapter[L.id]}`, text: `Sheet ${L.sheet}` })),
      el('div', { class: 'tbl' }, el('table', {},
        el('caption', { text: `${L.name} rooms` }),
        el('thead', {}, el('tr', {},
          el('th', { scope: 'col', text: 'Room' }), el('th', { scope: 'col', class: 'n', text: 'Clear size as drawn (m)' }),
          el('th', { scope: 'col', class: 'n', text: 'Floor area (m²)' }), el('th', { scope: 'col', text: 'Floor finish (est.)' }),
          el('th', { scope: 'col' }, el('span', { class: 'vh', text: 'Walkthrough' })))),
        tb))));
  }
  const ml = $('matList');
  for (const [name, def] of Object.entries(MATERIALS)) {
    if (!def.note) continue;
    ml.append(el('li', {}, swatchEl(name), el('span', {}, def.name, el('small', { text: def.note }))));
  }
}

// ------------------------------------------------------------------ room file dialog
const dialog = $('roomFile');
let fileOpener = null;
function openFile(id, opener) {
  const ch = chapterById[id], L = levelById[ch.level];
  $('fileKicker').textContent = `${L.sheet} · ${L.name} · Room file`;
  $('fileTitle').textContent = ch.title;
  $('fileText').textContent = ch.text;
  dl($('fileFacts'), factsFor(ch, true));
  const fin = $('fileFinishes');
  fin.replaceChildren();
  for (const m of ch.finishes || []) fin.append(el('li', {}, swatchEl(m), el('span', {}, MATERIALS[m].name, el('small', { text: MATERIALS[m].note || '' }))));
  fileOpener = opener || document.activeElement;
  if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  root.classList.add('modal');
  $('fileClose').focus();
}
dialog.addEventListener('close', () => {
  root.classList.remove('modal');
  const o = fileOpener;
  fileOpener = null;
  if (o && o.isConnected) o.focus({ preventScroll: true });
});
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click on the backdrop

// ------------------------------------------------------------------ notices
let noticeAction = null;
function notice(text, label, action) {
  $('noticeText').textContent = text;
  $('noticeBtn').textContent = label || '';
  noticeAction = action || null;
  $('notice').hidden = false;
}
const hideNotice = () => { $('notice').hidden = true; noticeAction = null; };
$('noticeClose').addEventListener('click', hideNotice);
$('noticeBtn').addEventListener('click', () => { const a = noticeAction; hideNotice(); if (a) a(); });

// ------------------------------------------------------------------ live state
const stage = $('stage'), walk = $('walk'), canvas = $('gl');
const S = {
  mode: null, // 'live' | 'static'
  gl: null, // result of the capability probe
  scene: null, scenePromise: null, sceneError: null,
  path: null, sched: null, reveals: [], globalReveal: null,
  w: 0, h: 0, dpr: 1, unit: 2.6, mastPx: 0,
  t: 0, target: 0, last: 0, dirty: true, raf: 0, lost: false,
  active: null, current: null, pendingFocus: null, jumping: false,
  slowFrames: 0, texProgress: 0,
};
const chapterEls = {}, railEls = {};

function probeGL() {
  if (TEST.nogl) return { ok: false, why: 'WebGL 2 is switched off for this test' };
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return { ok: false, why: 'This browser has no WebGL 2' };
    const info = {
      ok: true,
      halfFloat: !!gl.getExtension('EXT_color_buffer_half_float') || !!gl.getExtension('EXT_color_buffer_float'),
      samples: gl.getParameter(gl.MAX_SAMPLES) || 0,
      uniforms: gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) || 0,
    };
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    // The reveal shader needs about 100 uniform vectors plus the lighting block.
    if (info.uniforms < 220) return { ok: false, why: 'This graphics driver is too limited for the model' };
    return info;
  } catch (e) {
    return { ok: false, why: 'WebGL could not be started' };
  }
}

function tier() {
  const coarse = matchMedia('(pointer: coarse)').matches, small = Math.min(innerWidth, innerHeight) < 700;
  const low = coarse || small || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  return low
    ? { name: 'low', texture: 256, aniso: 2, shadow: 1024, label: 48, dpr: 1.5 }
    : { name: 'high', texture: 512, aniso: 8, shadow: 2048, label: 72, dpr: 2 };
}
let TIER = tier();

// reveal entries: one box per room rectangle, one wave per chapter
function buildReveals() {
  const out = [];
  CHAPTERS.forEach((ch, order) => {
    if (!ch.reveal) return;
    const st = S.sched.stop[ch.id], L = levelById[ch.level], rv = ch.reveal;
    const o = [X(rv.origin[0]), L.y + rv.origin[2], Z(rv.origin[1])];
    const stretch = rv.stretch || 1, pad = rv.pad || [0.1, 0.1];
    const group = [];
    for (const id of rv.rooms) {
      const r = roomById[id];
      for (const q of r.rects) {
        if ((q[2] - q[0]) * (q[3] - q[1]) < 0.01) continue;
        const lo = [X(q[0] - pad[0]), L.y + Math.min(0, r.yOff || 0) - 0.06 - (rv.drop || 0), Z(q[1] - pad[1])];
        const hi = [X(q[2] + pad[0]), r.top ? L.y + r.top + 0.15 : L.top - 0.04, Z(q[3] + pad[1])];
        let rmax = 0;
        for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) {
          rmax = Math.max(rmax, Math.hypot(x - o[0], (y - o[1]) * stretch, z - o[2]));
        }
        group.push({ o, lo, hi, stretch, rmax, lamp: r.exterior ? 0 : 0.5, level: ch.level, order, t0: st.t0 - 30, t1: st.t0 + st.hold * 0.5 });
      }
    }
    const R = Math.max(...group.map((g) => g.rmax)) + 0.4;
    for (const g of group) { g.rmax = R; out.push(g); }
  });
  S.reveals = out;
  // street wash: one front that runs along the row. It covers the neighbours and only the street
  // face of the villa, so the rooms behind stay drawn until their own chapters.
  const rw = S.sched.row, ro = [X(-6), 0, Z(-(ROW.slot + 1) * ROW.pitch - 2)];
  const far = (ROW.slots - ROW.slot) * ROW.pitch + 4, back = -(ROW.slot + 1) * ROW.pitch;
  S.rowReveals = [
    { lo: [X(-9), -2, Z(-0.2)], hi: [X(2.7), 22, Z(PLOT.d + 0.2)] },
    { lo: [X(-9), -2, Z(back)], hi: [X(PLOT.w + 2), 22, Z(-0.2)] },
    { lo: [X(-9), -2, Z(PLOT.d + 0.2)], hi: [X(PLOT.w + 2), 22, Z(far)] },
  ].map((b) => ({ ...b, o: ro, stretch: 1, rmax: Math.hypot(far - back + 4, PLOT.w + 12, 22), t0: rw.wash[0], t1: rw.wash[1] }));
  S.globalReveal = { o: [0, 15, 0.2], lo: [-80, -20, -80], hi: [80, 60, 80], stretch: 1, rmax: 31, t0: S.sched.global[0], t1: S.sched.global[1] };
}

function measure() {
  // the canvas starts under the header bar, so nothing opaque ever covers part of the GL layer
  S.w = Math.max(1, canvas.clientWidth);
  S.h = Math.max(1, canvas.clientHeight);
  const m = $('masthead').getBoundingClientRect(), c = canvas.getBoundingClientRect();
  S.mastPx = TEST.capture ? 0 : clamp(m.bottom - c.top + 6, 0, S.h * 0.42);
}

function layout(keepT = true) {
  measure();
  const portrait = S.h > S.w * 1.08;
  const t = S.t;
  S.path = buildPath({ aspect: S.w / S.h, portrait, topInset: S.mastPx / S.h });
  S.sched = schedule(S.path);
  buildReveals();
  S.unit = clamp(S.h * 0.0031, 1.9, 3.2);
  root.style.setProperty('--walk-h', `${Math.round(S.path.total * S.unit + S.h)}px`);
  for (const st of S.path.stops) chapterEls[st.id].style.top = `${Math.round(anchorT(st) * S.unit)}px`;
  if (S.scene) {
    S.scene.setPlanYaw(S.path.planYaw);
    S.dpr = Math.min(devicePixelRatio || 1, S.dprCap || TIER.dpr);
    S.scene.resize(S.w, S.h, S.dpr);
  }
  if (keepT && t > 0) scrollToT(t, true);
  S.dirty = true;
}
const anchorT = (st) => st.t0 + Math.min(st.hold * 0.45, 45);
const walkTop = () => walk.getBoundingClientRect().top + scrollY;
const tFromScroll = () => clamp((scrollY - walkTop()) / S.unit, 0, S.path.total);
function scrollToT(t, instant) {
  const top = walkTop() + t * S.unit;
  scrollTo({ top, behavior: instant || reduced.matches ? 'auto' : 'smooth' });
  // after a jump the timeline is exactly what the (pixel-rounded) scroll position says, with no easing
  if (instant) { S.target = S.t = tFromScroll(); S.dirty = true; }
}

function goTo(id, opts = {}) {
  if (S.mode !== 'live') {
    const node = $(`ch-${id}`);
    node.scrollIntoView({ behavior: 'auto', block: 'start' });
    if (opts.focus) node.querySelector('.card').focus({ preventScroll: true });
    return;
  }
  const st = S.sched.stop[id];
  if (!st) return;
  const t = anchorT(st);
  S.pendingFocus = opts.focus ? { id, which: opts.focus } : null;
  const far = Math.abs(t - S.t) > 520 || scrollY > walkTop() + S.path.total * S.unit + S.h * 0.5;
  if (far && !reduced.matches && !S.jumping) {
    // long jumps dip to paper instead of racing the camera through every room on the way
    S.jumping = true;
    stage.classList.add('is-jump');
    setTimeout(() => { scrollToT(t, true); frame(performance.now()); stage.classList.remove('is-jump'); S.jumping = false; }, 190);
  } else {
    scrollToT(t, far || reduced.matches);
    if (far || reduced.matches) frame(performance.now());
  }
}

// ------------------------------------------------------------------ frame
function stateAt(t, now) {
  const P = S.path, cam = P.sample(t);
  const planAmt = smoothstep(66, 86, cam.pitch);
  const levelAmt = {};
  for (const L of LEVELS) {
    levelAmt[L.id] = smoothstep(L.y + 0.5, L.y + SECTION - 0.02, cam.cut) * (1 - smoothstep(L.y + SECTION + 0.3, L.y + SECTION + 1.6, cam.cut));
  }
  const first = P.stops[0], end = P.stops[P.stops.length - 1];
  const inset = Math.max(1 - smoothstep(first.t1 - 10, first.t1 + 75, t), smoothstep(end.t0 - 85, end.t0 - 4, t));
  const g = S.globalReveal, gp = smoothstep(g.t0, g.t1, t);
  const reveals = [];
  if (gp > 0) reveals.push({ o: g.o, lo: g.lo, hi: g.hi, stretch: 1, r: gp * g.rmax, lamp: 0 });
  const rw = S.sched.row, rowOn = t > rw.on[0] && t < rw.on[1];
  if (rowOn && t > rw.wash[0]) {
    const p = smoothstep(rw.wash[0], rw.wash[1], t);
    for (const e of S.rowReveals) reveals.push({ o: e.o, lo: e.lo, hi: e.hi, stretch: 1, r: p * e.rmax, lamp: 0 });
  }
  if (gp < 1) {
    const cur = S.current ? chapterById[S.current].level : 'GF';
    const live = [];
    for (const e of S.reveals) {
      if (t <= e.t0) continue;
      const p = smoothstep(e.t0, e.t1, t);
      live.push({ e, p, score: (p < 1 ? 1000 : 0) + (e.level === cur ? 500 : 0) + e.order });
    }
    live.sort((a, b) => b.score - a.score);
    for (const { e, p } of live.slice(0, NR - reveals.length)) {
      reveals.push({ o: e.o, lo: e.lo, hi: e.hi, stretch: e.stretch, r: p * e.rmax, lamp: e.lamp * p * (1 - gp) });
    }
  }
  const ng = S.sched.night, sr = S.sched.street;
  return {
    cam, inset,
    night: Math.min(smoothstep(ng[0], ng[1], t), 1 - smoothstep(ng[2], ng[3], t)),
    street: Math.min(smoothstep(sr[0], sr[1], t), 1 - smoothstep(sr[2], sr[3], t)),
    morning: t > (ng[1] + ng[2]) / 2 ? 1 : 0, // the sun comes up on the other side while it is dark
    door: smoothstep(S.sched.door[0], S.sched.door[1], t),
    // street row: houses drawn so far (0..6), time of day (0 morning .. 1 late afternoon), plot marker
    row: rowOn ? 1 : 0,
    rowDraw: smoothstep(rw.draw[0], rw.draw[1], t) * ROW.slots,
    day: clamp((t - rw.day[0]) / (rw.day[1] - rw.day[0]), 0, 1),
    mark: Math.min(smoothstep(rw.mark[0], rw.mark[1], t), 1 - smoothstep(rw.mark[2], rw.mark[3], t)),
    dial: Math.min(smoothstep(rw.dial[0], rw.dial[1], t), 1 - smoothstep(rw.dial[2], rw.dial[3], t)),
    wide: t > rw.wide[0] && t < rw.wide[1] ? 1 : 0,
    reveals, planAmt, levelAmt,
    planY: clamp(cam.cut - SECTION, LEVELS[0].y, LEVELS[LEVELS.length - 1].y),
    shift: inset * S.mastPx * 0.5,
    skyAmt: 1 - smoothstep(62, 84, cam.pitch),
    shadowAmt: 1 - smoothstep(60, 86, cam.pitch),
    time: reduced.matches || TEST.capture ? 0 : now / 1000,
  };
}

let lastP = -1, lastMast = -1, lastRead = '', lastDial = '';
function updateUI(t, st) {
  const P = S.path;
  let active = null, current = P.stops[0].id;
  for (const s of P.stops) {
    if (t >= s.t0 - 45) current = s.id;
    if (t >= s.t0 - 12 && t <= s.t1 + 12) active = s.id;
  }
  if (active !== S.active) {
    if (S.active) chapterEls[S.active].classList.remove('is-active');
    if (active) chapterEls[active].classList.add('is-active');
    S.active = active;
  }
  if (current !== S.current) {
    if (S.current) railEls[S.current].removeAttribute('aria-current');
    railEls[current].setAttribute('aria-current', 'true');
    S.current = current;
    const ch = chapterById[current], L = levelById[ch.level];
    $('sheetNo').textContent = ch.sheet || L.sheet;
    $('sheetName').textContent = ch.rooms ? `${L.name} · ${ch.title}` : ch.view ? ch.title : `${L.name} plan`;
    for (const b of document.querySelectorAll('.sheets [data-level]')) {
      if (b.dataset.level === ch.level && !ch.view) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    }
    $('mastKicker').textContent = t > P.total / 2
      ? 'Sheet A-101 · Ground floor plan · As built' : 'Sheet A-101 · Ground floor plan · Section at 1.20 m';
  }
  if (S.pendingFocus && S.active === S.pendingFocus.id) {
    const card = chapterEls[S.active].querySelector('.card'), w = S.pendingFocus.which;
    const node = (w === 'card' ? null : card.querySelector(`[data-step="${w}"]:not(:disabled)`)) || card.querySelector('.card__file') || card;
    if (!chapterEls[S.active].classList.contains('no-card')) node.focus({ preventScroll: true });
    S.pendingFocus = null;
  }
  const p = Math.round((t / P.total) * 1000) / 1000;
  if (p !== lastP) { $('bar').style.setProperty('--p', p); lastP = p; }
  const mast = Math.round(st.inset * 100) / 100;
  if (mast !== lastMast) { stage.style.setProperty('--mast', mast); lastMast = mast; }
  // sun dial: a plain arc from morning to late afternoon (the path is illustrative)
  const mins = 7 * 60 + Math.round((st.day * 600) / 10) * 10;
  const dialKey = `${Math.round(st.dial * 50)}|${mins}`;
  if (dialKey !== lastDial) {
    lastDial = dialKey;
    stage.style.setProperty('--sun', (Math.round(st.dial * 50) / 50).toString());
    const a = Math.PI * (1 - (mins - 420) / 600);
    $('sunDot').setAttribute('cx', (60 + 50 * Math.cos(a)).toFixed(1));
    $('sunDot').setAttribute('cy', (58 - 46 * Math.sin(a)).toFixed(1));
    $('sunTime').textContent = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  }
  root.classList.toggle('ended', t > 40);
  const cut = st.cam.cut > CUT_FULL - 0.5 ? 'open' : `${st.cam.cut + 0.45 >= 0 ? '+' : '−'}${Math.abs(st.cam.cut + 0.45).toFixed(2)}`;
  const read = `${cut}|${Math.round(st.cam.fov)}|${Math.round(t)}`;
  if (read !== lastRead) {
    $('roCut').textContent = cut; $('roLens').textContent = `${Math.round(st.cam.fov)}°`; $('roT').textContent = String(Math.round(t)).padStart(4, '0');
    lastRead = read;
  }
}

function frame(now) {
  if (S.mode !== 'live' || !S.scene || !S.path) return;
  const dt = Math.min(0.5, (now - S.last) / 1000 || 0.016); // on a slow frame the easing collapses to direct scroll
  S.last = now;
  if (!S.jumping) S.target = tFromScroll();
  const d = S.target - S.t;
  if (d !== 0) {
    // direct scroll with a little damping; none at all under reduced motion
    S.t = reduced.matches || Math.abs(d) < 0.02 ? S.target : S.t + d * (1 - Math.exp(-dt / 0.085));
    S.dirty = true;
  }
  const past = scrollY > walkTop() + S.path.total * S.unit + S.h * 0.55;
  root.classList.toggle('past', past);
  const water = !reduced.matches && (S.current === 'b-court' || S.current === 'b-dining' || S.current === 'b-living');
  if ((S.dirty || water) && !S.lost && !(past && !S.dirty)) {
    const st = stateAt(S.t, now);
    updateUI(S.t, st);
    S.scene.update(st);
    const t0 = performance.now();
    S.scene.render();
    // if the device cannot keep up, lower the pixel ratio in steps
    if (performance.now() - t0 > 30 || dt > 0.045) S.slowFrames++; else S.slowFrames = Math.max(0, S.slowFrames - 1);
    if (S.slowFrames > 24 && S.dpr > 1 && !TEST.capture) {
      S.dprCap = Math.max(1, S.dpr - 0.5); S.dpr = S.dprCap; S.slowFrames = 0;
      S.scene.resize(S.w, S.h, S.dpr);
    }
    S.dirty = Math.abs(S.target - S.t) > 0;
  }
}
function loop(now) { frame(now); S.raf = requestAnimationFrame(loop); }

// ------------------------------------------------------------------ modes
function setToggle() {
  const b = $('modeToggle');
  b.hidden = !S.gl.ok;
  b.textContent = S.mode === 'live' ? 'Stills' : '3D walk';
  b.setAttribute('aria-label', S.mode === 'live' ? 'Read the walkthrough as still images' : 'Open the scrolling 3D walkthrough');
}

function enterStatic() {
  const at = S.current;
  cancelAnimationFrame(S.raf);
  S.mode = 'static';
  root.classList.remove('live', 'loading', 'past', 'ended');
  root.classList.add('static');
  root.style.removeProperty('--walk-h');
  stage.style.removeProperty('--mast');
  for (const id in chapterEls) {
    const li = chapterEls[id];
    li.style.top = '';
    li.classList.remove('is-active');
    const img = li.querySelector('img[data-src]');
    if (img) { img.loading = 'lazy'; img.src = img.dataset.src; img.removeAttribute('data-src'); }
  }
  S.active = null;
  $('lost').hidden = true;
  setToggle();
  if (at && at !== 'sheet') $(`ch-${at}`).scrollIntoView({ block: 'start' });
}

const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadScene() {
  if (TEST.slow) await wait(TEST.slow * 4);
  await withTimeout(Promise.all([document.fonts.load('500 16px "IBM Plex Mono"'), document.fonts.load('400 16px "IBM Plex Mono"')]), 2500).catch(() => {});
  const fontsReady = document.fonts.check('500 16px "IBM Plex Mono"');
  const mod = await import('./scene.js');
  const scene = mod.createScene({ canvas, tier: TIER, planYaw: 0, fontsReady });
  if (!scene.caps.webgl2) throw new Error('WebGL 2 context unavailable');
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    S.lost = true;
    if (S.mode !== 'live') return;
    const img = $('lostImg');
    img.hidden = false;
    img.onerror = () => { img.hidden = true; };
    img.src = `stills/${S.current || 'sheet'}.jpg`;
    $('lost').hidden = false;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    S.lost = false;
    $('lost').hidden = true;
    scene.renderer.shadowMap.needsUpdate = true;
    S.dirty = true;
  });
  // Textures are painted in after the first frame. Until then materials are flat colours,
  // and a texture that fails simply stays flat.
  scene.loadTextures({
    delay: TEST.slow, fail: TEST.fail,
    onProgress: (p) => { S.texProgress = p; scene.renderer.shadowMap.needsUpdate = true; S.dirty = true; },
  }).then(({ missing }) => {
    S.missing = missing;
    if (missing.length) notice(`${missing.length} material texture${missing.length > 1 ? 's' : ''} could not be made (${missing.map((m) => MATERIALS[m].name.toLowerCase()).join(', ')}). Flat colour is shown instead.`);
  });
  return scene;
}

let loaderTimer = 0;
function armLoader() {
  clearTimeout(loaderTimer);
  $('loaderActions').hidden = true;
  $('loaderText').textContent = 'Setting out the model…';
  loaderTimer = setTimeout(() => {
    if (!root.classList.contains('loading')) return;
    $('loaderText').textContent = 'Still setting out the model.';
    $('loaderActions').hidden = false;
  }, LOADER_TIMEOUT);
}

async function enterLive() {
  if (!S.gl.ok) return;
  const at = S.current || (location.hash.startsWith('#ch-') ? location.hash.slice(4) : null);
  S.mode = 'live';
  root.classList.remove('static');
  root.classList.add('live');
  setToggle();
  hideNotice();
  if (!S.scene) {
    root.classList.add('loading');
    armLoader();
    if (!S.scenePromise) S.scenePromise = loadScene();
    try {
      S.scene = await S.scenePromise;
    } catch (err) {
      console.warn('3D scene unavailable:', err);
      S.scenePromise = null;
      S.gl = { ok: false, why: 'The 3D model could not be started' };
      clearTimeout(loaderTimer);
      if (S.mode === 'live') enterStatic();
      setToggle();
      notice('The 3D model could not be started here, so the walkthrough is shown as stills.');
      return;
    }
    clearTimeout(loaderTimer);
    if (S.mode !== 'live') {
      // the reader chose stills while the model was loading
      notice('The 3D walkthrough is ready.', 'Open 3D walk', enterLive);
      return;
    }
  }
  S.t = 0; S.current = null; S.active = null; lastP = lastMast = -1; lastRead = '';
  layout(false);
  if (at && S.sched.stop[at] && at !== 'sheet') scrollToT(anchorT(S.sched.stop[at]), true);
  else { S.target = S.t = tFromScroll(); }
  S.dirty = true;
  S.last = performance.now();
  frame(S.last);
  root.classList.remove('loading');
  cancelAnimationFrame(S.raf);
  S.raf = requestAnimationFrame(loop);
}

// ------------------------------------------------------------------ events
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#ch-"]');
  if (a) {
    e.preventDefault();
    const id = a.getAttribute('href').slice(4);
    goTo(id, { focus: a.closest('.rail') ? null : 'card' });
    return;
  }
  const g = e.target.closest('[data-goto]');
  if (g) { goTo(g.dataset.goto); return; }
  const step = e.target.closest('[data-step]');
  if (step) {
    const id = step.closest('.chapter').dataset.id;
    const i = CHAPTERS.findIndex((c) => c.id === id) + Number(step.dataset.step);
    if (CHAPTERS[i]) goTo(CHAPTERS[i].id, { focus: step.dataset.step });
    return;
  }
  const f = e.target.closest('[data-file]');
  if (f) openFile(f.dataset.file, f);
});
$('modeToggle').addEventListener('click', () => { if (S.mode === 'live') enterStatic(); else enterLive(); });
$('keepWaiting').addEventListener('click', armLoader);
$('useStills').addEventListener('click', () => { clearTimeout(loaderTimer); enterStatic(); });
$('lostStills').addEventListener('click', enterStatic);
$('loaderImg').addEventListener('error', (e) => { e.target.hidden = true; });
addEventListener('scroll', () => { S.dirty = true; }, { passive: true });
let resizeTimer = 0;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (S.mode !== 'live' || !S.scene) return;
    // mobile browsers resize on every address-bar move; only a real change of the canvas matters
    if (canvas.clientWidth === S.w && canvas.clientHeight === S.h) return;
    layout(true);
  }, 120);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden) { S.last = performance.now(); S.dirty = true; } });

// ------------------------------------------------------------------ start
buildChapters();
buildSchedule();
for (const li of document.querySelectorAll('.chapter')) chapterEls[li.dataset.id] = li;
for (const a of document.querySelectorAll('.rail a')) railEls[a.dataset.id] = a;
if (TEST.capture) root.classList.add('capture');

S.gl = probeGL();
const wantStatic = flag('static') || (reduced.matches && !flag('live'));
if (!S.gl.ok) {
  enterStatic();
  notice(`${S.gl.why}, so the walkthrough is shown as stills. Every room, size and finish is in the text below.`);
} else if (wantStatic) {
  enterStatic();
  if (reduced.matches && !flag('static')) notice('Reduced motion is on, so the walkthrough is shown as stills.', 'Open 3D walk', enterLive);
} else {
  enterLive();
}
if (location.hash.startsWith('#ch-') && S.mode === 'static') { const n = $(location.hash.slice(1)); if (n) n.scrollIntoView(); }

// test and capture hook
window.__villa = {
  S, CHAPTERS,
  ready: () => S.scenePromise,
  setT(t) { scrollToT(t, true); frame(performance.now()); return S.t; },
  stop: (id) => S.sched.stop[id],
  anchor: (id) => anchorT(S.sched.stop[id]),
  state: () => stateAt(S.t, 0),
  loseContext() { S.scene.renderer.forceContextLoss(); },
  restoreContext() { S.scene.renderer.forceContextRestore(); },
};
