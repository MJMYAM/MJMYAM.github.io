/* ديوان العطر — التطبيق */
(() => {
'use strict';

/* ───────── أدوات ───────── */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const AR = n => Number(n).toLocaleString('ar-EG');
const YR = n => n ? Number(n).toLocaleString('ar-EG', { useGrouping: false }) : '—';
const uniq = a => [...new Set(a)];
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0652\u0640]/g, '').toLowerCase()
  .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const hex2rgb = x => { if (x.length === 4) x = '#' + [...x.slice(1)].map(c => c + c).join(''); return [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
let uid = 0;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); };

const TIERS = ['المطلع', 'القلب', 'القرار'];
const TIER_SUB = ['النفحة الأولى', 'روح العطر', 'ما يبقى على الجلد'];
const GENDER = { m: 'رجالي', w: 'نسائي', u: 'للجنسين' };
const TYPE = { d: 'دار مصممين', n: 'دار نيش', a: 'دار عربية' };
const FAM = Object.fromEntries(Object.entries(FAMILIES).map(([k, [ar, c]]) => [k, { id: k, ar, c }]));

/* ───────── البيانات ───────── */
const NOTE = {};
for (const [en, [ar, fam]] of Object.entries(NOTES)) { const id = slug(en); NOTE[id] = { id, en, ar, fam, n: 0, t: [0, 0, 0] }; }
const P = PERFUMES_RAW.trim().split('\n').map((l, i) => {
  const f = l.split('|');
  const tiers = [f[5], f[6], f[7]].map(t => uniq(t.split(',').map(x => slug(x.trim()))));
  const [country, type] = BRANDS[f[1]] || ['', 'd'];
  return { i, id: slug(f[0] + '-' + f[1]), name: f[0], brand: f[1], year: +f[2] || null, g: f[3],
    perfumers: f[4] ? f[4].split('،').map(s => s.trim()).filter(Boolean) : [], tiers, all: uniq(tiers.flat()),
    compare: f[8] || null, country, type };
});
const PID = Object.fromEntries(P.map(p => [p.id, p]));
const PNAME = Object.fromEntries(P.map(p => [p.name, p]));
P.forEach(p => { p.all.forEach(n => NOTE[n].n++); p.tiers.forEach((t, ti) => t.forEach(n => NOTE[n].t[ti]++)); });
const NOTE_LIST = Object.values(NOTE).filter(n => n.n > 0);
const BRAND_LIST = uniq(P.map(p => p.brand)).sort();
const IDF = Object.fromEntries(NOTE_LIST.map(n => [n.id, Math.log(1 + P.length / n.n)]));

P.forEach(p => {
  const w = {};
  p.tiers.forEach((t, ti) => t.forEach(n => { const f = NOTE[n].fam; w[f] = (w[f] || 0) + [1, 1.15, 1.3][ti]; }));
  const max = Math.max(...Object.values(w));
  p.acc = Object.entries(w).map(([f, v]) => ({ f, v: Math.round(v / max * 100) })).sort((a, b) => b.v - a.v);
  p.accV = w;
  const nv = {}; p.tiers.forEach((t, ti) => t.forEach(n => { nv[n] = Math.max(nv[n] || 0, [1, 1.1, 1.2][ti] * IDF[n]); }));
  p.nv = nv;
  p.color = FAM[p.acc[0].f].c;
  p.q = norm([p.name, p.brand, p.perfumers.join(' '), ...p.all.map(n => NOTE[n].ar + ' ' + NOTE[n].en)].join(' '));
});
const cos = (a, b) => { let d = 0, x = 0, y = 0; for (const k in a) { x += a[k] * a[k]; if (b[k]) d += a[k] * b[k]; } for (const k in b) y += b[k] * b[k]; return d / (Math.sqrt(x * y) || 1); };
const simCache = {};
function similarTo(p) {
  if (simCache[p.id]) return simCache[p.id];
  return simCache[p.id] = P.filter(q => q !== p).map(q => ({ p: q, s: .65 * cos(p.nv, q.nv) + .35 * cos(p.accV, q.accV) })).sort((a, b) => b.s - a.s);
}
const simScore = (a, b) => .65 * cos(a.nv, b.nv) + .35 * cos(a.accV, b.accV);

/* ───────── الطبقات ───────── */
const PAIR = {};
const pair = (a, b, v, txt) => { PAIR[a + '|' + b] = PAIR[b + '|' + a] = { v, txt }; };
pair('citrus', 'woody', .9, 'إشراقة الحمضيات فوق دفء الخشب'); pair('citrus', 'gourmand', .8, 'حموضة تقطع حلاوة الحلوى');
pair('citrus', 'musky', .7, 'نضارة نظيفة على بشرة مسكية'); pair('citrus', 'aromatic', .75, 'انتعاش عشبي حمضي');
pair('citrus', 'amber', .7, 'ضوء حمضي على عنبر دافئ'); pair('citrus', 'aquatic', .8, 'نسيم بحري مشرق');
pair('floral', 'woody', .8, 'زهرٌ يتّكئ على خشب'); pair('floral', 'musky', .8, 'زهور على مسك ناعم');
pair('floral', 'oud', .95, 'الورد والعود: ثنائي الشرق الخالد'); pair('floral', 'amber', .75, 'زهر في حضن العنبر');
pair('floral', 'spicy', .6, 'زهر تشعله التوابل'); pair('white', 'gourmand', .75, 'زهور بيضاء بلمسة حلوى');
pair('white', 'woody', .65, 'ياسمين على خشب صندل'); pair('white', 'amber', .7, 'زهور بيضاء دافئة');
pair('white', 'musky', .7, 'بياض ناعم مسكي'); pair('fruity', 'musky', .65, 'فاكهة طرية على مسك');
pair('fruity', 'gourmand', .6, 'فاكهة مُحلّاة'); pair('fruity', 'woody', .55, 'فاكهة على قاعدة خشبية');
pair('fruity', 'floral', .6, 'باقة فاكهية زهرية'); pair('spicy', 'gourmand', .9, 'توابل دافئة مع فانيليا');
pair('spicy', 'amber', .85, 'توابل وعنبر: دفء شرقي'); pair('spicy', 'woody', .75, 'خشب متبّل');
pair('spicy', 'citrus', .6, 'توابل منعشة'); pair('woody', 'amber', .8, 'خشب عنبري عميق');
pair('woody', 'leather', .75, 'جلد على خشب'); pair('woody', 'aromatic', .8, 'خشب وأعشاب: أناقة كلاسيكية');
pair('amber', 'gourmand', .7, 'عنبر حلو مخملي'); pair('oud', 'amber', .9, 'عود وعنبر: فخامة شرقية');
pair('oud', 'spicy', .85, 'عود متبّل بالزعفران والهيل'); pair('oud', 'smoky', .8, 'عود وبخور'); pair('oud', 'woody', .7, 'أخشاب ثمينة');
pair('oud', 'gourmand', .7, 'عود محلّى'); pair('oud', 'musky', .75, 'عود ومسك: توقيع المجالس');
pair('smoky', 'gourmand', .8, 'تبغ وفانيليا'); pair('smoky', 'woody', .75, 'دخان على خشب'); pair('smoky', 'amber', .8, 'بخور وعنبر');
pair('leather', 'smoky', .7, 'جلد مدخّن'); pair('leather', 'spicy', .65, 'جلد متبّل'); pair('leather', 'floral', .55, 'جلد مزهر');
pair('aquatic', 'woody', .7, 'بحر وخشب طافٍ'); pair('aquatic', 'aromatic', .7, 'نسيم عشبي');
pair('aromatic', 'amber', .6, 'فوجير دافئ'); pair('aromatic', 'gourmand', .55, 'خزامى وفانيليا');
pair('green', 'citrus', .7, 'خضرة حمضية'); pair('green', 'floral', .65, 'حديقة بعد المطر'); pair('green', 'woody', .6, 'غابة خضراء');
pair('powdery', 'musky', .85, 'بودرة ومسك: نعومة الجلد'); pair('powdery', 'floral', .75, 'زهر بودري');
pair('powdery', 'gourmand', .6, 'حلوى بودرية'); pair('powdery', 'woody', .6, 'سوسن على خشب');
pair('aquatic', 'gourmand', -.45, 'بحر وحلوى لا يلتقيان بسهولة'); pair('aquatic', 'oud', -.5, 'البحر يطفئ العود');
pair('aquatic', 'leather', -.3, 'ماء وجلد متنافران'); pair('aquatic', 'smoky', -.3, 'دخان يعكّر البحر');
pair('green', 'gourmand', -.15, 'خضرة وحلوى متباعدان'); pair('fruity', 'leather', -.2, 'فاكهة وجلد متنافران');
pair('fruity', 'oud', .15, 'فاكهة على عود');
const HEAVY = { oud: 1.3, amber: 1.1, gourmand: 1, leather: 1.1, smoky: 1, woody: .7, spicy: .5, musky: .3 };

function layer(a, b) {
  const A = a.acc.slice(0, 5), B = b.acc.slice(0, 5);
  let num = 0, den = 0, best = null;
  for (const x of A) for (const y of B) {
    const w = x.v * y.v; let c;
    if (x.f === y.f) c = { v: .35, txt: 'تقوية لعائلة ' + FAM[x.f].ar };
    else c = PAIR[x.f + '|' + y.f] || (x.f === 'musky' || y.f === 'musky' ? { v: .5, txt: 'المسك يربط بين العائلات' } : { v: .2, txt: FAM[x.f].ar + ' مع ' + FAM[y.f].ar });
    num += w * c.v; den += w;
    const contrib = w * c.v; if (!best || contrib > best.c) best = { c: contrib, txt: c.txt, a: x.f, b: y.f };
  }
  const sim = simScore(a, b);
  let s = Math.round(Math.max(5, Math.min(98, 40 + (num / den) * 78)));
  let note = '';
  if (sim > .72) { s = Math.min(s, 52); note = 'العطران متقاربان جدًا، فدمجهما يكثّف الرائحة ولا يضيف إليها جديدًا.'; }
  const label = s >= 82 ? 'ثنائي استثنائي' : s >= 72 ? 'انسجام كلاسيكي' : s >= 60 ? 'تجربة موفّقة' : s >= 48 ? 'مزيج جريء' : 'غير متناغم';
  const weight = p => p.acc.reduce((t, x) => t + x.v * (HEAVY[x.f] || 0), 0) + p.tiers[2].length * 8;
  const [first, second] = weight(a) >= weight(b) ? [a, b] : [b, a];
  return { s, label, best, note, first, second, shared: a.all.filter(n => b.all.includes(n)) };
}
const layerCache = {};
function bestPartners(p) {
  if (layerCache[p.id]) return layerCache[p.id];
  return layerCache[p.id] = P.filter(q => q !== p && simScore(p, q) < .55).map(q => ({ p: q, r: layer(p, q) })).sort((x, y) => y.r.s - x.r.s);
}

