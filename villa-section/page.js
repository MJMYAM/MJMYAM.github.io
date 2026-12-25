// The full demos: loader, the hero drawing itself, each direction's journey through the house, the section
// rendered in material and light, then the studio's closing section.
//
//   ?dir=a   Open the lens: the lens opens while the cut keeps its size, then a 3D tour, room by room and depth by depth.
//   ?dir=c   Down the stair: scroll down is down, the cut moves into the stair core and the camera rides it to the basement.
//
// Courtyard Villa variant of Samnang Aing's sample (flat-to-3d, MIT, see LICENSE.txt). The loop, the loader and
// the timings are the sample's. The camera frames, the stops and the words are this house's.
//
// &p=0.4 freezes the page at 40% of its journey, &skip jumps past the loader (both for stills).
// Every moment below is placed in vh of scroll, so the pacing reads the same as checkpoint 1.

import * as THREE from 'three';
import { createEngine } from './engine.js';
import { CUT_A, CUT_B } from './house.js';

const Q = new URLSearchParams(location.search);
const DIR = ['a', 'c'].includes(Q.get('dir')) ? Q.get('dir') : 'a';
document.body.dataset.dir = DIR;
document.querySelectorAll('.dirs a').forEach(a => a.classList.toggle('on', a.dataset.dir === DIR));

const E = createEngine(document.getElementById('gl'), document.getElementById('ov'));
const phone = () => E.W < 700;

// ---- camera states. rect: what must show on the cut. at: where its middle sits on screen. ----
// Courtyard Villa variant: the frames, stops and words below are this house's. The timings are the sample's.
const HERO = { rect: [-15.4, -9.0, 36.0, 23.1], at: [0.5, 0.5], lens: 1.6, vp: [12.5, 6.5], cut: CUT_A, fog: 34 };
const HERO_P = { rect: [-1.2, -5.2, 26.2, 19.6], at: [0.5, 0.62], lens: 1.6, vp: [12.5, 6.5], cut: CUT_A, fog: 34 };
const PAN = [-13.2, -9.0, 38.2, 23.1];          // the hero's frame, moved so the house sits in the middle
const at = (rect, lens, vp, fog = 20, cut = CUT_A) => ({ rect, lens, vp, cut, fog });
const PH_L = { rect: [-1.5, -5.2, 13.5, 19.4], at: [0.5, 0.46], lens: 1.6, vp: [6, 6.5], cut: CUT_A, fog: 34 };
const PH_R = { rect: [11.5, -5.2, 26.5, 19.4], at: [0.5, 0.46], lens: 1.6, vp: [19, 6.5], cut: CUT_A, fog: 34 };

