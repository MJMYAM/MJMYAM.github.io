// Builds one self-contained index.html per house (Three.js r160 inlined) — node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const rd = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const three = rd('./vendor/three/three.module.min.js');
const sha = createHash('sha256').update(three).digest('hex');
if (sha !== '3e690ac7d180b0aadf0891bea39eec643e29e2d3e75c99b18689518665f69ba6') throw new Error('three.module.min.js r160 checksum mismatch: ' + sha);
// turn `export{a as B,...}` into a THREE namespace object
const ex = three.lastIndexOf('export{');
const body = three.slice(0, ex);
const list = three.slice(ex + 7, three.indexOf('}', ex));
const pairs = list.split(',').map(s => s.trim().split(/\s+as\s+/)).map(([a, b]) => `${b || a}:${a}`);
const threeNs = `const THREE=(()=>{\n${body}\nreturn Object.freeze({${pairs.join(',')}});\n})();\n`;
let orbit = rd('./vendor/three/OrbitControls.js');
orbit = orbit.replace(/import\s*\{([^}]+)\}\s*from\s*'three';/, (_, names) => `const {${names.replace(/\s+/g, ' ')}} = THREE;`)
             .replace(/export\s*\{\s*OrbitControls\s*\};?/, 'return OrbitControls;');
orbit = `const OrbitControls=(()=>{\n${orbit}\n})();\n`;
const css = rd('./src/viewer.css'), app = rd('./src/viewer.js'), shell = rd('./src/shell.html');
for (const id of ['saad', 'my-villa']) {
  const cfg = JSON.parse(rd(`./${id}/house-config.json`));
  const cfgTxt = JSON.stringify(cfg).replace(/</g, '\\u003c');
  const html = shell
    .replace('{{CSS}}', () => css)
    .replace('{{CONFIG}}', () => cfgTxt)
    .replace('{{THREE}}', () => threeNs)
    .replace('{{ORBIT}}', () => orbit)
    .replace('{{APP}}', () => app)
    .replaceAll('{{TITLE}}', cfg.meta.title);
  writeFileSync(new URL(`./${id}/index.html`, import.meta.url), html);
  console.log(id, (html.length / 1024).toFixed(0) + ' KB');
}