/* ───────── الحالة المحفوظة ───────── */
const store = Object.assign({ owned: [], tried: [], want: [], rate: {}, memo: {}, elo: {}, cmp: {}, name: '' }, JSON.parse(localStorage.getItem('diwan') || '{}'));
const save = () => localStorage.setItem('diwan', JSON.stringify(store));
const has = (list, id) => store[list].includes(id);
const toggle = (list, id) => { const a = store[list]; const i = a.indexOf(id); i < 0 ? a.unshift(id) : a.splice(i, 1); save(); return i < 0; };

/* ───────── الزجاجة ───────── */
const SHAPES = [
  { body: 'M26 58h48a8 8 0 0 1 8 8v80a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8V66a8 8 0 0 1 8-8z', neck: [42, 47, 16, 13], cap: 'M37 15h26a3 3 0 0 1 3 3v29H34V18a3 3 0 0 1 3-3z', lab: [30, 100, 40, 26] },
  { body: 'M50 70a41 41 0 1 1 0 82a41 41 0 1 1 0-82z', neck: [43, 56, 14, 17], cap: 'M50 22a18 18 0 1 1 0 36a18 18 0 1 1 0-36z', lab: [33, 104, 34, 20] },
  { body: 'M39 46h22a9 9 0 0 1 9 9v90a9 9 0 0 1-9 9H39a9 9 0 0 1-9-9V55a9 9 0 0 1 9-9z', neck: [44, 37, 12, 11], cap: 'M50 3a12 12 0 0 1 12 12v24H38V15A12 12 0 0 1 50 3z', lab: [35, 96, 30, 30] },
  { body: 'M33 60h34l15 15v64l-15 15H33l-15-15V75z', neck: [43, 49, 14, 13], cap: 'M39 16h22l9 11v17l-8 7H38l-8-7V27z', lab: [31, 98, 38, 24] },
  { body: 'M18 64h64a3 3 0 0 1 3 3v84a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V67a3 3 0 0 1 3-3z', neck: [40, 55, 20, 11], cap: 'M30 22h40a2 2 0 0 1 2 2v33H28V24a2 2 0 0 1 2-2z', lab: [27, 98, 46, 22] },
  { body: 'M26 154a4 4 0 0 1-4-4V98a28 28 0 0 1 56 0v52a4 4 0 0 1-4 4z', neck: [43, 58, 14, 14], cap: 'M36 62V42a14 14 0 0 1 28 0v20z', lab: [32, 108, 36, 24] },
];
const CAPS = [['#f6e2a8', '#b38a3e', '#7a5a22'], ['#3a332d', '#141110', '#000000'], ['#f2f2f2', '#a9a9a9', '#6d6d6d'], ['#a06a3f', '#5b3820', '#2e1b0f'], ['#f7f0e1', '#d7c8aa', '#a8987a']];
function bottle(p, cls = 'bottle') {
  const k = hash(p.id), sh = SHAPES[(k >>> 3) % SHAPES.length], cap = CAPS[(k >>> 7) % CAPS.length];
  const a = FAM[p.acc[0].f].c, b = FAM[(p.acc[1] || p.acc[0]).f].c;
  const id = 'b' + (++uid), lvl = 74 + (k % 20);
  const [nx, ny, nw, nh] = sh.neck, [lx, ly, lw, lhh] = sh.lab;
  const ini = p.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '·';
  return `<svg class="${cls}" viewBox="0 0 100 160" aria-hidden="true">
<defs>
<linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(a, '#ffffff', .22)}" stop-opacity=".92"/><stop offset="1" stop-color="${mix(b, '#2a1a0a', .28)}" stop-opacity=".97"/></linearGradient>
<linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".35" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient>
<linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cap[0]}"/><stop offset=".55" stop-color="${cap[1]}"/><stop offset="1" stop-color="${cap[2]}"/></linearGradient>
<clipPath id="${id}k"><path d="${sh.body}"/></clipPath>
</defs>
<rect x="${nx}" y="${ny}" width="${nw}" height="${nh}" fill="url(#${id}g)" stroke="rgba(255,255,255,.35)" stroke-width=".8"/>
<g clip-path="url(#${id}k)"><rect x="0" y="${lvl}" width="100" height="100" fill="url(#${id}l)"/><rect x="0" y="${lvl}" width="100" height="1.4" fill="#fff" opacity=".35"/></g>
<path d="${sh.body}" fill="url(#${id}g)" stroke="rgba(255,255,255,.5)" stroke-width="1.6"/>
<rect x="${lx}" y="${ly}" width="${lw}" height="${lhh}" rx="1.5" fill="rgba(250,244,232,.86)"/>
<rect x="${lx + 2.5}" y="${ly + 2.5}" width="${lw - 5}" height="${lhh - 5}" rx="1" fill="none" stroke="${cap[1]}" stroke-width=".5" opacity=".8"/>
<text x="50" y="${ly + lhh / 2 + 3.6}" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic" font-size="10" fill="#3a2c1a">${esc(ini)}</text>
<path d="${sh.cap}" fill="url(#${id}c)"/>
<path d="${sh.cap}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width=".7"/>
<ellipse cx="34" cy="${ly - 10}" rx="2.2" ry="14" fill="#fff" opacity=".22"/>
</svg>`;
}

/* ───────── مكوّنات الواجهة ───────── */
const famDot = f => `<span class="dot" style="background:${FAM[f].c}"></span>`;
const dotIn = (f, z = 8) => `<span style="display:inline-block;width:${z}px;height:${z}px;border-radius:50%;margin-inline-end:7px;vertical-align:middle;background:${FAM[f].c}"></span>`;
const noteChip = (n, extra = '') => `<a class="chip" href="#/note/${n}">${famDot(NOTE[n].fam)}${esc(NOTE[n].ar)}${extra}</a>`;
const strip = p => `<div class="strip">${p.acc.slice(0, 4).map(a => `<i style="flex:${a.v};background:${FAM[a.f].c}"></i>`).join('')}</div>`;
function card(p, o = {}) {
  return `<a class="card" href="#/p/${p.id}" style="--accent:${p.color}">
${o.pct != null ? `<span class="pct">${o.pct}</span>` : ''}${has('owned', p.id) ? '<span class="mine" title="في رفّك">✓</span>' : ''}
<div class="card-arch">${bottle(p)}</div>
<div class="card-meta"><div class="n">${esc(p.name)}</div><div class="b">${esc(p.brand)} · ${YR(p.year)}</div>${strip(p)}${o.sub ? `<div class="mute small" style="margin-top:8px">${o.sub}</div>` : ''}</div></a>`;
}
const pct = s => AR(Math.round(s * 100)) + '٪';
const empty = (t, s, cta = '') => `<div class="empty"><b>${t}</b>${s}${cta ? `<div style="margin-top:18px">${cta}</div>` : ''}</div>`;

function stage(p, big = false) {
  const rings = [
    { rx: 42, ry: 41, slots: [200, 236, 270, 304, 340, 163, 17] },
    { rx: 36, ry: 29, slots: [196, 242, 298, 344, 156, 24] },
    { rx: 28, ry: 18, slots: [180, 0, 148, 32] },
  ];
  const chips = [];
  p.tiers.forEach((t, ti) => t.slice(0, rings[ti].slots.length).forEach((n, j) => {
    const a = rings[ti].slots[j] * Math.PI / 180;
    chips.push(`<a class="floating-note" href="#/note/${n}" style="left:${50 + rings[ti].rx * Math.cos(a)}%;top:${50 + rings[ti].ry * Math.sin(a)}%;transition-delay:${(chips.length * 40)}ms" title="${TIERS[ti]}">${dotIn(NOTE[n].fam, 7)}${esc(NOTE[n].ar)}</a>`);
  }));
  return `<div class="stage" style="--accent:${p.color}">
<div class="stage-arch"></div>
<div class="orbit"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${rings.map((r, i) => `<ellipse cx="50" cy="50" rx="${r.rx}" ry="${r.ry}" vector-effect="non-scaling-stroke" ${i === 0 ? 'opacity=".55"' : ''}/>`).join('')}
${rings.map((r, i) => `<circle r=".8" fill="var(--gold)"><animateMotion dur="${18 + i * 7}s" repeatCount="indefinite" path="M${50 - r.rx} 50a${r.rx} ${r.ry} 0 1 0 ${r.rx * 2} 0a${r.rx} ${r.ry} 0 1 0 -${r.rx * 2} 0"/></circle>`).join('')}</svg></div>
<div class="stage-bottle">${bottle(p, 'bottle')}</div>
<div class="notes-layer">${chips.join('')}</div>
${big ? '' : `<div class="stage-cap"><a href="#/p/${p.id}"><div class="n">${esc(p.name)}</div><div class="b">${esc(p.brand)}</div></a></div>`}
</div>`;
}

function poem(p) {
  return `<div class="poem">${p.tiers.map((t, ti) => `<div class="bayt" data-tier="${ti}"><div class="bayt-l"><b>${TIERS[ti]}</b><span>${TIER_SUB[ti]}</span></div>
<div class="bayt-r"><div class="chips">${t.map(n => noteChip(n)).join('')}</div></div></div>`).join('')}</div>`;
}

