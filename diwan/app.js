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
const store = Object.assign({ owned: [], tried: [], want: [], rate: {}, memo: {}, elo: {}, cmp: {}, name: '' }, (() => { try { return JSON.parse(localStorage.getItem('diwan') || '{}'); } catch { return {}; } })());
const save = () => { try { localStorage.setItem('diwan', JSON.stringify(store)); } catch {} };
const has = (list, id) => store[list].includes(id);
const toggle = (list, id) => { const a = store[list]; const i = a.indexOf(id); i < 0 ? a.unshift(id) : a.splice(i, 1); save(); return i < 0; };



/* ───────── قارورة الطبقات ───────── */
const tierFam = t => { const c = {}; t.forEach(n => { const f = NOTE[n].fam; c[f] = (c[f] || 0) + 1; }); return (Object.entries(c).sort((a, b) => b[1] - a[1])[0] || ['musky'])[0]; };
const tierW = p => { const c = p.tiers.map(t => Math.max(t.length, 1)), tot = c.reduce((a, b) => a + b); const w = c.map(x => Math.max(x, tot * .24)); const s = w.reduce((a, b) => a + b); return w.map(x => x / s); };
const VIAL = 'M24 7H36V24L46 34V184A12 12 0 0 1 34 196H26A12 12 0 0 1 14 184V34L24 24Z';
let vid = 0;
function vial(p, cls = 'vial') {
  const id = 'v' + (vid++), w = tierW(p), top = 40, H = 196 - top;
  let y = 196, layers = '', seps = '';
  for (let i = 2; i >= 0; i--) {
    const h = H * w[i]; y -= h;
    layers += `<rect x="0" y="${y.toFixed(1)}" width="60" height="${(h + .8).toFixed(1)}" fill="${FAM[tierFam(p.tiers[i])].c}"/>`;
    seps += `<rect class="sep" x="0" y="${(y - .6).toFixed(1)}" width="60" height="1.2"/>`;
  }
  return `<svg class="${cls}" viewBox="0 0 60 200" aria-hidden="true"><defs><clipPath id="${id}"><path d="${VIAL}"/></clipPath></defs><g clip-path="url(#${id})">${layers}${seps}</g><path d="${VIAL}" fill="none" stroke="currentColor" stroke-width="1.6" vector-effect="non-scaling-stroke"/><rect x="21" y="1" width="18" height="6" fill="currentColor"/></svg>`;
}
const mini = p => vial(p, 'vial mini');
const sq = f => `<span class="sq" style="background:${FAM[f].c}"></span>`;
function figure(p) {
  const w = tierW(p);
  return `<div class="fig">${vial(p)}<div class="fig-legend"><div class="sp"></div>${p.tiers.map((t, i) => `<div class="t" style="flex:${w[i].toFixed(3)} 1 0"><b>${TIERS[i]}</b><span>${t.slice(0, 4).map(n => esc(NOTE[n].ar)).join('، ')}</span></div>`).join('')}</div></div>`;
}

/* ───────── مكوّنات الواجهة ───────── */
function card(p, o = {}) {
  return `<a class="card" href="${o.href || '#/p/' + p.id}">${o.pill ? `<span class="card-pill">${o.pill}</span>` : ''}${has('owned', p.id) ? '<span class="card-own">في رفّك</span>' : ''}
<div class="card-vial">${vial(p)}</div><div class="card-label"><b class="card-n" translate="no">${esc(p.name)}</b><span class="card-h">${esc(p.brand)}</span><span class="card-y">${YR(p.year)}</span></div>${o.sub ? `<p class="card-sub">${o.sub}</p>` : ''}</a>`;
}
const pct = s => AR(Math.round(s * 100)) + '٪';
const empty = (t, s, cta = '') => `<div class="empty"><b>${t}</b>${s}${cta ? `<div style="margin-top:20px">${cta}</div>` : ''}</div>`;
const rail = (items, id) => `<div class="rail" id="${id}">${items}</div>`;
const railBtns = id => `<div class="rail-btns"><button class="round" data-rail="${id}" data-dir="1" aria-label="السابق"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><button class="round" data-rail="${id}" data-dir="-1" aria-label="التالي"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button></div>`;
const noteRow = n => `<a class="note-row" href="#/note/${n}">${sq(NOTE[n].fam)}<span>${esc(NOTE[n].ar)}</span><span class="en">${esc(NOTE[n].en)}</span></a>`;
const poem = p => `<div class="poem">${p.tiers.map((t, ti) => `<div class="bayt"><h3>${TIERS[ti]}</h3><p class="sub">${TIER_SUB[ti]}</p>${t.map(noteRow).join('')}</div>`).join('')}</div>`;
const accBars = (p, n = 7) => p.acc.slice(0, n).map(a => `<div class="acc"><span>${FAM[a.f].ar}</span><div class="bar"><i style="width:${a.v}%;background:${FAM[a.f].c}"></i></div><span class="v">${AR(a.v)}</span></div>`).join('');

function picker({ placeholder, search, onPick }) {
  const el = h(`<div class="picker"><input class="field" type="search" placeholder="${esc(placeholder)}…" aria-label="${esc(placeholder)}" autocomplete="off"><div class="picker-list" hidden></div></div>`);
  const inp = $('input', el), list = $('.picker-list', el);
  let items = [], act = 0;
  const draw = () => {
    items = search(norm(inp.value.trim())).slice(0, 12);
    list.hidden = !items.length || document.activeElement !== inp;
    list.innerHTML = items.map((it, i) => `<button type="button" class="${i === act ? 'act' : ''}" data-i="${i}">${it.html}</button>`).join('');
  };
  const pick = it => { onPick(it.v); inp.value = ''; list.hidden = true; };
  inp.addEventListener('input', () => { act = 0; draw(); });
  inp.addEventListener('focus', draw);
  inp.addEventListener('blur', () => setTimeout(() => list.hidden = true, 160));
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { act = Math.min(act + 1, items.length - 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { act = Math.max(act - 1, 0); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && items[act]) { pick(items[act]); e.preventDefault(); }
  });
  list.addEventListener('mousedown', e => { const b = e.target.closest('button'); if (b) { e.preventDefault(); pick(items[+b.dataset.i]); } });
  return el;
}
const searchPerfumes = (q, exclude = []) => (q ? P.filter(p => norm(p.name + ' ' + p.brand).includes(q)) : P.slice().sort((a, b) => b.year - a.year))
  .filter(p => !exclude.includes(p.id)).map(p => ({ v: p, html: `${mini(p)}<span class="l" translate="no">${esc(p.name)}</span><span class="s">${esc(p.brand)}</span>` }));