const PLAN = {
  a: {
    total: 1600,
    desk: [HERO, { ...HERO, rect: PAN, lens: 64 },
      at([-2.5, -5.2, 27.5, 19.2], 60, [12.5, 5.5], 30),        // the whole house in sectional perspective
      at([-0.6, -4.3, 14.2, 5.4], 66, [8.6, -2.05]),            // 01: the double-height living room and the courtyard
      at([7.5, -0.3, 21.5, 5.6], 68, [15.6, 2.05]),             // 02: reception and dining, the hall across the void
      at([9.2, 4.6, 23.6, 9.7], 68, [15.2, 6.75]),             // 03: the bedroom floor
      at([0.6, 8.8, 23.8, 15.2], 60, [11.5, 10.95], 26),        // 04: the roof terrace
      at([7.6, -0.4, 17.4, 9.8], 62, [12.3, 2.05], 22, CUT_B),  // 05: the stair core, the cut moved back
      HERO, HERO],
    phone: [HERO_P, { ...HERO_P, at: [0.5, 0.5], lens: 64 },
      at([-0.5, -4.6, 25.5, 18.6], 60, [12.5, 5.5], 30),
      at([5.8, -4.2, 13.6, 5.3], 66, [9.6, -2.05]),
      at([14.0, 0.0, 21.5, 5.4], 68, [17.6, 2.05]),
      at([11.6, 4.8, 18.6, 9.5], 68, [14.4, 6.75]),
      at([4.5, 8.9, 13.5, 15.0], 60, [8.5, 10.95], 26),
      at([9.2, -0.2, 15.4, 9.6], 62, [12.3, 2.05], 22, CUT_B),
      PH_L, PH_R],
    // [from vh, to vh, from state, to state]
    track: [[45, 255, 0, 1], [255, 375, 1, 2], [430, 560, 2, 3], [620, 740, 3, 4], [800, 920, 4, 5], [980, 1100, 5, 6], [1160, 1280, 6, 7], [1330, 1440, 7, 8], [1450, 1550, 8, 9]],
    colour: [135, 355], flatAgain: 1400,
    stops: [555, 735, 915, 1095, 1270],
    names: ['Living', 'Dining', 'Bedroom', 'Terrace', 'Stair'],
    captions: [[50, 250, 'The lens opens. The cut keeps its size.'], [265, 425, 'Material and sunlight sweep into the 3D section.'], [440, 615, 'Closer, down in the basement living room.'],
      [630, 795, 'Up to the ground floor, where the hall looks over the void.'], [810, 975, 'Up again, to the bedroom floor.'], [990, 1155, 'Up to the roof terrace on the second floor.'],
      [1170, 1325, 'The cut moves 7.70 m back, into the stair core.'], [1340, 1445, 'Back to the 1:100 section plane.'], [1450, 1700, 'The same section, rendered in material and light.']],
    rooms: [[470, 615, '01 // LEVEL −3.65M · DOUBLE HEIGHT', 'Living & courtyard', 'Two storeys high, to the first-floor soffit · sunken courtyard behind the sliding glass · the entrance hall looks down from above'],
      [660, 795, '02 // LEVEL +0.45M · GROUND FLOOR', 'Reception & dining', 'The dining table behind the garden glass · the entrance hall across the void'],
      [840, 975, '03 // LEVEL +5.15M · FIRST FLOOR', 'The bedroom floor', 'Two of the four master bedrooms · dressing room and bathrooms between them'],
      [1020, 1155, '04 // LEVEL +9.35M · SECOND FLOOR', 'The roof terrace', '21 m of decking along the house · the studio and the office open onto it'],
      [1200, 1325, '05 // CUT B–B · STAIR CORE', 'The stair & lift', 'Three flights round the lift · 27 risers per storey · five levels joined']],
  },
  c: {
    total: 1250,
    desk: [HERO, { ...HERO, rect: PAN, lens: 12 },
      at([4.5, 8.9, 19.5, 14.0], 72, [11.6, 10.95], 18, CUT_B),
      at([2.2, 4.7, 17.6, 9.6], 74, [9.0, 6.75], 18, CUT_B),
      at([0.0, 0.0, 22.0, 5.4], 74, [11.0, 2.05], 18, CUT_B),
      at([-0.2, -4.3, 17.4, 1.8], 66, [8.6, -2.05], 24, CUT_B),
      HERO, HERO],
    phone: [HERO_P, { ...HERO_P, at: [0.5, 0.5], lens: 12 },
      at([9.0, 8.9, 16.0, 13.9], 70, [12.2, 10.95], 18, CUT_B),
      at([4.5, 4.9, 11.5, 9.5], 72, [8.2, 6.75], 18, CUT_B),
      at([14.5, 0.2, 21.5, 5.3], 72, [17.9, 2.05], 18, CUT_B),
      at([1.0, -4.0, 9.8, 0.6], 66, [5.4, -2.05], 24, CUT_B),
      PH_L, PH_R],
    track: [[40, 90, 0, 1], [90, 200, 1, 2], [280, 440, 2, 3], [520, 680, 3, 4], [760, 880, 4, 5], [940, 1050, 5, 6], [1060, 1160, 6, 7]],
    colour: [60, 200], flatAgain: 1010,
    stops: [155, 240, 480, 720, 905],
    names: ['Core', 'Second', 'First', 'Ground', 'Basement'],
    captions: [[45, 200, 'The cut moves back into the stair core, at the second floor.'], [285, 520, 'Scroll down is down · to the bedroom floor.'], [525, 760, 'Down again, to the ground floor.'],
      [765, 940, 'Down to the basement, below the street.'], [945, 1055, 'Back up, to the whole house.'], [1060, 1400, 'The same section, rendered in material and light.']],
    rooms: [[200, 280, 'LEVEL +9.35M // SECOND FLOOR', 'Studio & office', 'Photography studio to the street · office to the service street · the stair between them'],
      [440, 520, 'LEVEL +5.15M // FIRST FLOOR', 'The master bedroom', 'The street-side bedroom and its balcony · a second bedroom beyond the stair'],
      [680, 760, 'LEVEL +0.45M // GROUND FLOOR', 'Dewaniya & kitchen', 'The dewaniya by the street · clean and dirty kitchens beyond the stair'],
      [880, 940, 'LEVEL −3.65M // BASEMENT', 'Family dining', 'Open kitchen and dining · guest bedroom beyond the stair']],
  },
}[DIR];
const T = PLAN.total;
document.querySelector('.track').style.height = T + 'vh';