function wheel(on = []) {
  const keys = Object.keys(FAM), N = keys.length, cx = 200, cy = 200, R = 192, r = 102;
  const pt = (rad, ang) => [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)];
  const segs = keys.map((k, i) => {
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / N + .012, a1 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / N - .012, am = (a0 + a1) / 2;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0), [tx, ty] = pt((R + r) / 2, am);
    const words = FAM[k].ar.split(' ');
    const dark = ['oud', 'leather', 'woody', 'smoky', 'spicy'].includes(k);
    return `<path d="M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 0 0 ${x3} ${y3}Z" fill="${FAM[k].c}" data-fam="${k}" class="${on.includes(k) ? 'on' : ''}" tabindex="0" role="button" aria-label="${FAM[k].ar}"/>
<text x="${tx}" y="${ty - (words.length - 1) * 7 + 4}" text-anchor="middle" style="fill:${dark ? '#f6ecdc' : '#1b140c'}">${words.map((w, j) => `<tspan x="${tx}" dy="${j ? 14 : 0}">${esc(w)}</tspan>`).join('')}</text>`;
  }).join('');
  return `<svg class="wheel ${on.length ? 'dim' : ''}" viewBox="0 0 400 400" role="group" aria-label="عجلة العائلات العطرية">${segs}
<circle cx="200" cy="200" r="${r - 8}" fill="none" stroke="var(--line2)"/>
<text class="center" x="200" y="196" text-anchor="middle">عجلة</text><text class="center" x="200" y="226" text-anchor="middle">العائلات</text></svg>`;
}

/* منتقي العطور والمكوّنات */
function picker({ placeholder, search, onPick, value = '' }) {
  const el = h(`<div class="picker"><div class="picker-in"><input class="field" type="search" placeholder="${esc(placeholder)}" value="${esc(value)}" autocomplete="off"></div><div class="picker-list" hidden></div></div>`);
  const inp = $('input', el), list = $('.picker-list', el);
  let items = [], act = 0;
  const draw = () => {
    items = search(norm(inp.value.trim())).slice(0, 12);
    list.hidden = !items.length || document.activeElement !== inp;
    list.innerHTML = items.map((it, i) => `<button type="button" class="${i === act ? 'act' : ''}" data-i="${i}">${it.html}</button>`).join('');
  };
  inp.addEventListener('input', () => { act = 0; draw(); });
  inp.addEventListener('focus', draw);
  inp.addEventListener('blur', () => setTimeout(() => list.hidden = true, 160));
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { act = Math.min(act + 1, items.length - 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { act = Math.max(act - 1, 0); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && items[act]) { onPick(items[act].v); inp.value = ''; list.hidden = true; e.preventDefault(); }
  });
  list.addEventListener('mousedown', e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); onPick(items[+b.dataset.i].v); inp.value = ''; list.hidden = true; } });
  return el;
}
const searchPerfumes = (q, exclude = []) => (q ? P.filter(p => norm(p.name + ' ' + p.brand).includes(q)) : P.slice().sort((a, b) => b.year - a.year))
  .filter(p => !exclude.includes(p.id)).map(p => ({ v: p, html: `<span class="l">${esc(p.name)}</span><span class="s">${esc(p.brand)} · ${YR(p.year)}</span>` }));
const searchNotes = (q, exclude = []) => (q ? NOTE_LIST.filter(n => norm(n.ar + ' ' + n.en).includes(q)) : NOTE_LIST.slice().sort((a, b) => b.n - a.n))
  .filter(n => !exclude.includes(n.id)).map(n => ({ v: n, html: `<span>${dotIn(n.fam, 9)}${esc(n.ar)} <span class="latin mute">${esc(n.en)}</span></span><span class="s">${AR(n.n)}</span>` }));
const chosen = p => `<div class="chosen" style="--accent:${p.color}">${bottle(p)}<div><a href="#/p/${p.id}" class="n">${esc(p.name)}</a><div class="b">${esc(p.brand)} · ${YR(p.year)}</div></div><button class="x" data-clear aria-label="إزالة">×</button></div>`;

/* ───────── الصفحات ───────── */
const main = $('#main');
let timers = [];
const every = (fn, ms) => timers.push(setInterval(fn, ms));
const page = html => { main.innerHTML = `<div class="page">${html}</div>`; return main.firstElementChild; };
const head = (eyebrow, title, lede) => `<header class="page-head"><div class="eyebrow">${eyebrow}</div><h1 class="h-display">${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;
const FEATURED = ['baccarat-rouge-540-maison-francis-kurkdjian', 'oud-wood-tom-ford', 'khamrah-lattafa', 'aventus-creed', 'delina-parfums-de-marly', 'interlude-man-amouage', 'santal-33-le-labo', 'libre-yves-saint-laurent'].map(id => PID[id]).filter(Boolean);

function home() {
  const el = page(`
<section class="hero">
  <div>
    <div class="eyebrow">مدخل · ١</div>
    <h1 class="h-display gold-text">للعطرِ ديوان</h1>
    <p class="verse">اقرأ العطر كما تُقرأ القصيدة:<br><b>مطلعٌ</b> يلفت، و<b>قلبٌ</b> يبوح، و<b>قرارٌ</b> يبقى.</p>
    <p class="lede">${AR(P.length)} عطرًا من أشهر دور العالم والشرق، مفكّكةً إلى ${AR(NOTE_LIST.length)} مكوّنًا. اعرف ما يشبه عطرك، وما يتناغم معه، وابنِ رفّك الخاص.</p>
    <div class="hero-cta"><a class="btn btn-gold" href="#/explore">ابدأ الاستكشاف <svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></a><a class="btn" href="#/compose">ابنِ هرمك العطري</a></div>
    <div class="hero-search" data-open-search role="button" tabindex="0"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg><span>جرّب: «عود»، «Aventus»، «زعفران»…</span><kbd>/</kbd></div>
    <div class="stats">
      <div class="stat"><b>${P.length}</b><span>عطرًا</span></div>
      <div class="stat"><b>${NOTE_LIST.length}</b><span>مكوّنًا</span></div>
      <div class="stat"><b>${BRAND_LIST.length}</b><span>دارًا</span></div>
      <div class="stat"><b>${Object.keys(FAM).length}</b><span>عائلة</span></div>
    </div>
  </div>
  <div><div id="heroStage"></div><div class="stage-dots" id="heroDots">${FEATURED.map((_, i) => `<button aria-label="العطر ${AR(i + 1)}" data-i="${i}"></button>`).join('')}</div>
  <p class="mute small" style="text-align:center;margin-top:10px">المدار الخارجي للمطلع، والأوسط للقلب، والأقرب إلى الزجاجة للقرار.</p></div>
</section>

<section class="sec">
  <div class="sec-head"><div><div class="eyebrow">الأبواب</div><h2 class="h-sec">ماذا في الديوان؟</h2></div></div>
  <div class="chapters">
    <a class="chapter wide" href="#/about"><span class="k">❦</span><h3>العطر قصيدة من ثلاثة أبيات</h3><p>بدل «الهرم العطري» نقرأ العطر كقصيدة: <b>المطلع</b> نفحاته الأولى التي تتبخر سريعًا، و<b>القلب</b> روحه التي تظهر بعد دقائق، و<b>القرار</b> ما يبقى على الجلد لساعات.</p><span class="go">عن الديوان ←</span></a>
    <a class="chapter" href="#/explore"><span class="k">١</span><h3>اكتشف</h3><p>تصفّح العطور حسب العائلة والجنس والدار والحقبة.</p><span class="go">ادخل ←</span></a>
    <a class="chapter" href="#/notes"><span class="k">٢</span><h3>مكتبة المكوّنات</h3><p>كل مكوّن، وما يتآلف معه، والعطور التي بُنيت عليه.</p><span class="go">ادخل ←</span></a>
    <a class="chapter" href="#/similar"><span class="k">٣</span><h3>يُشبهه</h3><p>اختر عطرًا تحبه، ونريك أقرب أقاربه في الرائحة بنسبة تشابه.</p><span class="go">ادخل ←</span></a>
    <a class="chapter" href="#/layering"><span class="k">٤</span><h3>الطبقات</h3><p>ضع عطرين معًا واعرف هل يتناغمان، وأيهما يُرشّ أولًا.</p><span class="go">ادخل ←</span></a>
    <a class="chapter" href="#/compose"><span class="k">٥</span><h3>ابنِ هرمك</h3><p>اختر مطلعًا وقلبًا وقرارًا، ونجد أقرب العطور لفكرتك.</p><span class="go">ادخل ←</span></a>
    <a class="chapter" href="#/shelf"><span class="k">٦</span><h3>رفّي</h3><p>احفظ ما تملك وما جرّبت وما تتمنى، وشارك رفّك برابط.</p><span class="go">ادخل ←</span></a>
    <a class="chapter span2" href="#/rank"><span class="k">٧</span><h3>ترتيبي</h3><p>رتّب مجموعتك بمبارزات ثنائية: عطر أمام عطر حتى يتبيّن الأحب.</p><span class="go">ادخل ←</span></a>
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div><div class="eyebrow">مختارات</div><h2 class="h-sec">أيقونات لا تغيب</h2></div><a class="btn btn-sm" href="#/explore">كل العطور</a></div>
  <div class="hscroll">${['chanel-no-5-chanel', 'shalimar-guerlain', 'aventus-creed', 'baccarat-rouge-540-maison-francis-kurkdjian', 'tobacco-vanille-tom-ford', 'acqua-di-gio-giorgio-armani', 'angel-mugler', 'portrait-of-a-lady-frederic-malle', 'terre-dhermes-hermes', 'black-orchid-tom-ford'].map(id => PID[id] && card(PID[id])).join('')}</div>
</section>

