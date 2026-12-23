// Deterministic procedural material set. Everything is generated from fixed seeds on a canvas,
// so no image files are downloaded. `metres` is the physical size of one texture repeat.
// Colour maps are sRGB; roughness and normal maps are linear data.

function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// tileable value noise on a lattice of `period` cells
function makeNoise(seed, period) {
  const rnd = mulberry(seed);
  const g = new Float32Array(period * period);
  for (let i = 0; i < g.length; i++) g[i] = rnd();
  const f = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const tx = f(x - xi), ty = f(y - yi);
    const x0 = ((xi % period) + period) % period, y0 = ((yi % period) + period) % period;
    const x1 = (x0 + 1) % period, y1 = (y0 + 1) % period;
    const a = g[y0 * period + x0], b = g[y0 * period + x1], c = g[y1 * period + x0], d = g[y1 * period + x1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
}
function fbm(seed, base, octaves) {
  const layers = [];
  for (let o = 0; o < octaves; o++) layers.push(makeNoise(seed + o * 101, base << o));
  return (u, v, su = 1, sv = 1) => {
    let s = 0, a = 0.5, n = 0;
    for (let o = 0; o < octaves; o++) { s += a * layers[o](u * su * (base << o), v * sv * (base << o)); n += a; a *= 0.5; }
    return s / n;
  };
}

const clamp = (x) => (x < 0 ? 0 : x > 255 ? 255 : x);

// paint(u, v) -> [r, g, b, height 0..1, roughness 0..1]
function bake(size, paint, want) {
  const col = new Uint8ClampedArray(size * size * 4);
  const hgt = new Float32Array(size * size);
  const rgh = want.rough ? new Uint8ClampedArray(size * size * 4) : null;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const p = paint(x / size, y / size);
    const i = (y * size + x) * 4;
    col[i] = clamp(p[0]); col[i + 1] = clamp(p[1]); col[i + 2] = clamp(p[2]); col[i + 3] = 255;
    hgt[y * size + x] = p[3];
    if (rgh) { const r = clamp(p[4] * 255); rgh[i] = r; rgh[i + 1] = r; rgh[i + 2] = r; rgh[i + 3] = 255; }
  }
  let nrm = null;
  if (want.normal) {
    nrm = new Uint8ClampedArray(size * size * 4);
    const k = want.normal * size / 256;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const l = hgt[y * size + ((x - 1 + size) % size)], r = hgt[y * size + ((x + 1) % size)];
      const u = hgt[((y - 1 + size) % size) * size + x], d = hgt[((y + 1) % size) * size + x];
      let nx = (l - r) * k, ny = (u - d) * k, nz = 1;
      const len = Math.hypot(nx, ny, nz); nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      nrm[i] = (nx * 0.5 + 0.5) * 255; nrm[i + 1] = (ny * 0.5 + 0.5) * 255; nrm[i + 2] = (nz * 0.5 + 0.5) * 255; nrm[i + 3] = 255;
    }
  }
  return { col, rgh, nrm };
}

function toCanvas(data, size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  c.getContext('2d').putImageData(new ImageData(data, size, size), 0, 0);
  return c;
}

