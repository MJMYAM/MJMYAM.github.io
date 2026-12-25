// Builds the personalised ATELIER 1:100 and SEQUENCE A-901 pages for each villa from its house-config.json.
// node build-pages.mjs [atelier|sequence] -> atelier-<id>/, sequence-<id>/ (project folders) and dist/*.html (single files)
import { readFileSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { STORIES } from './src/stories.js';
const here = new URL('.', import.meta.url).pathname;
const which = process.argv[2] || 'all';
const VILLAS = ['saad', 'my-villa'];

function configModule(id, story) {
  const cfg = JSON.parse(readFileSync(here + id + '/house-config.json', 'utf8'));
  return `// generated from ${id}/house-config.json and src/stories.js by build-pages.mjs\nexport default ${JSON.stringify({ cfg, story })};\n`;
}
function sub(html, pairs) {
  for (const [a, b] of pairs) { if (!html.includes(a)) throw new Error('missing text: ' + a.slice(0, 60)); html = html.split(a).join(b); }
  return html;
}

if (which === 'all' || which === 'atelier') for (const id of VILLAS) {
  const st = STORIES[id], T = st.text, out = here + 'atelier-' + id + '/';
  rmSync(out, { recursive: true, force: true });
  cpSync(here + 'atelier-src/', out, { recursive: true });
  cpSync(here + 'src/villa-parts.js', out + 'js/villa-parts.js');
  writeFileSync(out + 'js/villa-config.js', configModule(id, st));
  let html = readFileSync(out + 'index.html', 'utf8');
  html = sub(html, [
    ['<title data-id="th-modified">Atelier 1:100</title>', `<title>${T.title}</title>`],
    ['A house on a slope, cut from card at 1:100. Scroll down to the little figure.', T.sub],
    ['<span class="lv">LEVEL &plusmn;0.00M // LIVING</span><b>The living room</b><span class="nt">6.40 m to the ceiling. Oak floor, board-marked concrete, the south wall all glass.</span>', `<span class="lv">${T.room0[0]}</span><b>${T.room0[1]}</b><span class="nt">${T.room0[2]}</span>`],
    ['<span class="lv">LEVEL +3.20M // STUDY</span><b>The study</b><span class="nt">+3.20, over the living room. The model is still on the desk.</span>', `<span class="lv">${T.room1[0]}</span><b>${T.room1[1]}</b><span class="nt">${T.room1[2]}</span>`],
    ['House on a slope &nbsp;/&nbsp; 1:100 &nbsp;/&nbsp; mount board, 1.5 mm', T.foot],
    ['<span>House on a slope, 2026</span>', `<span>${T.meta}</span>`],
    ['Atelier 1:100 <i></i> Houses on difficult sites', `Atelier 1:100 <i></i> ${T.eyebrow}`],
    ['A white card model of a house on a slope, on an architect', `A white card model of ${T.meta.split(',')[0]}, on an architect`],
    ['Through the big glass into the living room, and up to the study', 'Down into the sunken court, into the living room, to the model on the table'],
  ]);
  html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${T.sub}">`);
  writeFileSync(out + 'index.html', html);
  console.log('built', out);
}

if (which === 'all' || which === 'sequence') for (const id of VILLAS) {
  const st = STORIES[id], T = st.seqText, out = here + 'sequence-' + id + '/';
  rmSync(out, { recursive: true, force: true });
  cpSync(here + 'sequence-src/', out, { recursive: true });
  cpSync(here + 'src/villa-parts.js', out + 'js/villa-parts.js');
  writeFileSync(out + 'js/villa-config.js', configModule(id, st));
  let html = readFileSync(out + 'index.html', 'utf8');
  html = sub(html, [
    ['<title>Sequence // Sheet A-901</title>', `<title>${T.title}</title>`],
    ['Construction sequence // Hillside residence // Sheet A-901', T.sub],
    ['We design and build architectural homes on sloped ground. Every phase engineered and scheduled before excavation begins.', T.sub2],
  ]);
  writeFileSync(out + 'index.html', html);
  console.log('built', out);
}