const searchNotes = (q, exclude = []) => (q ? NOTE_LIST.filter(n => norm(n.ar + ' ' + n.en).includes(q)) : NOTE_LIST.slice().sort((a, b) => b.n - a.n))
  .filter(n => !exclude.includes(n.id)).map(n => ({ v: n, html: `${sq(n.fam)}<span>${esc(n.ar)}</span> <span class="lat mute">${esc(n.en)}</span><span class="s">${AR(n.n)}</span>` }));
const chosen = p => `<div class="chosen">${vial(p)}<div><a href="#/p/${p.id}" class="n" translate="no">${esc(p.name)}</a><div class="b">${esc(p.brand)}، ${YR(p.year)}</div></div><button class="x" data-clear>تغيير</button></div>`;

/* ───────── الصفحات ───────── */
const main = $('#main');
let timers = [];
const page = html => { main.innerHTML = `<div class="page">${html}</div>`; return main.firstElementChild; };
const head = (title, lede) => `<header class="page-head"><h1 class="h1">${title}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}</header>`;
const FEATURED = ['baccarat-rouge-540-maison-francis-kurkdjian', 'oud-wood-tom-ford', 'delina-parfums-de-marly', 'khamrah-lattafa', 'acqua-di-gio-giorgio-armani', 'interlude-man-amouage', 'neroli-portofino-tom-ford', 'portrait-of-a-lady-frederic-malle'].map(id => PID[id]).filter(Boolean);
const ICONIC = ['chanel-no-5-chanel', 'shalimar-guerlain', 'aventus-creed', 'baccarat-rouge-540-maison-francis-kurkdjian', 'tobacco-vanille-tom-ford', 'angel-mugler', 'terre-dhermes-hermes', 'black-orchid-tom-ford', 'santal-33-le-labo', 'jadore-dior'].map(id => PID[id]).filter(Boolean);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-rail]'); if (!b) return;
  const r = document.getElementById(b.dataset.rail); if (r) r.scrollBy({ left: +b.dataset.dir * r.clientWidth * .8, behavior: 'smooth' });
});
const drawer = (href, f, title, sub) => `<a class="drawer" href="${href}"><span class="tab">${sq(f)}${title}</span><span class="dsub">${sub}</span></a>`;