<section class="sec">
  <div class="wheel-wrap">
    <div id="homeWheel">${wheel()}</div>
    <div>
      <div class="eyebrow">العائلات</div>
      <h2 class="h-sec">ست عشرة عائلة، ولكل عطر نَسَب</h2>
      <p class="lede">نحسب «نَسَب» كل عطر من مكوّناته: كم فيه من الحمضيات والزهر والخشب والعنبر والعود. اضغط عائلة لترى عطورها.</p>
      <div class="chips" style="margin-top:20px">${Object.values(FAM).map(f => `<a class="chip" href="#/explore?acc=${f.id}">${famDot(f.id)}${f.ar}</a>`).join('')}</div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div><div class="eyebrow">من الشرق</div><h2 class="h-sec">دور عربية</h2></div><a class="btn btn-sm" href="#/explore?type=a">كل الدور العربية</a></div>
  <div class="hscroll">${P.filter(p => p.type === 'a' || p.brand === 'Amouage').map(p => card(p)).join('')}</div>
</section>`);
  let i = 0;
  const show = n => {
    i = (n + FEATURED.length) % FEATURED.length;
    const box = $('#heroStage', el); if (!box) return;
    const old = box.firstElementChild;
    const go = () => { box.innerHTML = stage(FEATURED[i]); $$('#heroDots button', el).forEach((b, j) => b.classList.toggle('on', j === i)); };
    if (old) { $$('.floating-note,.stage-bottle', old).forEach(x => x.classList.add('out')); setTimeout(go, 450); } else go();
  };
  show(0);
  every(() => show(i + 1), 6500);
  $('#heroDots', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.i); });
  $('#homeWheel', el).addEventListener('click', e => { const s = e.target.closest('[data-fam]'); if (s) location.hash = '#/explore?acc=' + s.dataset.fam; });
}

/* اكتشف */
const DECADES = [['old', 'قبل ١٩٩٠', y => y < 1990], ['90', 'التسعينيات', y => y >= 1990 && y < 2000], ['00', 'الألفينيات', y => y >= 2000 && y < 2010], ['10', 'العقد الثاني', y => y >= 2010 && y < 2020], ['20', 'العشرينيات', y => y >= 2020]];
const SORTS = { new: ['الأحدث', (a, b) => b.year - a.year], old: ['الأقدم', (a, b) => a.year - b.year], az: ['أبجديًا', (a, b) => a.name.localeCompare(b.name)], house: ['حسب الدار', (a, b) => a.brand.localeCompare(b.brand) || b.year - a.year] };
function explore(_, q) {
  const st = { q: q.get('q') || '', g: (q.get('g') || '').split(',').filter(Boolean), type: (q.get('type') || '').split(',').filter(Boolean),
    acc: (q.get('acc') || '').split(',').filter(Boolean), dec: (q.get('dec') || '').split(',').filter(Boolean), brand: q.get('brand') || '', sort: q.get('sort') || 'new' };
  const el = page(`${head('اكتشف · ١', 'خزانة العطور', 'صفِّ بالعائلة والجنس والدار والحقبة. كل بطاقة تحمل شريطًا صغيرًا بألوان أبرز عائلاتها.')}