const smooth = (a, b, x) => { const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
function mix(A, B, t) {
  const ta = Math.tan(THREE.MathUtils.degToRad(A.lens / 2)), tb = Math.tan(THREE.MathUtils.degToRad(B.lens / 2));
  return {
    cx: lerp(A.cx, B.cx, t), cy: lerp(A.cy, B.cy, t), frameH: lerp(A.frameH, B.frameH, t),
    vp: A.vp.map((v, i) => lerp(v, B.vp[i], t)),
    lens: THREE.MathUtils.radToDeg(2 * Math.atan(lerp(ta, tb, t))),   // perspective grows evenly, not all at the start
    cut: lerp(A.cut, B.cut, t), fog: lerp(A.fog, B.fog, t),
  };
}
function stateAt(vh) {
  const list = (phone() ? PLAN.phone : PLAN.desk).map(E.resolve);
  let st = list[0];
  for (const [v0, v1, i, j] of PLAN.track) if (vh >= v0) st = mix(list[i], list[j], smooth(0, 1, (vh - v0) / (v1 - v0)));
  return st;
}
const colourAt = vh => (vh < PLAN.colour[0] ? -1000 : vh > PLAN.colour[1] ? 1000 : lerp(-12, 38.5, ease((vh - PLAN.colour[0]) / (PLAN.colour[1] - PLAN.colour[0]))));

// ---- what the page says as it goes ----
const capEl = document.getElementById('caption'), hudEl = document.getElementById('hud'), roomEl = document.getElementById('room');
const heroEl = document.querySelector('.hero'), fadeEls = document.querySelectorAll('.fade-on-scroll');
const cadKeyEl = document.getElementById('cad-key'), ckVpEl = document.getElementById('ck-vp');
const ckLblEl = document.getElementById('ck-lbl'), ckLensEl = document.getElementById('ck-lens');
const ckBtns = cadKeyEl ? Array.from(cadKeyEl.querySelectorAll('.ck-nav button')) : [];
ckBtns.forEach((btn, i) => { btn.innerHTML = `0${i + 1}<br>${PLAN.names[i]}`; });      // each direction names its own stops

let capNow = '', roomNow = '';
function words(vh, st, closing) {
  heroEl.style.opacity = 1 - smooth(2, 25, vh);
  heroEl.style.transform = `translateY(${-24 * smooth(2, 25, vh)}px)`;
  fadeEls.forEach(el => (el.style.opacity = (1 - smooth(2, 20, vh)) + (el.classList.contains('once') ? 0 : smooth(PLAN.flatAgain + 20, PLAN.flatAgain + 60, vh) * (1 - closing))));
  const c = PLAN.captions.find(([a, b]) => vh >= a && vh < b);
  const txt = c ? c[2] : '';
  if (txt !== capNow) { capNow = txt; capEl.classList.remove('show'); if (txt) requestAnimationFrame(() => { capEl.textContent = txt; capEl.classList.add('show'); }); }
  const rIdx = PLAN.rooms.findIndex(([a, b]) => vh >= a && vh < b);
  const r = rIdx >= 0 ? PLAN.rooms[rIdx] : null;
  const key = r ? r[3] : '';
  if (key !== roomNow) {
    roomNow = key; roomEl.classList.remove('show');
    if (r) setTimeout(() => { roomEl.innerHTML = `<span class="k mono">${r[2]}</span><b>${r[3]}</b><span class="m mono">${r[4]}</span>`; roomEl.classList.add('show'); }, FREEZE !== null ? 0 : 160);
  }
  const fmt = v => v.toFixed(2);
  const lensTxt = st.lens < 10 ? st.lens.toFixed(1) : Math.round(st.lens);
  const sec = st.cut < (CUT_A + CUT_B) / 2 ? 'B' : 'A';          // which of the two sections the cut is nearer to
  if (DIR === 'a') {
    hudEl.innerHTML = vh > PLAN.flatAgain + 30
      ? `SEC A–A // <b>1:100 MATERIAL SECTION</b>`
      : `SEC ${sec}–${sec} // LENS <b>${lensTxt}°</b> · CUT Z <b>${fmt(st.cut)}M</b>`;
  }
  if (DIR === 'c') {
    let lv = st.vp[1] - 1.6;
    lv = [-3.65, 0.45, 5.15, 9.35].find(L => Math.abs(lv - L) < 0.12) ?? lv;
    hudEl.innerHTML = vh < 170 || vh > PLAN.flatAgain - 20
      ? (vh > PLAN.flatAgain + 30 ? 'SEC A–A // <b>1:100 MATERIAL SECTION</b>' : 'SEC A–A // <b>SCALE 1:100</b>')
      : `LEVEL <b>${lv > 0.005 ? '+' + fmt(lv) : lv < -0.005 ? '−' + fmt(-lv) : '±0.00'}M</b> · CUT Z <b>${fmt(st.cut)}M</b>`;
  }
  if (ckLblEl && ckLensEl) {
    ckLblEl.textContent = `SEC ${sec}-${sec} // CUT Z ${fmt(st.cut)}M`;
    ckLensEl.textContent = `LENS ${lensTxt}°`;
  }
  if (ckBtns.length) {
    const activeStop = DIR === 'a' ? rIdx : (rIdx >= 0 ? rIdx + 1 : (vh >= 80 && vh < 200 ? 0 : -1));
    ckBtns.forEach((btn, i) => btn.classList.toggle('on', i === activeStop));
  }
  // the closing section takes over: the drawing's words step back
  for (const el of [capEl, hudEl, roomEl, cadKeyEl, document.querySelector('.dirs')]) if (el) el.style.visibility = closing > 0.98 ? 'hidden' : '';
  document.body.style.setProperty('--closing', closing.toFixed(3));
}

// ---- the loop ----
const track = document.querySelector('.track'), closingEl = document.getElementById('closing');
let vTarget = 0, vh = 0, built = false, last = performance.now(), dirty = true;
const FREEZE = Q.has('p') ? Number(Q.get('p')) * T : null;
const readScroll = () => { const max = track.offsetHeight - innerHeight; vTarget = max > 0 ? THREE.MathUtils.clamp(scrollY / max, 0, 1) * T : 0; };
window.__at = v => v / T * (track.offsetHeight - innerHeight);     // scroll position of a moment, for the recorder & radar buttons
addEventListener('scroll', () => { readScroll(); dirty = true; }, { passive: true });
addEventListener('resize', () => { E.resize(); readScroll(); dirty = true; });

// Interactive 3D radar room buttons
ckBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const idx = Number(btn.dataset.idx);
    const targetVh = PLAN.stops[idx];
    if (typeof targetVh === 'number') {
      window.scrollTo({ top: window.__at(targetVh), behavior: 'smooth' });
      dirty = true;
    }
  });
});