// Material definitions: flat colour (linear-ish sRGB triplet 0..255), roughness, metres per repeat.
export const MATERIALS = {
  plaster: { name: 'Lime plaster', color: [236, 231, 222], rough: 0.92, metres: 2.4, note: 'walls and soffits' },
  travertine: { name: 'Warm travertine', color: [212, 198, 174], rough: 0.62, metres: 2.4, note: 'honed, 600 × 1200 mm' },
  oak: { name: 'Oiled oak', color: [158, 116, 76], rough: 0.58, metres: 2.4, note: 'boards 140 mm' },
  concrete: { name: 'Board-marked concrete', color: [158, 154, 146], rough: 0.86, metres: 2.4, note: 'horizontal 150 mm boards' },
  terrazzo: { name: 'Pale terrazzo', color: [206, 203, 196], rough: 0.5, metres: 1.2, note: 'wet rooms' },
  larch: { name: 'Larch decking', color: [164, 132, 98], rough: 0.8, metres: 2.4, note: 'boards 120 mm, open joints' },
  pebble: { name: 'Stone setts', color: [176, 170, 158], rough: 0.9, metres: 2.0, note: 'courtyard paving' },
  grass: { name: 'Planting', color: [112, 136, 82], rough: 1.0, metres: 2.0, note: 'ground cover' },
  gravel: { name: 'Roof gravel', color: [186, 181, 170], rough: 1.0, metres: 1.6, note: 'ballast' },
  fabric: { name: 'Wool bouclé', color: [203, 192, 174], rough: 1.0, metres: 0.6, note: 'upholstery' },
  linen: { name: 'Linen', color: [232, 226, 214], rough: 1.0, metres: 0.6, note: 'bedding and backdrops' },
  foliage: { name: 'Foliage', color: [84, 112, 66], rough: 1.0, metres: 1.2, note: 'trees and shrubs' },
  bark: { name: 'Bark', color: [96, 78, 62], rough: 1.0 },
  steel: { name: 'Dark steel', color: [58, 58, 60], rough: 0.42, metal: 0.6, note: 'appliances and frames' },
  ceramic: { name: 'White ceramic', color: [240, 238, 232], rough: 0.25, note: 'sanitaryware' },
  water: { name: 'Still water', color: [70, 110, 122], rough: 0.06, note: 'courtyard pool' },
  glass: { name: 'Clear glass', color: [112, 132, 138], rough: 0.05, note: 'thin dark frames' },
  stucco: { name: 'Cream render', color: [228, 217, 199], rough: 0.95, metres: 2.4, note: 'street and service elevations' },
  render: { name: 'Charcoal render', color: [66, 62, 59], rough: 0.92, metres: 2.4, note: 'balcony bands, planters, frame' },
  paving: { name: 'Dark stone setts', color: [78, 76, 74], rough: 0.5, metres: 2.4, note: 'street paving' },
};