<div class="explore">
  <aside class="filters" id="filters">
    <div class="f-group"><h4>بحث</h4><input class="field" id="fq" type="search" placeholder="اسم، دار، أو مكوّن" value="${esc(st.q)}"></div>
    <div class="f-group"><h4>لمن</h4><div class="chips" data-k="g">${Object.entries(GENDER).map(([k, v]) => `<button class="chip" data-v="${k}">${v}</button>`).join('')}</div></div>
    <div class="f-group"><h4>نوع الدار</h4><div class="chips" data-k="type">${Object.entries(TYPE).map(([k, v]) => `<button class="chip" data-v="${k}">${v}</button>`).join('')}</div></div>
    <div class="f-group"><h4>العائلة (تحوي كل ما تختار)</h4><div class="chips" data-k="acc">${Object.values(FAM).map(f => `<button class="chip" data-v="${f.id}">${famDot(f.id)}${f.ar}</button>`).join('')}</div></div>
    <div class="f-group"><h4>الحقبة</h4><div class="chips" data-k="dec">${DECADES.map(([k, v]) => `<button class="chip" data-v="${k}">${v}</button>`).join('')}</div></div>
    <div class="f-group"><h4>الدار</h4><select class="field" id="fbrand"><option value="">كل الدور</option>${BRAND_LIST.map(b => `<option ${b === st.brand ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>
  </aside>
  <section>
    <div class="toolbar"><div><span class="count" id="cnt"></span> <span class="mute">عطرًا</span></div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn btn-sm filter-toggle" id="ftog">التصفية</button><button class="btn btn-sm" id="freset">مسح التصفية</button>
      <select class="field" id="fsort" style="width:auto;padding:9px 40px 9px 16px">${Object.entries(SORTS).map(([k, [v]]) => `<option value="${k}" ${k === st.sort ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
    <div class="grid" id="res"></div>
  </section>
</div>`);
  const sync = () => {
    $$('.chips[data-k]', el).forEach(c => $$('button', c).forEach(b => b.classList.toggle('on', st[c.dataset.k].includes(b.dataset.v))));
    const qq = norm(st.q.trim());
    const res = P.filter(p => (!qq || p.q.includes(qq)) && (!st.g.length || st.g.includes(p.g)) && (!st.type.length || st.type.includes(p.type))
      && st.acc.every(f => (p.acc.find(a => a.f === f) || { v: 0 }).v >= 30) && (!st.dec.length || st.dec.some(d => DECADES.find(x => x[0] === d)[2](p.year)))
      && (!st.brand || p.brand === st.brand)).sort(SORTS[st.sort][1]);
    $('#cnt', el).textContent = AR(res.length);
    $('#res', el).innerHTML = res.length ? res.map(p => card(p)).join('') : empty('لا شيء هنا', 'جرّب أن تخفف التصفية أو تبحث بكلمة أخرى.');
    const params = new URLSearchParams();
    for (const k of ['g', 'type', 'acc', 'dec']) if (st[k].length) params.set(k, st[k].join(','));
    if (st.q) params.set('q', st.q); if (st.brand) params.set('brand', st.brand); if (st.sort !== 'new') params.set('sort', st.sort);
    history.replaceState(null, '', '#/explore' + (params.toString() ? '?' + params : ''));
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('.chips[data-k] button'); if (!b) return;
    const arr = st[b.parentElement.dataset.k], i = arr.indexOf(b.dataset.v); i < 0 ? arr.push(b.dataset.v) : arr.splice(i, 1); sync();
  });
  $('#fq', el).addEventListener('input', e => { st.q = e.target.value; sync(); });
  $('#fbrand', el).addEventListener('change', e => { st.brand = e.target.value; sync(); });
  $('#fsort', el).addEventListener('change', e => { st.sort = e.target.value; sync(); });
  $('#freset', el).addEventListener('click', () => { Object.assign(st, { q: '', g: [], type: [], acc: [], dec: [], brand: '' }); $('#fq', el).value = ''; $('#fbrand', el).value = ''; sync(); });
  $('#ftog', el).addEventListener('click', () => $('#filters', el).classList.toggle('open'));
  sync();
}

/* صفحة العطر */
const ICON = {
  own: '<svg viewBox="0 0 24 24"><path d="M9 3h6v3l2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8l2-2z"/></svg>',
  tried: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>',
  want: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
};
function perfume([id]) {
  const p = PID[id]; if (!p) return notFound();
  const sims = similarTo(p).slice(0, 8), partners = bestPartners(p).slice(0, 4);
  const sameHouse = P.filter(q => q.brand === p.brand && q !== p);
  const cmp = p.compare && PNAME[p.compare], cmpBy = P.filter(q => q.compare === p.name);
  document.title = `${p.name} — ${p.brand} | ديوان العطر`;
  const el = page(`
<section class="pf-hero">
  <div>${stage(p, true)}</div>
  <div class="info">
    <div class="pf-house"><a href="#/explore?brand=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a></div>
    <h1 class="pf-name">${esc(p.name)}</h1>
    <div class="pf-meta"><span>${YR(p.year)}</span><span>${GENDER[p.g]}</span><span>${TYPE[p.type]}</span><span>${esc(p.country)}</span></div>
    ${p.perfumers.length ? `<p class="pf-perf">العطّار: <b>${p.perfumers.map(esc).join('، ')}</b></p>` : ''}
    ${cmp ? `<div class="compare-note"><span class="mute">يُقارن كثيرًا بـ</span> <a href="#/p/${cmp.id}">${esc(cmp.name)}</a> <span class="mute small">· ${esc(cmp.brand)}</span></div>` : ''}
    ${cmpBy.length ? `<div class="compare-note"><span class="mute">بدائل تُقارن به:</span> ${cmpBy.map(q => `<a href="#/p/${q.id}">${esc(q.name)}</a>`).join('<span class="mute">،</span> ')}</div>` : ''}
    <div class="shelf-actions">
      <button class="toggle" data-list="owned">${ICON.own}أملكه</button>
      <button class="toggle" data-list="tried">${ICON.tried}جرّبته</button>
      <button class="toggle" data-list="want">${ICON.want}أتمنّاه</button>
    </div>
    <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap" class="rate-row"><span class="mute small">تقييمي</span><div class="stars" id="stars">${[1, 2, 3, 4, 5].map(i => `<button data-r="${i}" aria-label="${AR(i)} من ٥">${ICON.star}</button>`).join('')}</div>
      <a class="btn btn-sm" href="#/layering/${p.id}">جرّبه في طبقات</a><a class="btn btn-sm" href="#/similar/${p.id}">ما يشبهه</a></div>
  </div>
</section>

<section class="sec" style="padding-top:40px">
  <div class="sec-head"><div><div class="eyebrow">القصيدة</div><h2 class="h-sec">أبيات ${esc(p.name)}</h2></div><p class="mute small" style="margin:0">اضغط مكوّنًا لترى كل العطور التي بُنيت عليه.</p></div>
  ${poem(p)}
</section>

<section class="sec" style="padding-top:48px"><div class="cols">
  <div class="panel"><h3>النَّسَب العطري</h3><p class="sub">العائلات الأبرز، محسوبة من المكوّنات ومواقعها في القصيدة.</p>
    ${p.acc.slice(0, 7).map((a, i) => `<div class="accord"><span>${FAM[a.f].ar}</span><div class="bar"><i style="width:${a.v}%;background:linear-gradient(90deg,${mix(FAM[a.f].c, '#000', .15)},${FAM[a.f].c});animation-delay:${i * 80}ms"></i></div><span class="v">${AR(a.v)}٪</span></div>`).join('')}
  </div>
  <div class="panel"><h3>دفتري</h3><p class="sub">ملاحظة خاصة لا يراها غيرك: متى لبسته؟ كيف ثباته عليك؟</p>
    <textarea class="field" id="memo" placeholder="اكتب انطباعك…">${esc(store.memo[p.id] || '')}</textarea>
    <p class="mute small" style="margin:10px 0 0">تُحفظ في هذا المتصفح فقط.</p>
  </div>
</div></section>

<section class="sec" style="padding-top:60px">
  <div class="sec-head"><div><div class="eyebrow">يُشبهه</div><h2 class="h-sec">أقرب أقاربه</h2></div><a class="btn btn-sm" href="#/similar/${p.id}">الكل</a></div>
  <div class="hscroll">${sims.map(x => card(x.p, { pct: pct(x.s) + ' تشابه' })).join('')}</div>
</section>

<section class="sec" style="padding-top:50px">
  <div class="sec-head"><div><div class="eyebrow">الطبقات</div><h2 class="h-sec">يتناغم معه</h2></div><a class="btn btn-sm" href="#/layering/${p.id}">كل الثنائيات</a></div>
  <div class="grid">${partners.map(x => card(x.p, { pct: AR(x.r.s), sub: `${x.r.label} · ${esc(x.r.best.txt)}` })).join('')}</div>
</section>

${sameHouse.length ? `<section class="sec" style="padding-top:50px"><div class="sec-head"><div><div class="eyebrow">من الدار نفسها</div><h2 class="h-sec">${esc(p.brand)}</h2></div></div><div class="hscroll">${sameHouse.map(q => card(q)).join('')}</div></section>` : ''}`);

  const syncShelf = () => { $$('.toggle', el).forEach(b => b.classList.toggle('on', has(b.dataset.list, p.id))); $$('#stars button', el).forEach(b => b.classList.toggle('on', +b.dataset.r <= (store.rate[p.id] || 0))); };
  $$('.toggle', el).forEach(b => b.addEventListener('click', () => {
    const on = toggle(b.dataset.list, p.id);
    if (on && b.dataset.list === 'owned' && has('want', p.id)) toggle('want', p.id);
    toast(on ? ({ owned: 'أُضيف إلى رفّك', tried: 'سُجّل في ما جرّبت', want: 'أُضيف إلى أمنياتك' })[b.dataset.list] : 'أُزيل');
    syncShelf();
  }));
  $('#stars', el).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const r = +b.dataset.r; store.rate[p.id] = store.rate[p.id] === r ? 0 : r; save(); syncShelf(); });
  $('#memo', el).addEventListener('input', e => { store.memo[p.id] = e.target.value; save(); });
  syncShelf();
}

/* المكوّنات */
function notes(_, q) {
  const st = { f: (q.get('f') || '').split(',').filter(Boolean), sort: q.get('sort') || 'n', q: '' };
  const el = page(`${head('مكتبة المكوّنات · ٢', 'كل ما يُقطَّر', `${AR(NOTE_LIST.length)} مكوّنًا من الحمضيات حتى العود، ولكلٍّ صفحة تريك ما يتآلف معه والعطور التي تحمله.`)}
<div class="wheel-wrap" style="margin-bottom:40px"><div id="nWheel"></div>
<div><div class="eyebrow">صفِّ بالعائلة</div><p class="lede" style="margin-top:8px">اضغط على العجلة أو الرقائق لتصفية المكوّنات. يمكنك اختيار أكثر من عائلة.</p>
<div class="chips" id="nfam" style="margin:18px 0">${Object.values(FAM).map(f => `<button class="chip" data-v="${f.id}">${famDot(f.id)}${f.ar} <span class="c">${AR(NOTE_LIST.filter(n => n.fam === f.id).length)}</span></button>`).join('')}</div>
<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"><input class="field" id="nq" type="search" placeholder="ابحث عن مكوّن… (ورد، Vetiver)" style="max-width:320px"><div class="seg" id="nsort"><button data-v="n">الأكثر حضورًا</button><button data-v="az">أبجديًا</button></div></div></div></div>
<div class="toolbar"><div><span class="count" id="ncnt"></span> <span class="mute">مكوّنًا</span></div></div>
<div class="note-grid" id="ngrid"></div>`);
  const sync = () => {
    $('#nWheel', el).innerHTML = wheel(st.f);
    $$('#nfam button', el).forEach(b => b.classList.toggle('on', st.f.includes(b.dataset.v)));
    $$('#nsort button', el).forEach(b => b.classList.toggle('on', b.dataset.v === st.sort));
    const qq = norm(st.q.trim());
    const list = NOTE_LIST.filter(n => (!st.f.length || st.f.includes(n.fam)) && (!qq || norm(n.ar + ' ' + n.en).includes(qq)))
      .sort(st.sort === 'az' ? (a, b) => a.ar.localeCompare(b.ar, 'ar') : (a, b) => b.n - a.n);
    $('#ncnt', el).textContent = AR(list.length);
    $('#ngrid', el).innerHTML = list.length ? list.map(n => `<a class="note-tile" href="#/note/${n.id}"><span class="sw" style="background:radial-gradient(circle at 35% 30%,${mix(FAM[n.fam].c, '#fff', .35)},${FAM[n.fam].c} 60%,${mix(FAM[n.fam].c, '#000', .35)})"></span><span><b>${esc(n.ar)}</b><small><span class="latin">${esc(n.en)}</span> · ${AR(n.n)} عطرًا</small></span></a>`).join('') : empty('لا مكوّن بهذا الاسم', 'جرّب الاسم بالعربية أو الإنجليزية.');
    const params = new URLSearchParams(); if (st.f.length) params.set('f', st.f.join(',')); if (st.sort !== 'n') params.set('sort', st.sort);
    history.replaceState(null, '', '#/notes' + (params.toString() ? '?' + params : ''));
  };
  const flip = f => { const i = st.f.indexOf(f); i < 0 ? st.f.push(f) : st.f.splice(i, 1); sync(); };
  $('#nWheel', el).addEventListener('click', e => { const s = e.target.closest('[data-fam]'); if (s) flip(s.dataset.fam); });
  $('#nWheel', el).addEventListener('keydown', e => { const s = e.target.closest('[data-fam]'); if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip(s.dataset.fam); } });
  $('#nfam', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) flip(b.dataset.v); });
  $('#nsort', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.sort = b.dataset.v; sync(); } });
  $('#nq', el).addEventListener('input', e => { st.q = e.target.value; sync(); });
  sync();
}

function note([id], q) {
  const n = NOTE[id]; if (!n || !n.n) return notFound();
  document.title = `${n.ar} — ديوان العطر`;
  const co = {}; P.filter(p => p.all.includes(id)).forEach(p => p.all.forEach(m => { if (m !== id) co[m] = (co[m] || 0) + 1; }));
  const pairs = Object.entries(co).sort((a, b) => b[1] - a[1]).slice(0, 18);
  let tier = q.get('t') || 'all';
  const el = page(`<header class="page-head"><div class="note-hero">
<div class="note-orb" style="--orb:${FAM[n.fam].c};background:radial-gradient(circle at 35% 30%,${mix(FAM[n.fam].c, '#fff', .4)},${FAM[n.fam].c} 55%,${mix(FAM[n.fam].c, '#000', .45)})"></div>
<div><div class="eyebrow"><a href="#/notes?f=${n.fam}">${FAM[n.fam].ar}</a></div><h1 class="h-display" style="margin-bottom:0">${esc(n.ar)}</h1><div class="latin mute" style="font-size:1.5rem">${esc(n.en)}</div>
<div class="tiers"><div><b>${AR(n.n)}</b><span>عطرًا</span></div>${n.t.map((c, i) => `<div><b>${AR(c)}</b><span>في ${TIERS[i]}</span></div>`).join('')}</div></div></div>
<div style="margin-top:24px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-sm" href="#/compose?mode=combo&n=${id}">ابحث به مع مكوّنات أخرى</a><a class="btn btn-sm" href="#/compose?mode=pyramid&b=${id}">ابنِ هرمًا حوله</a></div></header>
<section><div class="sec-head" style="margin-bottom:14px"><div><div class="eyebrow">يتآلف مع</div><h2 class="h-sec" style="font-size:1.9rem">رفاقه في القوارير</h2></div></div>
<p class="mute small">المكوّنات التي تجاوره أكثر من غيرها. اضغط لتبحث عن العطور التي تجمعهما معًا.</p>
<div class="chips">${pairs.map(([m, c]) => `<a class="chip" href="#/compose?mode=combo&n=${id},${m}">${famDot(NOTE[m].fam)}${esc(NOTE[m].ar)} <span class="c">${AR(c)}</span></a>`).join('')}</div></section>
<section class="sec" style="padding-top:56px"><div class="toolbar"><div><div class="eyebrow">العطور</div><h2 class="h-sec" style="font-size:1.9rem">عطور فيها ${esc(n.ar)}</h2></div>
<div class="seg" id="tseg"><button data-v="all">الكل</button>${TIERS.map((t, i) => `<button data-v="${i}">${t}</button>`).join('')}</div></div><div class="grid" id="ng"></div></section>`);
  const sync = () => {
    $$('#tseg button', el).forEach(b => b.classList.toggle('on', b.dataset.v === tier));
    const list = P.filter(p => tier === 'all' ? p.all.includes(id) : p.tiers[+tier].includes(id)).sort((a, b) => b.year - a.year);
    $('#ng', el).innerHTML = list.length ? list.map(p => card(p, { sub: TIERS[p.tiers.findIndex(t => t.includes(id))] })).join('') : empty('لا عطور هنا', 'لا يظهر هذا المكوّن في هذا البيت من القصيدة.');
  };
  $('#tseg', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tier = b.dataset.v; sync(); } });
  sync();
}

/* يشبهه */
function similar([id]) {
  const p = id && PID[id];
  const el = page(`${head('يُشبهه · ٣', 'أقارب الرائحة', 'نقارن كل مكوّن ووزنه وموقعه في القصيدة، ثم نحسب نسبة التشابه بين عطرك وبقية الديوان.')}
<div style="max-width:620px;margin-bottom:34px" id="pick"></div><div id="out"></div>`);
  const out = $('#out', el), pk = $('#pick', el);
  if (!p) {
    pk.append(picker({ placeholder: 'اكتب اسم عطر تحبه…', search: q => searchPerfumes(q), onPick: v => location.hash = '#/similar/' + v.id }));
    out.innerHTML = `<div class="eyebrow" style="margin-bottom:16px">أو ابدأ بواحد من هؤلاء</div><div class="grid">${FEATURED.map(x => card(x).replace(`href="#/p/${x.id}"`, `href="#/similar/${x.id}"`)).join('')}</div>`;
    return;
  }
  pk.innerHTML = chosen(p);
  $('[data-clear]', pk).addEventListener('click', () => location.hash = '#/similar');
  const sims = similarTo(p).slice(0, 24);
  out.innerHTML = `<div class="toolbar"><div class="mute">مرتبة من الأقرب، مع المكوّنات المشتركة</div></div>
<div class="grid">${sims.map(x => card(x.p, { pct: pct(x.s), sub: x.p.all.filter(n => p.all.includes(n)).slice(0, 3).map(n => NOTE[n].ar).join('، ') || 'تشابه في العائلات' })).join('')}</div>`;
}

/* الطبقات */
function layering([a, b]) {
  const A = a && PID[a], B = b && PID[b];
  const el = page(`${head('الطبقات · ٤', 'عطران في نَفَسٍ واحد', 'اختر عطرين لنقرأ انسجامهما: هل تُكمل عائلاتهما بعضها، وأيهما يُرشّ أولًا. أو اختر عطرًا واحدًا لنقترح عليه رفيقًا.')}
<div class="layer-duo"><div id="pa"></div><div class="plus">+</div><div id="pb"></div></div><div id="lout"></div>`);
  const slot = (box, cur, other, pos) => {
    if (cur) { box.innerHTML = chosen(cur); $('[data-clear]', box).addEventListener('click', () => location.hash = '#/layering' + (other ? '/' + other.id : '')); }
    else box.append(picker({ placeholder: pos ? 'العطر الثاني…' : 'العطر الأول…', search: q => searchPerfumes(q, other ? [other.id] : []),
      onPick: v => location.hash = '#/layering/' + (pos ? (other ? other.id + '/' : '') + v.id : v.id + (other ? '/' + other.id : '')) }));
  };
  slot($('#pa', el), A, B, 0); slot($('#pb', el), B, A, 1);
  const out = $('#lout', el);
  if (A && B) {
    const r = layer(A, B);
    const C = 2 * Math.PI * 80;
    out.innerHTML = `<div class="gauge"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="none" stroke="var(--line2)" stroke-width="10"/>
<circle cx="100" cy="100" r="80" fill="none" stroke="url(#gg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 100 100)" id="garc"/>
<defs><linearGradient id="gg"><stop offset="0" stop-color="var(--gold3)"/><stop offset="1" stop-color="var(--gold2)"/></linearGradient></defs>
<text class="score" x="100" y="112" text-anchor="middle">${r.s}</text><text x="100" y="138" text-anchor="middle" fill="var(--mute)" font-size="12">من ١٠٠</text></svg>
<div><h3>${r.label}</h3><p class="lede" style="margin:6px 0 14px">${esc(r.best.txt)}.</p>${r.note ? `<p class="mute">${r.note}</p>` : ''}
<p><b style="color:var(--gold2)">الترتيب:</b> رُشّ <a class="latin" style="font-size:1.15rem" href="#/p/${r.first.id}">${esc(r.first.name)}</a> أولًا على البشرة، ثم <a class="latin" style="font-size:1.15rem" href="#/p/${r.second.id}">${esc(r.second.name)}</a> فوقه بلمسة أخف، فالأثقل يُثبّت والأخف يُضيء.</p>
${r.shared.length ? `<p class="mute small">مكوّنات مشتركة تجسر بينهما:</p><div class="chips">${r.shared.map(n => noteChip(n)).join('')}</div>` : '<p class="mute small">لا مكوّنات مشتركة؛ الانسجام هنا من تكامل العائلات.</p>'}</div></div>
<div class="cols" style="margin-top:28px">${[A, B].map(x => `<div class="panel"><h3 class="latin" style="font-family:var(--latin)">${esc(x.name)}</h3><p class="sub">${esc(x.brand)}</p>${x.acc.slice(0, 5).map(a => `<div class="accord"><span>${FAM[a.f].ar}</span><div class="bar"><i style="width:${a.v}%;background:${FAM[a.f].c}"></i></div><span class="v">${AR(a.v)}٪</span></div>`).join('')}</div>`).join('')}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => { const g = $('#garc', out); if (g) { g.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.2,.7,.1,1)'; g.style.strokeDashoffset = C * (1 - r.s / 100); } }));
  } else if (A || B) {
    const x = A || B;
    out.innerHTML = `<div class="sec-head" style="margin-top:44px"><div><div class="eyebrow">رفاق مقترحون</div><h2 class="h-sec">ما يتناغم مع ${esc(x.name)}</h2></div></div>
<div class="grid">${bestPartners(x).slice(0, 12).map(y => card(y.p, { pct: AR(y.r.s), sub: `${y.r.label} · ${esc(y.r.best.txt)}` }).replace(`href="#/p/${y.p.id}"`, `href="#/layering/${x.id}/${y.p.id}"`)).join('')}</div>`;
  } else {
    const ideas = [['tobacco-vanille-tom-ford', 'neroli-portofino-tom-ford'], ['oud-wood-tom-ford', 'baccarat-rouge-540-maison-francis-kurkdjian'], ['khamrah-lattafa', 'terre-dhermes-hermes'], ['santal-33-le-labo', 'delina-parfums-de-marly']].filter(([x, y]) => PID[x] && PID[y]);
    out.innerHTML = `<div class="sec-head" style="margin-top:44px"><div><div class="eyebrow">للتجربة</div><h2 class="h-sec">ثنائيات نحبها</h2></div></div>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${ideas.map(([x, y]) => { const r = layer(PID[x], PID[y]); return `<a class="panel" href="#/layering/${x}/${y}" style="display:block"><div style="display:flex;justify-content:center;gap:6px;height:110px;align-items:flex-end">${bottle(PID[x]).replace('class="bottle"', 'class="bottle" style="width:58px"')}${bottle(PID[y]).replace('class="bottle"', 'class="bottle" style="width:58px"')}</div><div class="latin" style="font-size:1.15rem;text-align:center;margin-top:12px">${esc(PID[x].name)} + ${esc(PID[y].name)}</div><div class="mute small" style="text-align:center">${r.label} · ${AR(r.s)}</div></a>`; }).join('')}</div>`;
  }
}

/* ابنِ هرمك */
function compose(_, q) {
  const mode = q.get('mode') === 'combo' ? 'combo' : 'pyramid';
  const tiersSel = [(q.get('t') || '').split(',').filter(id => NOTE[id]), (q.get('h') || '').split(',').filter(id => NOTE[id]), (q.get('b') || '').split(',').filter(id => NOTE[id])];
  const combo = (q.get('n') || '').split(',').filter(id => NOTE[id]);
  let any = q.get('any') === '1';
  const el = page(`${head('ابنِ هرمك · ٥', 'اكتب قصيدتك، نجد عطرها', 'اختر مكوّنات لكل بيت من القصيدة، أو ابحث عن العطور التي تجمع مكوّنات بعينها.')}
<div class="tabs"><button data-m="pyramid" class="${mode === 'pyramid' ? 'on' : ''}">بناء القصيدة</button><button data-m="combo" class="${mode === 'combo' ? 'on' : ''}">البحث بالمكوّنات</button></div>
<div id="cbody"></div><div id="cres" style="margin-top:40px"></div>`);
  $('.tabs', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = '#/compose?mode=' + b.dataset.m; });
  const body = $('#cbody', el), res = $('#cres', el);
  const url = () => {
    const ps = new URLSearchParams({ mode });
    if (mode === 'pyramid') ['t', 'h', 'b'].forEach((k, i) => tiersSel[i].length && ps.set(k, tiersSel[i].join(',')));
    else { if (combo.length) ps.set('n', combo.join(',')); if (any) ps.set('any', '1'); }
    history.replaceState(null, '', '#/compose?' + ps);
  };
  const results = () => {
    url();
    let list = [];
    if (mode === 'pyramid') {
      const total = tiersSel.flat().length;
      if (!total) { res.innerHTML = empty('ابدأ بمكوّن واحد', 'اختر ولو مكوّنًا في أي بيت، وستظهر العطور الأقرب فورًا.'); return; }
      list = P.map(p => { let s = 0; tiersSel.forEach((t, ti) => t.forEach(n => { if (p.tiers[ti].includes(n)) s += 1; else if (p.all.includes(n)) s += .5; })); return { p, s: s / total }; })
        .filter(x => x.s > 0).sort((a, b) => b.s - a.s || b.p.year - a.p.year).slice(0, 36);
      res.innerHTML = `<div class="toolbar"><div><div class="eyebrow">الأقرب لقصيدتك</div></div><span class="mute small">التطابق في البيت نفسه يُحسب كاملًا، وفي بيت آخر نصفًا.</span></div>` +
        (list.length ? `<div class="grid">${list.map(x => card(x.p, { pct: pct(x.s) })).join('')}</div>` : empty('لا عطر يطابق', 'جرّب مكوّنات أشيع.'));
    } else {
      if (!combo.length) { res.innerHTML = empty('اختر مكوّنين أو أكثر', 'مثلًا: ورد + عود، أو فانيليا + تبغ.'); return; }
      list = P.map(p => ({ p, m: combo.filter(n => p.all.includes(n)).length })).filter(x => any ? x.m > 0 : x.m === combo.length).sort((a, b) => b.m - a.m || b.p.year - a.p.year);
      res.innerHTML = `<div class="toolbar"><div><span class="count">${AR(list.length)}</span> <span class="mute">عطرًا ${any ? 'فيها أيٌّ منها' : 'تجمعها كلها'}</span></div></div>` +
        (list.length ? `<div class="grid">${list.map(x => card(x.p, { pct: any ? AR(x.m) + '/' + AR(combo.length) : null })).join('')}</div>` : empty('لا عطر يجمعها كلها', 'جرّب «أيٌّ منها» أو احذف مكوّنًا.'));
    }
  };
  if (mode === 'pyramid') {
    body.innerHTML = `<div class="tier-pick">${TIERS.map((t, i) => `<div class="tier-box"><h4>${t}</h4><p>${TIER_SUB[i]}</p><div data-pk="${i}"></div><div class="chips" data-sel="${i}"></div></div>`).join('')}</div>`;
    const draw = i => { $(`[data-sel="${i}"]`, body).innerHTML = tiersSel[i].map(n => `<button class="chip x" data-rm="${n}" data-ti="${i}">${famDot(NOTE[n].fam)}${esc(NOTE[n].ar)}</button>`).join(''); };
    TIERS.forEach((_, i) => { $(`[data-pk="${i}"]`, body).append(picker({ placeholder: 'أضف مكوّنًا…', search: qq => searchNotes(qq, tiersSel[i]), onPick: v => { tiersSel[i].push(v.id); draw(i); results(); } })); draw(i); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; const i = +b.dataset.ti; tiersSel[i] = tiersSel[i].filter(n => n !== b.dataset.rm); draw(i); results(); });
  } else {
    body.innerHTML = `<div class="panel"><div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center"><div style="flex:1;min-width:240px" id="cpk"></div><div class="seg" id="anyseg"><button data-v="0">كلها</button><button data-v="1">أيٌّ منها</button></div></div><div class="chips" id="csel" style="margin-top:14px"></div></div>`;
    const draw = () => { $('#csel', body).innerHTML = combo.map(n => `<button class="chip x" data-rm="${n}">${famDot(NOTE[n].fam)}${esc(NOTE[n].ar)}</button>`).join(''); $$('#anyseg button', body).forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === any)); };
    $('#cpk', body).append(picker({ placeholder: 'أضف مكوّنًا… (زعفران، Rose)', search: qq => searchNotes(qq, combo), onPick: v => { combo.push(v.id); draw(); results(); } }));
    body.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { combo.splice(combo.indexOf(b.dataset.rm), 1); draw(); results(); } const s = e.target.closest('#anyseg button'); if (s) { any = s.dataset.v === '1'; draw(); results(); } });
    draw();
  }
  results();
}