function getRadarKey(vh, closing) {
  if (phone() || !cadKeyEl || !ckVpEl || !built) return null;
  const a = smooth(45, 95, vh) * (1 - smooth(PLAN.flatAgain - 45, PLAN.flatAgain, vh)) * (1 - smooth(0.05, 0.45, closing));
  cadKeyEl.classList.toggle('show', a > 0.05);
  if (a <= 0.01) return null;
  const r = ckVpEl.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height, a };
}

let build = { reveal: 1000, gridA: 1, sweep: null };
window.__gaps = [];                                                // frames slower than 60 ms, with where on the journey they happened
function frame(now) {
  if (built && now - last > 60) window.__gaps.push([Math.round(vh), Math.round(now - last)]);
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (FREEZE !== null) vTarget = FREEZE;
  const k = FREEZE !== null ? 1 : 1 - Math.exp(-dt * 5.5);       // weighted: the camera catches up with the scroll
  const moving = Math.abs(vTarget - vh) > 1e-3;
  if (moving) vh += (vTarget - vh) * k; else vh = vTarget;
  const closing = THREE.MathUtils.clamp(1 - closingEl.getBoundingClientRect().top / innerHeight, 0, 1);
  if (moving || dirty || build.active) {
    dirty = false;
    const st = stateAt(vh), colourX = colourAt(vh);
    E.place({ ...st, reveal: build.reveal, colourX });
    // the drawing's notes belong to the flat drawing: there at the start, and again at the end
    const flat = (1 - smooth(20, 120, vh)) + smooth(PLAN.flatAgain, PLAN.flatAgain + 50, vh);
    const notesA = build.gridA * THREE.MathUtils.clamp(flat, 0, 1);
    const labelsA = notesA * (1 - smooth(-0.3, 0, st.cut));   // never on an elevation
    const pen = vh > PLAN.colour[0] && vh < PLAN.colour[1] ? 1 : 0;
    E.notes({ gridA: notesA, levelsA: notesA, labelsA: build.gridA * labelsA * smooth(23, 25, E.ppm), sweep: build.sweep, colourPen: pen });
    if (vh < 5 || vh > PLAN.flatAgain + 40) document.documentElement.style.setProperty('--m', E.ppm.toFixed(2) + 'px');   // one metre on the cut, for the bar scale
    const key = getRadarKey(vh, closing);
    E.render(key);
    if (built) words(vh, st, closing);
  } else if (built) words(vh, stateAt(vh), closing);
  requestAnimationFrame(frame);
}

