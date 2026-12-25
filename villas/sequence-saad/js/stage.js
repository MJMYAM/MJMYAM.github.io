// What arrives on site besides the house: in the final weeks the pendant lamps of the rooms the walk passes through.
// The villa's own furniture comes from its plans, with the house (world.js). Everything is stamped with the weeks it is there.
import * as THREE from 'three';
import { LIGHTS } from './villa.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, stamp, merge, addMesh, worldUV, canopy, DM, rnd, natural, BACKFILL } from './world.js';

const rb = (w, h, d, r, x = 0, y = 0, z = 0, seg = 4) => {
  const g = new RoundedBoxGeometry(w, h, d, seg, Math.max(0.002, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)));
  g.translate(x, y, z);
  return g;
};
const bx = (w, h, d, x = 0, y = 0, z = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
const cyl = (r0, r1, h, x = 0, y = 0, z = 0, seg = 20) => { const g = new THREE.CylinderGeometry(r0, r1, h, seg); g.translate(x, y + h / 2, z); return g; };
const lathe = (pts, x, y, z, seg = 28) => { const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg); g.translate(x, y, z); return g; };
const tube = (a, b, r, seg = 10) => {
  const d = b.clone().sub(a), len = d.length();
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  g.translate(0, len / 2, 0);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()));
  g.translate(a.x, a.y, a.z);
  return g;
};

export function buildStage(R) {
  const group = new THREE.Group();
  const drawn = {}, real = {};
  // `piece` places geometries in world space, applies world-metre UVs so textures & bump maps show crisp grain,
  // and routes clean architectural forms to `drawn` (for Tile 06) and fine accessories to `real` (so Tile 06 stays uncluttered).
  const piece = (bucket, list, x, y, z, ry, week, out = 0) => {
    const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
    for (const [mat, g, realOnlyItem] of list) {
      g.applyMatrix4(m);
      if (mat !== 'art') worldUV(g);
      stamp(g, week, out);
      const target = realOnlyItem ? real : bucket;
      (target[mat] || (target[mat] = [])).push(g);
    }
  };
  const lights = [];

  // Reusable sculpted walnut & saddle-leather lounge chair builder (ordered bottom-up: frame -> arms -> seat -> back -> bolster)
  const loungeChair = () => {
    const L = [];
    for (const sx of [-0.41, 0.41]) {
      L.push(['walnut', tube(V(sx, 0.0, 0.34), V(sx, 0.55, 0.24), 0.024, 10)]);
      L.push(['walnut', tube(V(sx, 0.0, -0.36), V(sx, 0.55, -0.22), 0.024, 10)]);
      L.push(['walnut', tube(V(sx, 0.24, -0.29), V(sx, 0.24, 0.29), 0.018, 8), true]);
    }
    L.push(['walnut', tube(V(-0.41, 0.26, 0.18), V(0.41, 0.26, 0.18), 0.018, 8), true]);
    L.push(['walnut', tube(V(-0.41, 0.32, -0.24), V(0.41, 0.32, -0.24), 0.018, 8), true]);
    for (const sx of [-0.41, 0.41]) {
      const arm = rb(0.065, 0.038, 0.78, 0.016, 0, 0, 0);
      arm.rotateX(0.04); arm.translate(sx, 0.56, 0.0); L.push(['walnut', arm]);
    }
    const seat = rb(0.76, 0.13, 0.74, 0.055, 0, 0, 0);
    seat.rotateX(0.08); seat.translate(0, 0.36, 0.02); L.push(['leather', seat]);
    const back = rb(0.74, 0.56, 0.13, 0.055, 0, 0, 0);
    back.rotateX(-0.26); back.translate(0, 0.66, -0.31); L.push(['leather', back]);
    const bolster = new THREE.CylinderGeometry(0.065, 0.065, 0.62, 16);
    bolster.rotateZ(Math.PI / 2); bolster.translate(0, 0.84, -0.32); L.push(['leather', bolster, true]);
    return L;
  };

  // ---------------------------------------------------------------- the villa's pendant lamps, hung in the last weeks
  for (const l of LIGHTS) {
    const [x, y, z] = l.p;
    piece(drawn, [
      ['steel', cyl(0.006, 0.006, 0.9, 0, 0.32, 0, 6), true],
      ['shade', lathe([[0.22, 0], [0.14, 0.2], [0.135, 0.2], [0.215, 0]], 0, 0.12, 0)],
    ], x, y - 0.42, z, 0, 33.2);
    lights.push({ p: V(x, y - 0.5, z), k: l.k });
  }
  // the door: the plans' openings stay open, so there is nothing to slide
  const door = new THREE.Group(); group.add(door);

  for (const k in drawn) addMesh(group, merge(drawn[k]), { main: R[k], paper: DM.paper, nd: DM.ndFurn }, { shadow: false });
  for (const k in real) addMesh(group, merge(real[k]), { main: R[k], paper: null, nd: null }, { shadow: false });
  group.userData.door = door; group.userData.lights = lights;
  return group;
}