/* رفّي */
const LISTS = { owned: 'أملكه', tried: 'جرّبته', want: 'أتمنّاه' };
function wall(ids) {
  const ps = ids.map(id => PID[id]).filter(Boolean);
  const per = window.innerWidth < 560 ? 4 : window.innerWidth < 900 ? 6 : 9;
  const rows = []; for (let i = 0; i < ps.length; i += per) rows.push(ps.slice(i, i + per));
  return `<div class="shelf-wall">${rows.map(r => `<div class="ledge-wrap"><div class="ledge">${r.map(p => `<a href="#/p/${p.id}" title="${esc(p.name)} — ${esc(p.brand)}">${bottle(p)}<span class="t">${esc(p.name)}</span></a>`).join('')}</div></div>`).join('')}</div>`;
}
const encodeShelf = () => btoa(unescape(encodeURIComponent(JSON.stringify({ n: store.name, o: store.owned.map(id => PID[id]?.i).filter(x => x != null), t: store.tried.map(id => PID[id]?.i).filter(x => x != null), w: store.want.map(id => PID[id]?.i).filter(x => x != null) })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function shelf(_, q) {
  let tab = LISTS[q.get('tab')] ? q.get('tab') : 'owned';
  const el = page(`${head('رفّي · ٦', 'رفٌّ يشبهك', 'ما تملكه، وما جرّبته، وما تتمنّاه. يُحفظ في متصفحك، ويمكنك مشاركته برابط يراه أصدقاؤك كما تراه.')}
<div class="tabs" id="stabs">${Object.entries(LISTS).map(([k, v]) => `<button data-t="${k}">${v}<span class="c">${AR(store[k].length)}</span></button>`).join('')}</div>
<div id="sbody"></div>
<div class="cols" style="margin-top:40px"><div class="panel"><h3>شارك رفّك</h3><p class="sub">رابط واحد يحمل رفّك كاملًا، لا حساب ولا تسجيل.</p>
<input class="field" id="sname" placeholder="اسمك على الرف (اختياري)" value="${esc(store.name)}" style="margin-bottom:12px"><button class="btn btn-gold btn-sm" id="share">انسخ رابط رفّي</button></div>
<div class="panel"><h3>رتّب مجموعتك</h3><p class="sub">مبارزات ثنائية سريعة تكشف أحبّ عطورك إليك.</p><a class="btn btn-sm" href="#/rank">ابدأ الترتيب</a></div></div>`);
  const draw = () => {
    $$('#stabs button', el).forEach(b => b.classList.toggle('on', b.dataset.t === tab));
    const ids = store[tab];
    $('#sbody', el).innerHTML = ids.length ? wall(ids) : empty('الرف ما زال فارغًا', 'افتح صفحة أي عطر واضغط «' + LISTS[tab] + '» ليظهر هنا.', '<a class="btn btn-gold btn-sm" href="#/explore">تصفّح العطور</a>');
    history.replaceState(null, '', '#/shelf' + (tab !== 'owned' ? '?tab=' + tab : ''));
  };
  $('#stabs', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; draw(); } });
  $('#sname', el).addEventListener('input', e => { store.name = e.target.value.slice(0, 40); save(); });
  $('#share', el).addEventListener('click', async () => {
    if (!store.owned.length && !store.tried.length && !store.want.length) return toast('أضف عطرًا إلى رفّك أولًا');
    const link = location.href.split('#')[0] + '#/s/' + encodeShelf();
    try { await navigator.clipboard.writeText(link); toast('نُسخ الرابط'); } catch { prompt('انسخ الرابط:', link); }
  });
  draw();
}
function sharedShelf([data]) {
  let d; try { d = JSON.parse(decodeURIComponent(escape(atob(data.replace(/-/g, '+').replace(/_/g, '/'))))); } catch { return notFound(); }
  const ids = k => (d[k] || []).map(i => P[i]?.id).filter(Boolean);
  const el = page(`${head('رفّ صديق', d.n ? `رفّ ${esc(d.n)}` : 'رفّ صديق', 'نسخة للقراءة فقط من رفّ شاركه أحدهم معك.')}
${Object.entries(LISTS).map(([k, v], i) => ids(k[0]).length ? `<section class="${i ? 'sec' : ''}" style="padding-top:${i ? 40 : 0}px"><div class="eyebrow" style="margin-bottom:16px">${v} · ${AR(ids(k[0]).length)}</div>${wall(ids(k[0]))}</section>` : '').join('')}
<div style="margin-top:36px"><a class="btn btn-gold" href="#/shelf">ابنِ رفّك أنت</a></div>`);
  return el;
}

/* ترتيبي */
function rank() {
  const pool = uniq([...store.owned, ...store.tried]).filter(id => PID[id]);
  const el = page(`${head('ترتيبي · ٧', 'مبارزة العطور', 'عطران أمامك؛ اختر الأحبّ إليك. بعد عدة جولات يستقر ترتيب مجموعتك على حقيقته.')}<div id="rbody"></div>`);
  const body = $('#rbody', el);
  if (pool.length < 2) { body.innerHTML = empty('تحتاج عطرين على الأقل', 'أضف إلى رفّك ما تملكه أو جرّبته، ثم عُد هنا.', '<a class="btn btn-gold btn-sm" href="#/explore">تصفّح العطور</a>'); return; }
  const elo = id => store.elo[id] || 1000;
  const next = () => {
    const sorted = pool.slice().sort((a, b) => (store.cmp[a] || 0) - (store.cmp[b] || 0) || Math.random() - .5);
    const a = sorted[0]; const rest = pool.filter(x => x !== a).sort((x, y) => Math.abs(elo(x) - elo(a)) - Math.abs(elo(y) - elo(a)));
    const b = rest[Math.floor(Math.random() * Math.min(3, rest.length))];
    return [PID[a], PID[b]];
  };
  const draw = () => {
    const [a, b] = next();
    const total = Object.values(store.cmp).reduce((s, x) => s + x, 0) / 2;
    const board = pool.slice().sort((x, y) => elo(y) - elo(x));
    body.innerHTML = `<p class="mute" style="text-align:center;margin:-6px 0 26px">أيهما تختار اليوم؟ · الجولة ${AR(Math.round(total) + 1)}</p>
<div class="duel"><div data-win="${a.id}" data-lose="${b.id}">${card(a).replace('<a ', '<div ').replace(/<\/a>$/, '</div>')}</div><div class="vs">أم</div><div data-win="${b.id}" data-lose="${a.id}">${card(b).replace('<a ', '<div ').replace(/<\/a>$/, '</div>')}</div></div>
<div style="text-align:center;margin-top:22px;display:flex;gap:10px;justify-content:center"><button class="btn btn-sm" id="skip">تخطَّ</button><button class="btn btn-sm" id="rreset">صفّر الترتيب</button></div>
<div class="board">${board.map(id => `<a href="#/p/${id}">${bottle(PID[id])}<span class="n">${esc(PID[id].name)}</span><span class="mute small num">${AR(Math.round(elo(id)))}</span></a>`).join('')}</div>`;
  };
  body.addEventListener('click', e => {
    const d = e.target.closest('[data-win]');
    if (d) {
      const w = d.dataset.win, l = d.dataset.lose, ew = 1 / (1 + 10 ** ((elo(l) - elo(w)) / 400));
      store.elo[w] = elo(w) + 32 * (1 - ew); store.elo[l] = elo(l) - 32 * (1 - ew);
      store.cmp[w] = (store.cmp[w] || 0) + 1; store.cmp[l] = (store.cmp[l] || 0) + 1; save();
      d.firstElementChild.style.transform = 'scale(1.04)'; setTimeout(draw, 220);
    }
    if (e.target.id === 'skip') draw();
    if (e.target.id === 'rreset' && confirm('تصفير ترتيبك بالكامل؟')) { store.elo = {}; store.cmp = {}; save(); draw(); }
  });
  draw();
}

function about() {
  page(`${head('عن الديوان', 'بيتٌ لمن يحب العطر', 'ديوان العطر مشروع عربي مستقل، صُنع ليجيب عن الأسئلة البسيطة: بماذا يفوح هذا العطر؟ ماذا يشبه؟ وماذا يناسب ما عندي؟')}
<div class="prose">
<p>في الشعر العربي تُبنى القصيدة من مطلعٍ يشدّ السامع، وأبياتٍ تحمل المعنى، وقرارٍ تستقر عليه القافية. ووجدنا العطر كذلك: <b>مطلعه</b> نفحات خفيفة تتبخر في الدقائق الأولى، و<b>قلبه</b> روحه التي تظهر بعدها، و<b>قراره</b> القاعدة التي تبقى على الجلد ساعات. لذلك نقرأ كل عطر في الديوان كقصيدة من ثلاثة أبيات.</p>
<p>لا نبيع العطور، ولا تدفع أي دار مقابل الظهور. كل ما تحفظه، من رفّك وتقييماتك وملاحظاتك، يبقى في متصفحك وحده، ولا يغادره إلا إذا شاركت رابط رفّك بنفسك.</p>
<div class="feature-list">
<div><b>يُشبهه</b><span>نقارن المكوّنات وأوزانها ومواقعها لنعطي نسبة تشابه بين أي عطرين.</span></div>
<div><b>الطبقات</b><span>نقرأ تكامل العائلات بين عطرين، ونقترح أيهما يُرشّ أولًا.</span></div>
<div><b>ابنِ هرمك</b><span>اختر مكوّنات لكل بيت، ونرتّب لك أقرب العطور لفكرتك.</span></div>
<div><b>البحث بالمكوّنات</b><span>اعثر على العطور التي تجمع ما تريده بالضبط، أو أيًّا منه.</span></div>
<div><b>رفّي</b><span>ما تملكه وما جرّبته وما تتمنّاه، على رفوف تُضاء كخزانة حقيقية.</span></div>
<div><b>ترتيبي</b><span>مبارزات ثنائية بنظام «إيلو» تكشف ترتيب مجموعتك.</span></div>
</div>
<div class="divider">❦</div>
<p class="mute small">الأهرام العطرية مأخوذة من الأوصاف المنشورة لكل عطر، وقد تختلف بين التركيزات والإصدارات. أسماء العطور والدور ملك لأصحابها، والديوان غير تابع لأيٍّ منها.</p>
</div>`);
}

function notFound() {
  page(`<div style="padding:120px 0;text-align:center"><div class="h-display gold-text" style="font-size:5rem">تبخّر!</div><p class="lede" style="margin:auto">يبدو أن هذه الصفحة طارت مع نفحات المطلع.</p><div style="margin-top:26px"><a class="btn btn-gold" href="#/">عُد إلى الديوان</a></div></div>`);
}

/* ───────── التوجيه ───────── */
const ROUTES = [
  [/^\/?$/, home, ''], [/^\/explore$/, explore, 'explore'], [/^\/p\/([^/]+)$/, perfume, 'explore'], [/^\/notes$/, notes, 'notes'],
  [/^\/note\/([^/]+)$/, note, 'notes'], [/^\/similar(?:\/([^/]+))?$/, similar, 'similar'], [/^\/layering(?:\/([^/]+))?(?:\/([^/]+))?$/, layering, 'layering'],
  [/^\/compose$/, compose, 'compose'], [/^\/shelf$/, shelf, 'shelf'], [/^\/s\/(.+)$/, sharedShelf, 'shelf'], [/^\/rank$/, rank, 'shelf'], [/^\/about$/, about, ''],
];
let lastPath = null;
function route() {
  timers.forEach(clearInterval); timers = [];
  const raw = location.hash.slice(1) || '/';
  const [path, qs] = raw.split('?');
  document.title = 'ديوان العطر — اقرأ العطر كما تُقرأ القصيدة';
  $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  for (const [re, fn, nav] of ROUTES) {
    const m = path.match(re);
    if (m) {
      fn(m.slice(1).map(x => x && decodeURIComponent(x)), new URLSearchParams(qs || ''));
      $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.nav === nav));
      if (path !== lastPath) window.scrollTo({ top: 0, behavior: 'instant' });
      lastPath = path;
      return;
    }
  }
  notFound();
}
window.addEventListener('hashchange', route);