// ---- loader, then the hero draws itself ----
const loader = document.getElementById('loader'), count = document.getElementById('count'), bar = document.getElementById('bar');
async function start() {
  document.documentElement.classList.add('locked');
  if (Q.has('skip') || FREEZE !== null) document.documentElement.classList.add('instant');
  const t0 = performance.now(), MIN = Q.has('skip') ? 0 : 1700;
  let ready = false;
  (function tick() {
    const u = Math.min(1, (performance.now() - t0) / MIN || 1);
    const lv = 13.55 * ease(u);
    count.textContent = lv < 0.005 ? '±0.00' : '+' + lv.toFixed(2);
    bar.style.transform = `scaleX(${ease(u)})`;
    if (u < 1 || !ready) requestAnimationFrame(tick);
  })();
  await document.fonts.ready;
  E.place({ ...stateAt(0), reveal: 1000, colourX: 1000 });
  E.buildSprites(E.ppm);
  E.place({ ...stateAt(0), reveal: 1000, colourX: 1000 });
  E.precompile();
  E.render();              // one frame with everything on, colour too, behind the loader, so no shader is built later
  E.place({ ...stateAt(0), reveal: 1000, colourX: -1000 });
  ready = true;
  const wait = Math.max(0, MIN - (performance.now() - t0));
  await new Promise(r => setTimeout(r, wait + (Q.has('skip') ? 0 : 250)));
  loader.classList.add('gone');

  if (Q.has('skip') || FREEZE !== null) {
    build = { reveal: 1000, gridA: 1, sweep: null, active: false };
    finish();
  } else {
    build = { reveal: [-12, -12, -12], gridA: 0, sweep: 1, active: true };
    const b0 = performance.now() + 300;
    (function grow(now) {
      const t = (now - b0) / 1000;
      const plot = delay => (t < delay ? -12 : lerp(-12, 38.5, ease(Math.min(1, (t - delay) / 1.7))));
      build.reveal = [plot(0), plot(0.45), plot(0.9)];
      build.sweep = t < 1.7 ? 1 : Math.max(0, 1 - (t - 1.7) / 0.3);
      build.gridA = smooth(1.9, 2.6, t);
      if (t > 2.0) document.body.classList.add('words-in');
      if (t < 2.9) requestAnimationFrame(grow);
      else { build = { reveal: 1000, gridA: 1, sweep: null, active: false }; dirty = true; finish(); }
    })(performance.now());
  }
  requestAnimationFrame(frame);
}
function finish() {
  document.body.classList.add('words-in', 'built');
  document.documentElement.classList.remove('locked');
  built = true; dirty = true;
  readScroll();
  if (Q.has('closing')) closingEl.scrollIntoView();     // for stills of the closing section
  window.__built = true;
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__ready = true; }));
}
start();