const PAINT = {
  plaster(seed) {
    const n = fbm(seed, 8, 4), fine = fbm(seed + 7, 64, 2);
    return (u, v) => { const t = (n(u, v) - 0.5) * 9 + (fine(u, v) - 0.5) * 7; return [236 + t, 231 + t, 222 + t, 0.5 + (fine(u, v) - 0.5) * 0.3, 0.92]; };
  },
  travertine(seed) {
    const band = fbm(seed, 4, 4), fine = fbm(seed + 3, 32, 3), pit = fbm(seed + 9, 64, 2);
    return (u, v) => {
      // linear veining across the tile width, 0.6 x 1.2 m tiles in a 2.4 m repeat
      const vein = band(u, v, 0.5, 5.0);
      const cloud = band(u + 0.37, v + 0.11, 1, 1);
      const p = pit(u, v, 1, 3.0);
      const hole = p > 0.72 ? (p - 0.72) / 0.28 : 0;
      const tu = (u * 2) % 1, tv = (v * 4) % 1;
      const joint = tu < 0.004 || tv < 0.008 ? 1 : 0;
      const t = (vein - 0.5) * 46 + (cloud - 0.5) * 22 + (fine(u, v) - 0.5) * 10 - hole * 34 - joint * 38;
      return [214 + t, 200 + t * 0.98, 176 + t * 0.92, 0.6 - hole * 0.5 - joint * 0.6, 0.6 + hole * 0.3 + (vein - 0.5) * 0.12];
    };
  },
  oak(seed) {
    const grain = fbm(seed, 4, 5), fine = fbm(seed + 5, 32, 2), rnd = mulberry(seed + 99);
    const N = 17, tone = [], shift = [];
    for (let i = 0; i < N; i++) { tone.push((rnd() - 0.5) * 34); shift.push(rnd()); }
    return (u, v) => {
      const b = Math.min(N - 1, Math.floor(v * N)), fv = v * N - b;
      const uu = (u + shift[b]) % 1;
      const g = grain(uu, v, 1.0, 22.0), g2 = fine(uu, v, 0.25, 4);
      const ring = Math.sin((g * 9 + v * N * 0.6) * 6.283) * 0.5 + 0.5;
      const seam = fv < 0.03 ? 1 : 0;
      const butt = Math.abs(uu - 0.5) < 0.0012 ? 1 : 0;
      const t = tone[b] + (ring - 0.5) * 22 + (g2 - 0.5) * 16 - (seam + butt) * 55;
      return [160 + t, 118 + t * 0.86, 78 + t * 0.7, 0.55 + (ring - 0.5) * 0.12 - seam * 0.5, 0.58];
    };
  },
  concrete(seed) {
    const cloud = fbm(seed, 4, 4), grain = fbm(seed + 2, 8, 4), fine = fbm(seed + 8, 64, 2), rnd = mulberry(seed + 5);
    const N = 16, tone = [], shift = [];
    for (let i = 0; i < N; i++) { tone.push((rnd() - 0.5) * 16); shift.push(rnd()); }
    return (u, v) => {
      const b = Math.min(N - 1, Math.floor(v * N)), fv = v * N - b;
      const g = grain((u + shift[b]) % 1, v, 1.0, 26.0);
      const fin = fv < 0.045 ? 1 - fv / 0.045 : 0;
      const pore = fine(u, v) > 0.87 ? 1 : 0;
      const t = tone[b] + (cloud(u, v) - 0.5) * 26 + (g - 0.5) * 20 - fin * 22 - pore * 14;
      return [160 + t, 156 + t, 148 + t * 0.96, 0.55 + (g - 0.5) * 0.35 + fin * 0.35 - pore * 0.12, 0.84 + (g - 0.5) * 0.1];
    };
  },
  terrazzo(seed) {
    const chips = makeNoise(seed, 96), chips2 = makeNoise(seed + 4, 48), cloud = fbm(seed + 1, 4, 3);
    return (u, v) => {
      const c1 = chips(u * 96, v * 96), c2 = chips2(u * 48, v * 48);
      let t = (cloud(u, v) - 0.5) * 8, r = 0, g = 0, b = 0;
      if (c1 > 0.78) { t += 16; } else if (c1 < 0.2) { t -= 26; }
      if (c2 > 0.84) { r = 14; g = 2; b = -12; }
      return [208 + t + r, 205 + t + g, 198 + t + b, 0.5, 0.5];
    };
  },
  larch(seed) {
    const grain = fbm(seed, 4, 5), rnd = mulberry(seed + 3);
    const N = 20, tone = [];
    for (let i = 0; i < N; i++) tone.push((rnd() - 0.5) * 28);
    return (u, v) => {
      const b = Math.min(N - 1, Math.floor(v * N)), fv = v * N - b;
      const g = grain(u, v, 1.0, 30.0);
      const gap = fv < 0.07 ? 1 : 0;
      const t = tone[b] + (g - 0.5) * 30 - gap * 80;
      return [166 + t, 134 + t * 0.9, 100 + t * 0.8, 0.6 + (g - 0.5) * 0.3 - gap * 0.6, 0.8];
    };
  },
  pebble(seed) {
    const rnd = mulberry(seed), cloud = fbm(seed + 1, 8, 3);
    const N = 8, jit = [];
    for (let i = 0; i < N * N; i++) jit.push([rnd(), rnd(), (rnd() - 0.5) * 30]);
    return (u, v) => {
      const x = u * N, y = v * N, xi = Math.floor(x), yi = Math.floor(y);
      let d1 = 9, d2 = 9, tone = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const cx = ((xi + dx) % N + N) % N, cy = ((yi + dy) % N + N) % N, j = jit[cy * N + cx];
        const px = xi + dx + 0.2 + j[0] * 0.6, py = yi + dy + 0.2 + j[1] * 0.6;
        const d = Math.hypot(x - px, y - py);
        if (d < d1) { d2 = d1; d1 = d; tone = j[2]; } else if (d < d2) d2 = d;
      }
      const edge = d2 - d1 < 0.07 ? 1 : 0;
      const t = tone + (cloud(u, v) - 0.5) * 18 - edge * 46;
      return [178 + t, 172 + t, 160 + t * 0.95, 0.6 - edge * 0.55, 0.9];
    };
  },
  grass(seed) {
    const a = fbm(seed, 8, 4), fine = fbm(seed + 3, 64, 2);
    return (u, v) => { const t = (a(u, v) - 0.5) * 46 + (fine(u, v) - 0.5) * 40; return [112 + t * 0.7, 136 + t, 82 + t * 0.5, 0.5 + (fine(u, v) - 0.5), 1]; };
  },
  gravel(seed) {
    const a = fbm(seed, 64, 2), c = fbm(seed + 1, 4, 3);
    return (u, v) => { const t = (a(u, v) - 0.5) * 60 + (c(u, v) - 0.5) * 14; return [186 + t, 181 + t, 170 + t, a(u, v), 1]; };
  },
  fabric(seed) {
    const a = fbm(seed, 64, 2), c = fbm(seed + 1, 8, 2);
    return (u, v) => { const w = (Math.sin(u * 402) * Math.sin(v * 402)) * 7; const t = (a(u, v) - 0.5) * 26 + (c(u, v) - 0.5) * 8 + w; return [203 + t, 192 + t, 174 + t, 0.5 + w / 20, 1]; };
  },
  linen(seed) {
    const a = fbm(seed, 64, 2);
    return (u, v) => { const w = (Math.sin(u * 600) + Math.sin(v * 600)) * 3; const t = (a(u, v) - 0.5) * 12 + w; return [232 + t, 226 + t, 214 + t, 0.5 + w / 14, 1]; };
  },
  foliage(seed) {
    const a = fbm(seed, 16, 3), fine = fbm(seed + 3, 64, 2);
    return (u, v) => { const t = (a(u, v) - 0.5) * 60 + (fine(u, v) - 0.5) * 40; return [84 + t * 0.6, 112 + t, 66 + t * 0.4, 0.5 + (fine(u, v) - 0.5), 1]; };
  },
};
PAINT.stucco = (seed) => {
  const n = fbm(seed, 8, 4), fine = fbm(seed + 7, 64, 2);
  return (u, v) => { const t = (n(u, v) - 0.5) * 10 + (fine(u, v) - 0.5) * 12; return [228 + t, 217 + t, 199 + t, 0.5 + (fine(u, v) - 0.5) * 0.6, 0.95]; };
};
PAINT.render = (seed) => {
  const n = fbm(seed, 8, 3), fine = fbm(seed + 5, 64, 2);
  return (u, v) => { const t = (n(u, v) - 0.5) * 8 + (fine(u, v) - 0.5) * 9; return [66 + t, 62 + t, 59 + t, 0.5 + (fine(u, v) - 0.5) * 0.5, 0.92]; };
};
PAINT.paving = (seed) => {
  // 200 x 400 mm setts, half-bond, in a 2.4 m repeat
  const tone = makeNoise(seed, 12), n = fbm(seed + 3, 32, 3);
  return (u, v) => {
    const row = Math.floor(v * 12), cu = u * 6 + (row % 2) * 0.5, col = Math.floor(cu);
    const fu = cu - col, fv = v * 12 - row;
    const joint = fu < 0.03 || fu > 0.97 || fv < 0.05 || fv > 0.95;
    const t = (tone(col % 12, row) - 0.5) * 22 + (n(u, v) - 0.5) * 16;
    const k = joint ? 0.62 : 1;
    return [(78 + t) * k, (76 + t) * k, (74 + t) * k, joint ? 0.2 : 0.6 + (n(u, v) - 0.5) * 0.2, joint ? 0.9 : 0.34 + n(u, v) * 0.3];
  };
};
const WANT = {
  stucco: { normal: 1.4 }, render: { normal: 1.2 }, paving: { rough: true, normal: 2.6 },
  travertine: { rough: true, normal: 3 }, oak: { normal: 2.2 }, concrete: { rough: true, normal: 3.2 },
  larch: { normal: 3 }, pebble: { normal: 4 }, plaster: {}, terrazzo: {}, grass: {}, gravel: { normal: 3 },
  fabric: { normal: 1.6 }, linen: {}, foliage: {},
};