/* ───────── البحث الشامل ───────── */
const PAGES = [['اكتشف العطور', '#/explore'], ['مكتبة المكوّنات', '#/notes'], ['يُشبهه', '#/similar'], ['الطبقات', '#/layering'], ['ابنِ هرمك', '#/compose'], ['البحث بالمكوّنات', '#/compose?mode=combo'], ['رفّي', '#/shelf'], ['ترتيبي', '#/rank'], ['عن الديوان', '#/about']];
const pal = $('#palette'), palIn = $('#palInput'), palList = $('#palList');
let palItems = [], palAct = 0;
function palDraw() {
  const q = norm(palIn.value.trim());
  const ps = (q ? P.filter(p => norm(p.name + ' ' + p.brand).includes(q)) : FEATURED).slice(0, 7);
  const ns = q ? NOTE_LIST.filter(n => norm(n.ar + ' ' + n.en).includes(q)).slice(0, 6) : [];
  const bs = q ? BRAND_LIST.filter(b => norm(b).includes(q)).slice(0, 4) : [];
  const pg = PAGES.filter(([t]) => !q || norm(t).includes(q)).slice(0, q ? 4 : 9);
  palItems = [];
  let html = '';
  const sec = (title, arr) => { if (!arr.length) return; html += `<div class="pal-h">${title}</div>`; arr.forEach(([inner, href]) => { html += `<a class="pal-i" href="${href}" data-i="${palItems.length}">${inner}</a>`; palItems.push(href); }); };
  sec('عطور', ps.map(p => [`${bottle(p)}<span class="t"><span class="l">${esc(p.name)}</span> <span class="s">${esc(p.brand)}</span></span><span class="s">${YR(p.year)}</span>`, '#/p/' + p.id]));
  sec('مكوّنات', ns.map(n => [`<span class="sw" style="background:${FAM[n.fam].c}"></span><span class="t">${esc(n.ar)} <span class="latin s">${esc(n.en)}</span></span><span class="s">${AR(n.n)}</span>`, '#/note/' + n.id]));
  sec('دور', bs.map(b => [`<span class="sw" style="background:var(--gold)"></span><span class="t latin l">${esc(b)}</span><span class="s">${AR(P.filter(p => p.brand === b).length)}</span>`, '#/explore?brand=' + encodeURIComponent(b)]));
  sec('صفحات', pg.map(([t, href]) => [`<span class="sw" style="border:1px solid var(--line2)"></span><span class="t">${t}</span>`, href]));
  palList.innerHTML = html || `<div class="empty" style="margin:8px;padding:40px">لا نتائج لـ «${esc(palIn.value)}»</div>`;
  palAct = Math.min(palAct, Math.max(0, palItems.length - 1));
  $$('.pal-i', palList).forEach((a, i) => a.classList.toggle('act', i === palAct));
}
function openPal() { pal.hidden = false; palIn.value = ''; palAct = 0; palDraw(); setTimeout(() => palIn.focus(), 10); }
function closePal() { pal.hidden = true; }
palIn.addEventListener('input', () => { palAct = 0; palDraw(); });
palIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { palAct = Math.min(palAct + 1, palItems.length - 1); palDraw(); $('.pal-i.act', palList)?.scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { palAct = Math.max(palAct - 1, 0); palDraw(); $('.pal-i.act', palList)?.scrollIntoView({ block: 'nearest' }); e.preventDefault(); }
  else if (e.key === 'Enter' && palItems[palAct]) { location.hash = palItems[palAct]; closePal(); }
});
pal.addEventListener('click', e => { if (e.target === pal || e.target.closest('.pal-i')) closePal(); });
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openPal(); }
  else if (e.key === 'Escape' && !pal.hidden) closePal();
});
$('#openSearch').addEventListener('click', openPal);
document.addEventListener('click', e => { if (e.target.closest('[data-open-search]')) openPal(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest?.('[data-open-search]')) openPal(); });

/* ───────── المظهر والقائمة ───────── */
const root = document.documentElement;
const setTheme = t => { root.dataset.theme = t; localStorage.setItem('diwan-theme', t); $('meta[name=theme-color]').content = t === 'ivory' ? '#f5efe4' : '#0e0c0a'; };
setTheme(localStorage.getItem('diwan-theme') || 'night');
$('#themeBtn').addEventListener('click', () => setTheme(root.dataset.theme === 'night' ? 'ivory' : 'night'));
$('#menuBtn').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); });

route();
})();
