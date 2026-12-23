// Camera clearance test: samples the camera path at <= 0.05 m steps and checks the eye
// (with a 0.2 m radius) and the four near-plane corners against every solid below the cut plane.
import { buildModel, collisionSolids } from '../js/geom.js';
import { buildPath } from '../js/path.js';

const RAD = Math.PI / 180, NEAR = 0.1, RADIUS = 0.2;
const model = buildModel();
const solids = collisionSolids(model);
// open pivot leaf
solids.push([3.35 - 12.5, 0, 7.33 - 8, 4.75 - 12.5, 3.2, 7.37 - 8, 'pivot']);
let fail = 0;
for (const cfg of [{ aspect: 16 / 9, portrait: false }, { aspect: 390 / 844, portrait: true }, { aspect: 4 / 3, portrait: false }]) {
  const path = buildPath(cfg);
  let t = 0, prev = path.sample(0).pos, samples = 0, maxStep = 0;
  const hits = new Map();
  const inside = (p, cut, r) => {
    for (const s of solids) {
      const top = Math.min(s[4], cut);
      if (top <= s[1]) continue;
      if (p[0] > s[0] - r && p[0] < s[3] + r && p[1] > s[1] - r && p[1] < top + r && p[2] > s[2] - r && p[2] < s[5] + r) return s;
    }
    return null;
  };
  while (t <= path.total) {
    // adaptive step so the eye never moves more than 5 cm between samples
    let dt = 0.5, s;
    for (let k = 0; k < 30; k++) {
      s = path.sample(t + dt);
      const d = Math.hypot(s.pos[0] - prev[0], s.pos[1] - prev[1], s.pos[2] - prev[2]);
      if (d <= 0.05 || dt < 1e-4) { maxStep = Math.max(maxStep, d); break; }
      dt *= 0.5;
    }
    t += dt; prev = s.pos; samples++;
    const f = [s.target[0] - s.pos[0], s.target[1] - s.pos[1], s.target[2] - s.pos[2]];
    const fl = Math.hypot(...f); f[0] /= fl; f[1] /= fl; f[2] /= fl;
    let r = [f[2] * -1, 0, f[0]]; // right = f x up(0,1,0) -> (-fz, 0, fx)
    r = [-f[2], 0, f[0]]; const rl = Math.hypot(...r) || 1; r = r.map((x) => x / rl);
    const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    const hh = NEAR * Math.tan((s.fov * RAD) / 2), hw = hh * cfg.aspect;
    const pts = [[s.pos, RADIUS]];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) pts.push([[0, 1, 2].map((i) => s.pos[i] + f[i] * NEAR + r[i] * hw * sx + u[i] * hh * sy), 0]);
    for (const [p, rad] of pts) {
      const h = inside(p, s.cut, rad);
      if (h) {
        let seg = path.poses.findIndex((q) => q.t0 >= t);
        const key = `seg->${seg} ${path.poses[seg]?.chapter || ''} | ${h[6]} [${(h[0] + 12.5).toFixed(2)},${(h[2] + 8).toFixed(2)} .. ${(h[3] + 12.5).toFixed(2)},${(h[5] + 8).toFixed(2)}] y ${h[1].toFixed(2)}..${h[4].toFixed(2)}`;
        if (!hits.has(key)) hits.set(key, { t: t.toFixed(1), eye: [(s.pos[0] + 12.5).toFixed(2), (s.pos[2] + 8).toFixed(2), s.pos[1].toFixed(2)], cut: s.cut.toFixed(2), n: 0 });
        hits.get(key).n++;
        break;
      }
    }
  }
  console.log(`\naspect ${cfg.aspect.toFixed(2)} portrait=${cfg.portrait}: total ${path.total} units, ${path.poses.length} poses, ${samples} samples, max step ${maxStep.toFixed(3)} m, ${hits.size} collision groups`);
  for (const [k, v] of hits) { console.log('  HIT', k, JSON.stringify(v)); fail++; }
}
console.log(fail ? `\nFAIL: ${fail} collision groups` : '\nPASS: camera path is clear');
process.exit(fail ? 1 : 0);