// Names that have a painted texture; the rest stay flat colour.
export const TEXTURED = Object.keys(PAINT);

// Builds the three.js textures of one material: { map, roughnessMap, normalMap }.
// Throws if generation fails; the caller keeps the flat colour in that case.
export function buildTexture(THREE, name, size, anisotropy) {
  const seed = 1401 + 37 * (TEXTURED.indexOf(name) + 1);
  const { col, rgh, nrm } = bake(size, PAINT[name](seed), WANT[name] || {});
  const mk = (data, srgb) => {
    const t = new THREE.CanvasTexture(toCanvas(data, size));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = anisotropy;
    const m = MATERIALS[name].metres || 2;
    t.repeat.set(1 / m, 1 / m);
    return t;
  };
  return { map: mk(col, true), roughnessMap: rgh ? mk(rgh, false) : null, normalMap: nrm ? mk(nrm, false) : null };
}

// Small swatch (data URL) for the room files; falls back to the flat colour.
export function swatch(name, px = 96) {
  const def = MATERIALS[name];
  try {
    if (!PAINT[name]) throw 0;
    const { col } = bake(px, PAINT[name](2000 + name.length * 13), {});
    return toCanvas(col, px).toDataURL('image/png');
  } catch (e) {
    return null;
  }
}
export const cssColor = (name) => { const c = MATERIALS[name].color; return `rgb(${c[0]},${c[1]},${c[2]})`; };