function home() {
  const sa = PID['sauvage-dior'], sb = PID['luna-rossa-carbon-prada'], la = PID['tobacco-vanille-tom-ford'], lb = PID['neroli-portofino-tom-ford'];
  const simAB = Math.round(simScore(sa, sb) * 100), lay = layer(la, lb);
  const quick = ['oud', 'rose', 'saffron', 'vanilla', 'amber', 'bergamot'].filter(n => NOTE[n]);
  const el = page(`
<section class="hero">
  <div class="hero-text">
    <h1>ديوان العطر</h1>
    <p class="lede">العطّار في لغتنا صانع العطر وحافظ الأعشاب معًا. هنا ${AR(P.length)} عطرًا من دور العالم والخليج، كلٌّ منها مفكّك إلى مطلعه وقلبه وقراره، ومعها ${AR(NOTE_LIST.length)} مكوّنًا في أدراجها.</p>
    <form class="hero-search" id="hsearch" role="search"><input id="hq" type="search" autocomplete="off" placeholder="اسم عطر، أو دار، أو مكوّن…" aria-label="ابحث في الديوان"><button type="submit">ابحث</button></form>
    <p class="quick">أو افتح درجًا: ${quick.map(n => `<a href="#/note/${n}">${esc(NOTE[n].ar)}</a>`).join('، ')}</p>
  </div>
  <aside class="rx" aria-label="عطر من الديوان">
    <div class="rx-top"><span>من رفوف العطّار</span><button class="link" id="rxNext">عطر آخر</button></div>
    <div id="rxBody"></div>
  </aside>
</section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">ثلاثة أسئلة يجيب عنها الديوان</h2></div>
  <div class="ways">
    <a class="way" href="#/similar/${sa.id}"><div class="way-demo">${vial(sa)}${vial(sb)}<b>${AR(simAB)}٪</b></div><h3 class="h3">ماذا يشبه عطري؟</h3><p>${esc(sa.name)} و${esc(sb.name)} متشابهان بنسبة ${AR(simAB)}٪، محسوبة من المكوّنات ومواقعها في القصيدة.</p></a>
    <a class="way" href="#/layering/${la.id}/${lb.id}"><div class="way-demo">${vial(la)}<span class="op">+</span>${vial(lb)}<b>${AR(lay.s)}<small>من ١٠٠</small></b></div><h3 class="h3">هل يتناغم عطران؟</h3><p>${esc(la.name)} مع ${esc(lb.name)}: ${lay.label}. ونخبرك أيهما يُرشّ أولًا.</p></a>
    <a class="way" href="#/compose"><div class="way-demo way-pyr"><div><b>المطلع</b>برغموت، زعفران</div><div><b>القلب</b>ورد، ياسمين</div><div><b>القرار</b>عود، عنبر</div></div><h3 class="h3">أي عطر فيه ما أحب؟</h3><p>اختر مكوّنات لكل بيت، ونرتّب لك العطور الأقرب إلى فكرتك.</p></a>
  </div>
</section>

<section class="sec">
  <div class="sec-head"><div><h2 class="h2">أدراج العائلات</h2><p>العطر الذي تزيد فيه عائلة على الثلث يجده في درجها.</p></div><a class="link" href="#/notes">كل المكوّنات</a></div>
  <div class="drawers">${Object.values(FAM).map(f => drawer(`#/explore?acc=${f.id}`, f.id, f.ar, AR(P.filter(p => p.acc.some(a => a.f === f.id && a.v >= 30)).length) + ' عطرًا')).join('')}</div>
</section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">عطور صنعت تاريخها</h2>${railBtns('r1')}</div>
  ${rail(ICONIC.map(p => card(p)).join(''), 'r1')}
</section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">من دور الخليج والشرق</h2><div style="display:flex;gap:18px;align-items:center"><a class="link" href="#/explore?type=a">الكل</a>${railBtns('r2')}</div></div>
  ${rail(P.filter(p => p.type === 'a' || p.brand === 'Amouage').map(p => card(p)).join(''), 'r2')}
</section>`);
  let i = 0;
  const show = () => { const p = FEATURED[i]; $('#rxBody', el).innerHTML = `${figure(p)}<div class="rx-foot"><a class="rx-name" translate="no" href="#/p/${p.id}">${esc(p.name)}</a><span>${esc(p.brand)}، ${YR(p.year)}</span></div>`; };
  show();
  $('#rxNext', el).addEventListener('click', () => { i = (i + 1) % FEATURED.length; show(); });
  $('#hsearch', el).addEventListener('submit', e => { e.preventDefault(); const q = $('#hq', el).value.trim(); location.hash = '#/explore' + (q ? '?q=' + encodeURIComponent(q) : ''); });
}

/* العطور */
const DECADES = [['old', 'قبل ١٩٩٠', y => y < 1990], ['90', 'التسعينيات', y => y >= 1990 && y < 2000], ['00', '٢٠٠٠ إلى ٢٠٠٩', y => y >= 2000 && y < 2010], ['10', '٢٠١٠ إلى ٢٠١٩', y => y >= 2010 && y < 2020], ['20', '٢٠٢٠ وما بعد', y => y >= 2020]];
const SORTS = { new: ['الأحدث', (a, b) => b.year - a.year], old: ['الأقدم', (a, b) => a.year - b.year], az: ['أبجديًا', (a, b) => a.name.localeCompare(b.name)], house: ['حسب الدار', (a, b) => a.brand.localeCompare(b.brand) || b.year - a.year] };
function explore(_, q) {
  const st = { q: q.get('q') || '', g: (q.get('g') || '').split(',').filter(Boolean), type: (q.get('type') || '').split(',').filter(Boolean),
    acc: (q.get('acc') || '').split(',').filter(Boolean), dec: (q.get('dec') || '').split(',').filter(Boolean), brand: q.get('brand') || '', sort: q.get('sort') || 'new' };
  const opt = (k, v, label, pre = '') => `<button class="opt" data-k="${k}" data-v="${v}"><span class="box"></span>${pre}${label}</button>`;
  const el = page(`${head('العطور', 'صفِّ بالجنس ونوع الدار والعائلة والحقبة. طبقات كل قارورة هي مطلع العطر وقلبه وقراره.')}
<div class="explore">
  <aside class="filters" id="filters">
    <div class="f-group"><input class="field" id="fq" type="search" autocomplete="off" aria-label="ابحث بالاسم أو المكوّن" placeholder="ابحث بالاسم أو المكوّن…" value="${esc(st.q)}"></div>
    <div class="f-group"><h4>لمن</h4>${Object.entries(GENDER).map(([k, v]) => opt('g', k, v)).join('')}</div>
    <div class="f-group"><h4>نوع الدار</h4>${Object.entries(TYPE).map(([k, v]) => opt('type', k, v)).join('')}</div>
    <div class="f-group"><h4>العائلة</h4>${Object.values(FAM).map(f => opt('acc', f.id, f.ar, sq(f.id))).join('')}</div>
    <div class="f-group"><h4>الحقبة</h4>${DECADES.map(([k, v]) => opt('dec', k, v)).join('')}</div>
    <div class="f-group"><h4>الدار</h4><select class="field" id="fbrand"><option value="">كل الدور</option>${BRAND_LIST.map(b => `<option ${b === st.brand ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>
  </aside>
  <section>
    <div class="toolbar"><p class="count-line"><span class="count" id="cnt"></span> عطرًا</p>
      <div class="tb-tools"><button class="btn btn-sm filter-toggle" id="ftog" aria-controls="filters">التصفية</button><button class="link" id="freset">مسح التصفية</button>
      <select class="field" id="fsort" aria-label="الترتيب">${Object.entries(SORTS).map(([k, [v]]) => `<option value="${k}" ${k === st.sort ? 'selected' : ''}>${v}</option>`).join('')}</select></div></div>
    <div class="grid" id="res"></div>
  </section>
</div>`);
  const sync = () => {
    $$('.opt', el).forEach(b => b.classList.toggle('on', st[b.dataset.k].includes(b.dataset.v)));
    const qq = norm(st.q.trim());
    const res = P.filter(p => (!qq || p.q.includes(qq)) && (!st.g.length || st.g.includes(p.g)) && (!st.type.length || st.type.includes(p.type))
      && st.acc.every(f => (p.acc.find(a => a.f === f) || { v: 0 }).v >= 30) && (!st.dec.length || st.dec.some(d => DECADES.find(x => x[0] === d)[2](p.year)))
      && (!st.brand || p.brand === st.brand)).sort(SORTS[st.sort][1]);

    $('#cnt', el).textContent = AR(res.length);
    $('#res', el).innerHTML = res.length ? res.map(p => card(p)).join('') : empty('لا عطر بهذه المواصفات', 'خفّف التصفية أو جرّب كلمة أخرى.');
    const params = new URLSearchParams();
    for (const k of ['g', 'type', 'acc', 'dec']) if (st[k].length) params.set(k, st[k].join(','));
    if (st.q) params.set('q', st.q); if (st.brand) params.set('brand', st.brand); if (st.sort !== 'new') params.set('sort', st.sort);
    history.replaceState(null, '', '#/explore' + (params.toString() ? '?' + params : ''));
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const arr = st[b.dataset.k], i = arr.indexOf(b.dataset.v); i < 0 ? arr.push(b.dataset.v) : arr.splice(i, 1); sync();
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
  own: '<svg viewBox="0 0 24 24"><path d="M10 3h4v4l3 3v10H7V10l3-3z"/></svg>',
  tried: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  want: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
};
function perfume([id]) {
  const p = PID[id]; if (!p) return notFound();
  const sims = similarTo(p).slice(0, 10), partners = bestPartners(p).slice(0, 4);
  const sameHouse = P.filter(q => q.brand === p.brand && q !== p);
  const cmp = p.compare && PNAME[p.compare], cmpBy = P.filter(q => q.compare === p.name);
  const el = page(`
<section class="pf">
  <div class="pf-info">
    <a class="pf-house" href="#/explore?brand=${encodeURIComponent(p.brand)}">${esc(p.brand)}</a>
    <h1 class="pf-name" translate="no">${esc(p.name)}</h1>
    <div class="facts"><div><span>السنة</span><b>${YR(p.year)}</b></div><div><span>لمن</span><b>${GENDER[p.g]}</b></div><div><span>الدار</span><b>${TYPE[p.type].replace('دار ', '')}</b></div><div><span>البلد</span><b>${esc(p.country)}</b></div></div>
    ${p.perfumers.length ? `<p class="pf-perf">ركّبه ${p.perfumers.map(esc).join(' و')}.</p>` : ''}
    ${cmp ? `<p class="cmp">يُقارن كثيرًا بعطر <a href="#/p/${cmp.id}">${esc(cmp.name)}</a> من ${esc(cmp.brand)}.</p>` : ''}
    ${cmpBy.length ? `<p class="cmp">بدائل تُقارن به: ${cmpBy.map(q => `<a href="#/p/${q.id}">${esc(q.name)}</a>`).join('، ')}.</p>` : ''}
    <div class="actions">
      <button class="tg" data-list="owned">${ICON.own}أملكه</button>
      <button class="tg" data-list="tried">${ICON.tried}جرّبته</button>
      <button class="tg" data-list="want">${ICON.want}أتمنّاه</button>
    </div>
    <div class="rate"><span class="mute">تقييمي</span><div class="stars" id="stars">${[1, 2, 3, 4, 5].map(i => `<button data-r="${i}" aria-label="${AR(i)} من ٥">${ICON.star}</button>`).join('')}</div></div>
  </div>
  <div class="pf-fig">${figure(p)}</div>
</section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">أبيات العطر</h2><p>اضغط مكوّنًا لترى العطور التي بُنيت عليه.</p></div>
  ${poem(p)}
</section>

<section class="sec"><div class="two">
  <div><h2 class="h3 sub-h">نسب العائلات</h2>${accBars(p)}</div>
  <div><h2 class="h3 sub-h">دفتري</h2><textarea class="field" id="memo" placeholder="متى لبسته؟ كيف ثباته عليك؟" aria-label="ملاحظتك عن العطر">${esc(store.memo[p.id] || '')}</textarea><p class="fine">تُحفظ في هذا المتصفح فقط.</p></div>
</div></section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">أقرب أقاربه</h2><div style="display:flex;gap:18px;align-items:center"><a class="link" href="#/similar/${p.id}">الكل</a>${railBtns('rs')}</div></div>
  ${rail(sims.map(x => card(x.p, { pill: pct(x.s) })).join(''), 'rs')}
</section>

<section class="sec">
  <div class="sec-head"><h2 class="h2">يتناغم معه</h2><a class="link" href="#/layering/${p.id}">كل الثنائيات</a></div>
  <div class="grid g4">${partners.map(x => card(x.p, { pill: AR(x.r.s) + ' من ١٠٠', sub: esc(x.r.best.txt), href: `#/layering/${p.id}/${x.p.id}` })).join('')}</div>
</section>

${sameHouse.length ? `<section class="sec"><div class="sec-head"><h2 class="h2">من ${esc(p.brand)} أيضًا</h2>${railBtns('rh')}</div>${rail(sameHouse.map(q => card(q)).join(''), 'rh')}</section>` : ''}`);
  document.title = `${p.name}، ${p.brand} | ديوان العطر`;
  const syncShelf = () => { $$('.tg', el).forEach(b => { const on = has(b.dataset.list, p.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); $$('#stars button', el).forEach(b => b.classList.toggle('on', +b.dataset.r <= (store.rate[p.id] || 0))); };
  $$('.tg', el).forEach(b => b.addEventListener('click', () => {
    const on = toggle(b.dataset.list, p.id);
    if (on && b.dataset.list === 'owned' && has('want', p.id)) toggle('want', p.id);
    toast(on ? ({ owned: 'أُضيف إلى رفّك', tried: 'سُجّل في ما جرّبت', want: 'أُضيف إلى أمنياتك' })[b.dataset.list] : 'أُزيل من القائمة');
    syncShelf();
  }));
  $('#stars', el).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const r = +b.dataset.r; store.rate[p.id] = store.rate[p.id] === r ? 0 : r; save(); syncShelf(); });
  $('#memo', el).addEventListener('input', e => { store.memo[p.id] = e.target.value; save(); });
  syncShelf();
}

/* المكوّنات */
function notes(_, q) {
  const st = { f: q.get('f') || '', sort: q.get('sort') || 'n', q: '' };
  const el = page(`${head('أدراج المكوّنات', `${AR(NOTE_LIST.length)} مكوّنًا من الحمضيات حتى العود. افتح درجًا لترى ما يجاوره في القوارير، والعطور التي تحمله.`)}
<div class="fam-tabs" id="nfam"><button data-v="">الكل</button>${Object.values(FAM).map(f => `<button data-v="${f.id}">${sq(f.id)}${f.ar}</button>`).join('')}</div>
<div class="toolbar"><div class="tb-tools"><p class="count-line"><span class="count" id="ncnt"></span> مكوّنًا</p><input class="field" id="nq" type="search" autocomplete="off" placeholder="ورد، أو Vetiver…" aria-label="ابحث في المكوّنات" style="width:240px"></div>
<div class="seg" id="nsort"><button data-v="n">الأكثر حضورًا</button><button data-v="az">أبجديًا</button></div></div>
<div class="drawers sm" id="ngrid"></div>`);
  const sync = () => {
    $$('#nfam button', el).forEach(b => b.classList.toggle('on', b.dataset.v === st.f));
    $$('#nsort button', el).forEach(b => b.classList.toggle('on', b.dataset.v === st.sort));
    const qq = norm(st.q.trim());
    const list = NOTE_LIST.filter(n => (!st.f || st.f === n.fam) && (!qq || norm(n.ar + ' ' + n.en).includes(qq)))
      .sort(st.sort === 'az' ? (a, b) => a.ar.localeCompare(b.ar, 'ar') : (a, b) => b.n - a.n);
    $('#ncnt', el).textContent = AR(list.length);
    $('#ngrid', el).innerHTML = list.length ? list.map(n => drawer('#/note/' + n.id, n.fam, esc(n.ar), `<span class="lat">${esc(n.en)}</span><span>${AR(n.n)}</span>`)).join('') : empty('لا مكوّن بهذا الاسم', 'جرّب الاسم بالعربية أو الإنجليزية.');
    const params = new URLSearchParams(); if (st.f) params.set('f', st.f); if (st.sort !== 'n') params.set('sort', st.sort);
    history.replaceState(null, '', '#/notes' + (params.toString() ? '?' + params : ''));
  };
  $('#nfam', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.f = b.dataset.v; sync(); } });
  $('#nsort', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.sort = b.dataset.v; sync(); } });
  $('#nq', el).addEventListener('input', e => { st.q = e.target.value; sync(); });
  sync();
}

function note([id], q) {
  const n = NOTE[id]; if (!n || !n.n) return notFound();
  const co = {}; P.filter(p => p.all.includes(id)).forEach(p => p.all.forEach(m => { if (m !== id) co[m] = (co[m] || 0) + 1; }));
  const pairs = Object.entries(co).sort((a, b) => b[1] - a[1]).slice(0, 18);
  let tier = q.get('t') || 'all';
  const el = page(`<header class="page-head note-head"><span class="jar" style="background:${FAM[n.fam].c}" aria-hidden="true"><span class="lat">${esc(n.en)}</span></span>
<div><h1 class="h1">${esc(n.ar)}</h1><p class="lede">من درج <a href="#/notes?f=${n.fam}">${FAM[n.fam].ar}</a>. يظهر في ${AR(n.n)} عطرًا: ${n.t.map((c, i) => `${AR(c)} في ${TIERS[i]}`).join('، و')}.</p>
<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-sm" href="#/compose?mode=combo&n=${id}">ابحث به مع غيره</a><a class="btn btn-sm" href="#/compose?mode=pyramid&b=${id}">ابنِ عطرًا حوله</a></div></div></header>
<section><h2 class="h3 sub-h">يجاوره في القوارير</h2><div class="inline-list">${pairs.map(([m, c]) => `<a href="#/compose?mode=combo&n=${id},${m}">${esc(NOTE[m].ar)}<span class="c">${AR(c)}</span></a>`).join('')}</div></section>
<section class="sec"><div class="toolbar"><h2 class="h2">عطور فيها ${esc(n.ar)}</h2>
<div class="seg" id="tseg"><button data-v="all">الكل</button>${TIERS.map((t, i) => `<button data-v="${i}">${t}</button>`).join('')}</div></div><div class="grid" id="ng"></div></section>`);
  document.title = `${n.ar} | ديوان العطر`;
  const sync = () => {
    $$('#tseg button', el).forEach(b => b.classList.toggle('on', b.dataset.v === tier));
    const list = P.filter(p => tier === 'all' ? p.all.includes(id) : p.tiers[+tier].includes(id)).sort((a, b) => b.year - a.year);
    $('#ng', el).innerHTML = list.length ? list.map(p => card(p, { pill: TIERS[p.tiers.findIndex(t => t.includes(id))] })).join('') : empty('لا عطور هنا', 'لا يظهر هذا المكوّن في هذا البيت من القصيدة.');
  };
  $('#tseg', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tier = b.dataset.v; sync(); } });
  sync();
}

/* يشبهه */
function similar([id]) {
  const p = id && PID[id];
  const el = page(`${head('ماذا يشبه عطري؟', 'نقارن كل مكوّن ووزنه وموقعه في القصيدة، ثم نحسب نسبة التشابه بين عطرك وبقية الديوان.')}
<div class="narrow" id="pick"></div><div id="out"></div>`);
  const out = $('#out', el), pk = $('#pick', el);
  if (!p) {
    pk.append(picker({ placeholder: 'اكتب اسم عطر تحبه', search: q => searchPerfumes(q), onPick: v => location.hash = '#/similar/' + v.id }));
    out.innerHTML = `<h2 class="h3 sub-h">أو ابدأ بواحد من هذه</h2><div class="grid">${FEATURED.map(x => card(x, { href: '#/similar/' + x.id })).join('')}</div>`;
    return;
  }
  pk.innerHTML = chosen(p);
  $('[data-clear]', pk).addEventListener('click', () => location.hash = '#/similar');
  out.innerHTML = `<div class="grid">${similarTo(p).slice(0, 24).map(x => card(x.p, { pill: pct(x.s), sub: 'يشتركان في ' + (x.p.all.filter(n => p.all.includes(n)).slice(0, 3).map(n => NOTE[n].ar).join('، ') || 'العائلات') })).join('')}</div>`;
}

/* الطبقات */
function layering([a, b]) {
  const A = a && PID[a], B = b && PID[b];
  const el = page(`${head('هل يتناغم عطران؟', 'اختر عطرين لنقرأ انسجامهما وأيهما يُرشّ أولًا، أو اختر عطرًا واحدًا لنقترح عليه رفيقًا.')}
<div class="duo"><div id="pa"></div><div class="plus">+</div><div id="pb"></div></div><div id="lout"></div>`);
  const slot = (box, cur, other, pos) => {
    if (cur) { box.innerHTML = chosen(cur); $('[data-clear]', box).addEventListener('click', () => location.hash = '#/layering' + (other ? '/' + other.id : '')); }
    else box.append(picker({ placeholder: pos ? 'العطر الثاني' : 'العطر الأول', search: q => searchPerfumes(q, other ? [other.id] : []),
      onPick: v => location.hash = '#/layering/' + (pos ? (other ? other.id + '/' : '') + v.id : v.id + (other ? '/' + other.id : '')) }));
  };
  slot($('#pa', el), A, B, 0); slot($('#pb', el), B, A, 1);
  const out = $('#lout', el);
  if (A && B) {
    const r = layer(A, B);
    const mixP = { tiers: [0, 1, 2].map(i => uniq([...r.first.tiers[i], ...r.second.tiers[i]])) };
    out.innerHTML = `<div class="blend"><div class="blend-art">${vial(A)}<span class="op">+</span>${vial(B)}<span class="op">=</span>${vial(mixP, 'vial big')}</div>
<div><p class="score">${AR(r.s)}<small>من ١٠٠</small></p><h2 class="verdict">${r.label}</h2><p class="lede" style="margin:0">${esc(r.best.txt)}.</p>${r.note ? `<p class="mute">${r.note}</p>` : ''}
<p class="order">رُشّ <a href="#/p/${r.first.id}">${esc(r.first.name)}</a> أولًا على البشرة، ثم <a href="#/p/${r.second.id}">${esc(r.second.name)}</a> فوقه بلمسة أخف. الأثقل يثبّت، والأخف يضيء.</p>
${r.shared.length ? `<h3 class="h3 sub-h" style="margin-top:24px">مكوّنات مشتركة</h3><div class="inline-list">${r.shared.map(n => `<a href="#/note/${n}">${esc(NOTE[n].ar)}</a>`).join('')}</div>` : '<p class="fine" style="margin-top:22px">لا مكوّنات مشتركة. الانسجام هنا من تكامل العائلات.</p>'}</div></div>
<div class="two sec">${[A, B].map(x => `<div><h3 class="pf-sub">${esc(x.name)}</h3><p class="mute" style="margin:0 0 14px">${esc(x.brand)}</p>${accBars(x, 5)}</div>`).join('')}</div>`;
  } else if (A || B) {
    const x = A || B;
    out.innerHTML = `<div class="sec-head sec"><h2 class="h2">ما يتناغم مع ${esc(x.name)}</h2></div>
<div class="grid">${bestPartners(x).slice(0, 12).map(y => card(y.p, { pill: AR(y.r.s) + ' من ١٠٠', sub: `${y.r.label}: ${esc(y.r.best.txt)}`, href: `#/layering/${x.id}/${y.p.id}` })).join('')}</div>`;
  } else {
    const ideas = [['tobacco-vanille-tom-ford', 'neroli-portofino-tom-ford'], ['oud-wood-tom-ford', 'baccarat-rouge-540-maison-francis-kurkdjian'], ['khamrah-lattafa', 'terre-dhermes-hermes'], ['santal-33-le-labo', 'delina-parfums-de-marly']].filter(([x, y]) => PID[x] && PID[y]);
    out.innerHTML = `<div class="sec-head sec"><h2 class="h2">ثنائيات للتجربة</h2></div>
<div class="ways ways-4">${ideas.map(([x, y]) => { const r = layer(PID[x], PID[y]); return `<a class="way" href="#/layering/${x}/${y}"><div class="way-demo">${vial(PID[x])}<span class="op">+</span>${vial(PID[y])}<b>${AR(r.s)}<small>من ١٠٠</small></b></div><h3 class="pf-sub">${esc(PID[x].name)} و${esc(PID[y].name)}</h3><p>${r.label}</p></a>`; }).join('')}</div>`;
  }
}

/* ابنِ عطرك */
function compose(_, q) {
  const mode = q.get('mode') === 'combo' ? 'combo' : 'pyramid';
  const tiersSel = [(q.get('t') || '').split(',').filter(id => NOTE[id]), (q.get('h') || '').split(',').filter(id => NOTE[id]), (q.get('b') || '').split(',').filter(id => NOTE[id])];
  const combo = (q.get('n') || '').split(',').filter(id => NOTE[id]);
  let any = q.get('any') === '1';
  const el = page(`${head('أي عطر فيه ما أحب؟', 'اختر مكوّنات لكل بيت من القصيدة، أو ابحث عن العطور التي تجمع مكوّنات بعينها.')}
<div class="tabs"><button data-m="pyramid" class="${mode === 'pyramid' ? 'on' : ''}">بناء القصيدة</button><button data-m="combo" class="${mode === 'combo' ? 'on' : ''}">البحث بالمكوّنات</button></div>
<div id="cbody"></div><div id="cres" style="margin-top:56px"></div>`);
  $('.tabs', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) location.hash = '#/compose?mode=' + b.dataset.m; });
  const body = $('#cbody', el), res = $('#cres', el);
  const chip = (n, extra = '') => `<button data-rm="${n}" ${extra} aria-label="أزل ${esc(NOTE[n].ar)}">${sq(NOTE[n].fam)}${esc(NOTE[n].ar)}</button>`;
  const url = () => {
    const ps = new URLSearchParams({ mode });
    if (mode === 'pyramid') ['t', 'h', 'b'].forEach((k, i) => tiersSel[i].length && ps.set(k, tiersSel[i].join(',')));
    else { if (combo.length) ps.set('n', combo.join(',')); if (any) ps.set('any', '1'); }
    history.replaceState(null, '', '#/compose?' + ps);
  };
  const results = () => {
    url();
    if (mode === 'pyramid') {
      const total = tiersSel.flat().length;
      if (!total) { res.innerHTML = empty('ابدأ بمكوّن واحد', 'اختر ولو مكوّنًا في أي بيت، وستظهر العطور الأقرب فورًا.'); return; }
      const list = P.map(p => { let s = 0; tiersSel.forEach((t, ti) => t.forEach(n => { if (p.tiers[ti].includes(n)) s += 1; else if (p.all.includes(n)) s += .5; })); return { p, s: s / total }; })
        .filter(x => x.s > 0).sort((a, b) => b.s - a.s || b.p.year - a.p.year).slice(0, 36);
      res.innerHTML = `<div class="toolbar"><h2 class="h3">الأقرب لقصيدتك</h2><span class="fine">التطابق في البيت نفسه يُحسب كاملًا، وفي بيت آخر نصفًا.</span></div>` +
        (list.length ? `<div class="grid">${list.map(x => card(x.p, { pill: pct(x.s) })).join('')}</div>` : empty('لا عطر يطابق', 'جرّب مكوّنات أشيع.'));
    } else {
      if (!combo.length) { res.innerHTML = empty('اختر مكوّنين أو أكثر', 'مثلًا: ورد وعود، أو فانيليا وتبغ.'); return; }
      const list = P.map(p => ({ p, m: combo.filter(n => p.all.includes(n)).length })).filter(x => any ? x.m > 0 : x.m === combo.length).sort((a, b) => b.m - a.m || b.p.year - a.p.year);
      res.innerHTML = `<div class="toolbar"><p class="count-line"><span class="count">${AR(list.length)}</span> عطرًا ${any ? 'فيها أيٌّ منها' : 'تجمعها كلها'}</p></div>` +
        (list.length ? `<div class="grid">${list.map(x => card(x.p, { pill: any ? AR(x.m) + ' من ' + AR(combo.length) : null })).join('')}</div>` : empty('لا عطر يجمعها كلها', 'جرّب «أيٌّ منها» أو احذف مكوّنًا.'));
    }
  };
  if (mode === 'pyramid') {
    body.innerHTML = `<div class="tiers3">${TIERS.map((t, i) => `<div class="tier"><h3>${t}</h3><p>${TIER_SUB[i]}</p><div data-pk="${i}"></div><div class="sel" data-sel="${i}"></div></div>`).join('')}</div>`;
    const draw = i => { $(`[data-sel="${i}"]`, body).innerHTML = tiersSel[i].map(n => chip(n, `data-ti="${i}"`)).join(''); };
    TIERS.forEach((_, i) => { $(`[data-pk="${i}"]`, body).append(picker({ placeholder: 'أضف مكوّنًا', search: qq => searchNotes(qq, tiersSel[i]), onPick: v => { tiersSel[i].push(v.id); draw(i); results(); } })); draw(i); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (!b) return; const i = +b.dataset.ti; tiersSel[i] = tiersSel[i].filter(n => n !== b.dataset.rm); draw(i); results(); });
  } else {
    body.innerHTML = `<div class="combo-bar"><div id="cpk"></div><div class="seg" id="anyseg"><button data-v="0">تجمعها كلها</button><button data-v="1">أيٌّ منها</button></div></div><div class="sel" id="csel"></div>`;
    const draw = () => { $('#csel', body).innerHTML = combo.map(n => chip(n)).join(''); $$('#anyseg button', body).forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === any)); };
    $('#cpk', body).append(picker({ placeholder: 'أضف مكوّنًا: زعفران، Rose', search: qq => searchNotes(qq, combo), onPick: v => { combo.push(v.id); draw(); results(); } }));
    body.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { combo.splice(combo.indexOf(b.dataset.rm), 1); draw(); results(); } const s = e.target.closest('#anyseg button'); if (s) { any = s.dataset.v === '1'; draw(); results(); } });
    draw();
  }
  results();
}

/* رفّي */
const LISTS = { owned: 'أملكه', tried: 'جرّبته', want: 'أتمنّاه' };
const wall = ids => `<div class="grid">${ids.map(id => PID[id]).filter(Boolean).map(p => card(p)).join('')}</div>`;
const encodeShelf = () => btoa(unescape(encodeURIComponent(JSON.stringify({ n: store.name, o: store.owned.map(id => PID[id]?.i).filter(x => x != null), t: store.tried.map(id => PID[id]?.i).filter(x => x != null), w: store.want.map(id => PID[id]?.i).filter(x => x != null) })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
function shelf(_, q) {
  let tab = LISTS[q.get('tab')] ? q.get('tab') : 'owned';
  const el = page(`${head('رفّي', 'ما تملكه، وما جرّبته، وما تتمنّاه. يُحفظ في متصفحك، وتشاركه برابط يراه أصدقاؤك كما تراه.')}
<div class="tabs" id="stabs">${Object.entries(LISTS).map(([k, v]) => `<button data-t="${k}">${v}<span class="c">${AR(store[k].length)}</span></button>`).join('')}</div>
<div id="sbody"></div>
<div class="panels"><div class="panel"><h3 class="h3">شارك رفّك</h3><p>رابط واحد يحمل رفّك كاملًا، بلا حساب ولا تسجيل.</p>
<input class="field" id="sname" placeholder="اسمك على الرف (اختياري)" aria-label="اسمك على الرف" value="${esc(store.name)}" style="margin-bottom:16px"><button class="btn btn-ink btn-sm" id="share">انسخ رابط رفّي</button><p class="fine" id="shareOut" style="margin:14px 0 0;word-break:break-all"></p></div>
<div class="panel"><h3 class="h3">رتّب مجموعتك</h3><p>مبارزات ثنائية سريعة تكشف أحبّ عطورك إليك.</p><a class="btn btn-sm" href="#/rank">ابدأ الترتيب</a></div></div>`);
  const draw = () => {
    $$('#stabs button', el).forEach(b => b.classList.toggle('on', b.dataset.t === tab));
    const ids = store[tab];
    $('#sbody', el).innerHTML = ids.length ? wall(ids) : empty('الرف فارغ', 'افتح صفحة أي عطر واضغط «' + LISTS[tab] + '» ليظهر هنا.', '<a class="btn btn-ink btn-sm" href="#/explore">تصفّح العطور</a>');
    history.replaceState(null, '', '#/shelf' + (tab !== 'owned' ? '?tab=' + tab : ''));
  };
  $('#stabs', el).addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; draw(); } });
  $('#sname', el).addEventListener('input', e => { store.name = e.target.value.slice(0, 40); save(); });
  $('#share', el).addEventListener('click', async () => {
    if (!store.owned.length && !store.tried.length && !store.want.length) return toast('أضف عطرًا إلى رفّك أولًا');
    const link = location.href.split('#')[0] + '#/s/' + encodeShelf();
    try { await navigator.clipboard.writeText(link); toast('نُسخ الرابط'); } catch { $('#shareOut', el).textContent = link; toast('انسخ الرابط من تحت الزر'); }
  });
  draw();
}
function sharedShelf([data]) {
  let d; try { d = JSON.parse(decodeURIComponent(escape(atob(data.replace(/-/g, '+').replace(/_/g, '/'))))); } catch { return notFound(); }
  const ids = k => (d[k] || []).map(i => P[i]?.id).filter(Boolean);
  page(`${head(d.n ? `رفّ ${esc(d.n)}` : 'رفّ صديق', 'نسخة للقراءة فقط من رفّ شاركه أحدهم معك.')}
${Object.entries(LISTS).map(([k, v]) => ids(k[0]).length ? `<section style="margin-bottom:64px"><div class="toolbar"><h2 class="h3">${v}</h2><span class="count">${AR(ids(k[0]).length)}</span></div>${wall(ids(k[0]))}</section>` : '').join('')}
<a class="btn btn-ink" href="#/shelf">ابنِ رفّك أنت</a>`);
}

/* ترتيبي */
function rank() {
  const pool = uniq([...store.owned, ...store.tried]).filter(id => PID[id]);
  const el = page(`${head('مبارزة العطور', 'عطران أمامك، اختر الأحبّ إليك. بعد عدة جولات يستقر ترتيب مجموعتك.')}<div id="rbody"></div>`);
  const body = $('#rbody', el);
  if (pool.length < 2) { body.innerHTML = empty('تحتاج عطرين على الأقل', 'أضف إلى رفّك ما تملكه أو جرّبته، ثم عُد هنا.', '<a class="btn btn-ink btn-sm" href="#/explore">تصفّح العطور</a>'); return; }
  const elo = id => store.elo[id] || 1000;
  let confirmReset = false;
  const next = () => {
    const sorted = pool.slice().sort((a, b) => (store.cmp[a] || 0) - (store.cmp[b] || 0) || Math.random() - .5);
    const a = sorted[0]; const rest = pool.filter(x => x !== a).sort((x, y) => Math.abs(elo(x) - elo(a)) - Math.abs(elo(y) - elo(a)));
    return [PID[a], PID[rest[Math.floor(Math.random() * Math.min(3, rest.length))]]];
  };
  const draw = () => {

    const [a, b] = next();
    const total = Object.values(store.cmp).reduce((s, x) => s + x, 0) / 2;
    const asBtn = (p, o) => `<button class="duel-pick" data-win="${p.id}" data-lose="${o.id}" aria-label="أختار ${esc(p.name)}">${card(p).replace('<a ', '<span ').replace(/<\/a>$/, '</span>').replace(/<(\/?)(div|b|p)( |>)/g, '<$1span$3')}</button>`;
    body.innerHTML = `<p class="mute duel-round">الجولة ${AR(Math.round(total) + 1)}. أيهما تختار؟</p>
<div class="duel">${asBtn(a, b)}<div class="or">أم</div>${asBtn(b, a)}</div>
<div class="duel-tools"><button class="link" id="skip">تخطَّ</button><button class="link" id="rreset">${confirmReset ? 'اضغط مرة أخرى للتأكيد' : 'صفّر الترتيب'}</button></div>
<div class="board">${pool.slice().sort((x, y) => elo(y) - elo(x)).map((id, i) => `<a href="#/p/${id}"><span class="rk">${AR(i + 1)}</span>${mini(PID[id])}<span class="n" translate="no">${esc(PID[id].name)}</span><span class="s">${AR(Math.round(elo(id)))}</span></a>`).join('')}</div>`;
  };
  body.addEventListener('click', e => {
    const d = e.target.closest('[data-win]');
    if (d) {
      const w = d.dataset.win, l = d.dataset.lose, ew = 1 / (1 + 10 ** ((elo(l) - elo(w)) / 400));
      store.elo[w] = elo(w) + 32 * (1 - ew); store.elo[l] = elo(l) - 32 * (1 - ew);
      store.cmp[w] = (store.cmp[w] || 0) + 1; store.cmp[l] = (store.cmp[l] || 0) + 1; save();
      d.classList.add('won'); setTimeout(draw, 220);
    }
    if (e.target.id === 'skip') { confirmReset = false; draw(); }
    if (e.target.id === 'rreset') { if (confirmReset) { store.elo = {}; store.cmp = {}; save(); confirmReset = false; toast('صُفّر الترتيب'); } else confirmReset = true; draw(); }
  });
  draw();
}

function about() {
  page(`${head('عن الديوان', 'ديوان العطر مشروع عربي مستقل، صُنع ليجيب عن أسئلة بسيطة: بماذا يفوح هذا العطر؟ ماذا يشبه؟ وماذا يناسب ما عندي؟')}
<div class="prose">
<p>في الشعر العربي تُبنى القصيدة من مطلعٍ يشدّ السامع، وأبياتٍ تحمل المعنى، وقرارٍ تستقر عليه القافية. والعطر كذلك: <b>مطلعه</b> نفحات خفيفة تتبخر في الدقائق الأولى، و<b>قلبه</b> روحه التي تظهر بعدها، و<b>قراره</b> القاعدة التي تبقى على الجلد ساعات.</p>
<p>لذلك نرسم كل عطر قارورةً من ثلاث طبقات: القرار في القاع، والقلب فوقه، والمطلع في الأعلى. لون كل طبقة هو العائلة الغالبة على مكوّنات ذلك البيت، وارتفاعها يتبع عددها.</p>
<p>لا نبيع العطور، ولا تدفع أي دار مقابل الظهور. رفّك وتقييماتك وملاحظاتك تبقى في متصفحك وحده، ولا تغادره إلا إذا شاركت رابط رفّك بنفسك.</p>
<div class="flist">
<div><b>ماذا يشبه عطري؟</b><span>نسبة تشابه بين أي عطرين من مكوّناتهما وأوزانها ومواقعها.</span></div>
<div><b>هل يتناغم عطران؟</b><span>تكامل العائلات بين عطرين، وأيهما يُرشّ أولًا.</span></div>
<div><b>بناء القصيدة</b><span>اختر مكوّنات لكل بيت، ونرتّب لك أقرب العطور.</span></div>
<div><b>البحث بالمكوّنات</b><span>العطور التي تجمع ما تريده بالضبط، أو أيًّا منه.</span></div>
<div><b>رفّي</b><span>ما تملكه وما جرّبته وما تتمنّاه، مع رابط للمشاركة.</span></div>
<div><b>مبارزة العطور</b><span>مبارزات ثنائية بنظام «إيلو» تكشف ترتيب مجموعتك.</span></div>
</div>
<p class="fine">المكوّنات مأخوذة من الأوصاف المنشورة لكل عطر، وقد تختلف بين التركيزات والإصدارات. أسماء العطور والدور ملك لأصحابها، والديوان غير تابع لأيٍّ منها.</p>
</div>`);
}

function notFound() {
  page(`<div class="nf"><h1 class="h1">تبخّرت هذه الصفحة</h1><p class="lede">لم نجد ما تبحث عنه في الأدراج. ربما تغيّر الرابط.</p><div style="margin-top:28px"><a class="btn btn-ink" href="#/">عُد إلى الديوان</a></div></div>`);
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
  document.title = 'ديوان العطر';
  $('#nav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  let hit = false;
  for (const [re, fn, nav] of ROUTES) {
    const m = path.match(re);
    if (m) { fn(m.slice(1).map(x => x && decodeURIComponent(x)), new URLSearchParams(qs || '')); $$('.nav a').forEach(a => { const on = a.dataset.nav === nav; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); hit = true; break; }
  }
  if (!hit) notFound();
  if (path !== lastPath) window.scrollTo({ top: 0, behavior: 'instant' });
  lastPath = path;
}
window.addEventListener('hashchange', route);

/* ───────── البحث الشامل ───────── */
const PAGES = [['العطور', '#/explore'], ['أدراج المكوّنات', '#/notes'], ['ماذا يشبه عطري؟', '#/similar'], ['هل يتناغم عطران؟', '#/layering'], ['بناء القصيدة', '#/compose'], ['البحث بالمكوّنات', '#/compose?mode=combo'], ['رفّي', '#/shelf'], ['مبارزة العطور', '#/rank'], ['عن الديوان', '#/about']];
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
  sec('عطور', ps.map(p => [`${mini(p)}<span class="t"><span class="l" translate="no">${esc(p.name)}</span></span><span class="s">${esc(p.brand)}</span>`, '#/p/' + p.id]));
  sec('مكوّنات', ns.map(n => [`${sq(n.fam)}<span class="t">${esc(n.ar)} <span class="lat s">${esc(n.en)}</span></span><span class="s">${AR(n.n)}</span>`, '#/note/' + n.id]));
  sec('دور', bs.map(b => [`<span class="t l">${esc(b)}</span><span class="s">${AR(P.filter(p => p.brand === b).length)} عطور</span>`, '#/explore?brand=' + encodeURIComponent(b)]));
  sec('صفحات', pg.map(([t, href]) => [`<span class="t">${t}</span>`, href]));
  palList.innerHTML = html || `<div class="empty" style="margin:16px">لا نتائج لـ «${esc(palIn.value)}»</div>`;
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
$('#palClose').addEventListener('click', closePal);
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); openPal(); }
  else if (e.key === 'Escape' && !pal.hidden) closePal();
});
$('#openSearch').addEventListener('click', openPal);

/* ───────── المظهر والقائمة ───────── */
const root = document.documentElement;
const setTheme = t => { root.dataset.theme = t; try { localStorage.setItem('diwan-mode', t); } catch {} $('meta[name=theme-color]').content = t === 'night' ? '#0f1d17' : '#fcfcfa'; $('#themeBtn').setAttribute('aria-label', t === 'night' ? 'الوضع النهاري' : 'الوضع الليلي'); };
let saved = null; try { saved = localStorage.getItem('diwan-mode'); } catch {}
setTheme(saved === 'night' ? 'night' : 'day');
$('#themeBtn').addEventListener('click', () => setTheme(root.dataset.theme === 'night' ? 'day' : 'night'));
$('#menuBtn').addEventListener('click', () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); });

route();
})();
