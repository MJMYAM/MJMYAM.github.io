#!/usr/bin/env node
/* Checks that a page of this site draws its 3D views.
   Serves the repo root on a local port, opens the page in headless Chromium (WebGL by software rendering),
   optionally clicks elements, then reports console errors, failed requests and every canvas
   (size, WebGL or 2D, how much of its area shows something) and saves a screenshot.

   node check3d.mjs <page relative to the repo root> [--click <css>]... [--wait ms] [--out shot.png] [--shot <css>]
                    [--width px] [--height px] [--mobile] [--motion] [--root dir]
   --motion turns off the default prefers-reduced-motion emulation (expect slow screenshots for views that never stop).
   Exit code 1 when there are page errors or no visible canvas shows anything. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium, devices;
try { ({ chromium, devices } = require('playwright')); }
catch { ({ chromium, devices } = await import('playwright')); }

const args = process.argv.slice(2);
const opt = { click: [], wait: 2500, out: null, width: 1280, height: 900, mobile: false,
  root: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..') };
let page = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--click') opt.click.push(args[++i]);
  else if (a === '--wait') opt.wait = +args[++i];
  else if (a === '--out') opt.out = args[++i];
  else if (a === '--shot') opt.shot = args[++i];
  else if (a === '--width') opt.width = +args[++i];
  else if (a === '--height') opt.height = +args[++i];
  else if (a === '--root') opt.root = path.resolve(args[++i]);
  else if (a === '--mobile') opt.mobile = true;
  else if (a === '--motion') opt.motion = true;
  else if (!page) page = a;
  else { console.error('unknown argument', a); process.exit(2); }
}
if (!page) { console.error('usage: node check3d.mjs <page> [--click css]... [--wait ms] [--out png] [--mobile]'); process.exit(2); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json', '.mp4': 'video/mp4', '.hdr': 'application/octet-stream', '.wasm': 'application/wasm' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = path.join(opt.root, p);
  if (!f.startsWith(opt.root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${server.address().port}/${page.replace(/^\/+/, '')}`;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
/* reduced motion by default: well-made views stop auto-turning, so software rendering can settle for screenshots */
const base = { serviceWorkers: 'block', reducedMotion: opt.motion ? 'no-preference' : 'reduce' };
const ctx = await browser.newContext(opt.mobile ? { ...devices['Pixel 7'], ...base }
  : { viewport: { width: opt.width, height: opt.height }, deviceScaleFactor: 1, ...base });
await ctx.addInitScript(() => {
  const g = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) { const r = g.call(this, type, ...rest); if (r && !this.__ctx) this.__ctx = type; return r; };
});
const pg = await ctx.newPage();
const errors = [], warnings = [], failed = [];
pg.on('pageerror', e => errors.push(String(e.message || e)));
pg.on('console', m => { if (m.type() === 'error') errors.push(m.text()); else if (m.type() === 'warning') warnings.push(m.text()); });
pg.on('requestfailed', r => failed.push(`${r.url()} (${r.failure()?.errorText})`));
pg.on('response', r => { if (r.status() >= 400) failed.push(`${r.url()} (${r.status()})`); });

let ok = true;
try {
  await pg.goto(url, { waitUntil: 'load' });
  for (const sel of opt.click) {
    const el = pg.locator(sel).first();
    try { await el.scrollIntoViewIfNeeded({ timeout: 3000 }); await el.click({ timeout: 5000 }); }
    catch (e) { errors.push(`could not click ${sel}: ${e.message.split('\n')[0]}`); }
    await pg.waitForTimeout(400);
  }
  await pg.waitForTimeout(opt.wait);
  /* kind of each canvas, recorded by the init script; pixels judged from a screenshot of its area,
     so the result is what the user sees (a WebGL canvas laid over a 2D one counts for both) */
  const canvases = await pg.evaluate(() => [...document.querySelectorAll('canvas')].map((c, i) => {
    const r = c.getBoundingClientRect(), st = getComputedStyle(c);
    return { i, id: c.id || '', cls: typeof c.className === 'string' ? c.className : '', kind: c.__ctx || 'unused', w: c.width, h: c.height,
      css: `${Math.round(r.width)}x${Math.round(r.height)}`, visible: r.width > 0 && r.height > 0 && st.visibility !== 'hidden' && st.display !== 'none' && +st.opacity > 0 };
  }));
  const els = await pg.$$('canvas');
  for (const c of canvases) {
    c.drawn = null;
    if (!c.visible) continue;
    try {
      await els[c.i].scrollIntoViewIfNeeded({ timeout: 2000 });
      const png = (await els[c.i].screenshot({ timeout: 5000 })).toString('base64');
      c.drawn = await pg.evaluate(async b64 => {
        const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
        const t = document.createElement('canvas'); t.width = 96; t.height = 96;
        const x = t.getContext('2d'); x.drawImage(im, 0, 0, 96, 96);
        const d = x.getImageData(0, 0, 96, 96).data, bg = [d[0], d[1], d[2]]; let n = 0;
        for (let k = 0; k < d.length; k += 4) if (Math.abs(d[k] - bg[0]) + Math.abs(d[k + 1] - bg[1]) + Math.abs(d[k + 2] - bg[2]) > 30) n++;
        return n / (96 * 96);
      }, png);
    } catch { c.drawn = null; }
  }
  console.log(`page: ${url}`);
  console.log(`canvases: ${canvases.length}`);
  for (const c of canvases) {
    const d = c.drawn == null ? '' : `${Math.round(c.drawn * 100)}% of its area drawn`;
    console.log(`  #${c.i} ${c.id ? 'id=' + c.id + ' ' : ''}${c.cls ? 'class=' + c.cls + ' ' : ''}${c.kind} ${c.w}x${c.h} (css ${c.css})${c.visible ? '' : ' hidden'} ${d}`);
  }
  const vis = canvases.filter(c => c.visible);
  if (!vis.some(c => c.drawn > 0.01)) { ok = false; console.log('NO visible canvas shows anything'); }
  const gl = canvases.filter(c => /webgl/.test(c.kind));
  console.log(gl.length ? `WebGL canvases: ${gl.length} (${gl.filter(c => c.visible).length} visible)` : 'WebGL canvases: none');
  if (opt.out) {
    /* the element named by --shot, else the box around the first visible WebGL canvas, else the viewport */
    const vgl = canvases.find(c => c.visible && /webgl/.test(c.kind));
    const target = opt.shot ? pg.locator(opt.shot).first() : vgl ? els[vgl.i].evaluateHandle(c => c.parentElement) : null;
    try {
      const h = target && (await target.elementHandle?.() || await target);
      if (h) { await h.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300); await h.screenshot({ path: opt.out }); }
      else await pg.screenshot({ path: opt.out });
    } catch { await pg.screenshot({ path: opt.out }); }
    console.log(`screenshot: ${opt.out}`);
  }
} catch (e) { errors.push(String(e.message || e)); }

const uniq = a => [...new Set(a)];
if (errors.length) { ok = false; console.log('errors:'); uniq(errors).forEach(e => console.log('  ' + e)); }
if (failed.length) { console.log('failed requests:'); uniq(failed).forEach(e => console.log('  ' + e)); }
/* ReadPixels stalls come from this script's own screenshots under software rendering */
const gw = uniq(warnings).filter(w => /THREE|WebGL|GL_|shader/i.test(w) && !/ReadPixels/.test(w));
if (gw.length) { console.log('three/WebGL warnings:'); gw.forEach(w => console.log('  ' + w)); }
console.log(ok ? 'OK' : 'PROBLEMS FOUND');
await browser.close(); server.close();
process.exit(ok ? 0 : 1);
