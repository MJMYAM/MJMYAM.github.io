// The walk through the villa, as plain data: no three.js here, so the same list drives the camera
// (dir-v.js) and the clearance check. Positions are plan coordinates in metres: [u, v, height above
// the level's finished floor]. u runs from the street (0) to the service street (25), v across the plot.
export const LEVEL_Y = { B1: -4.1, GF: 0, '1F': 4.7, '2F': 8.9, RF: 13.1 };

// lvl, eye, look, lens (degrees). `stop` opens a caption there (void and lift1/lift2 are notes on the way, without a button); `w` stretches the scroll spent on the leg.
export const WALK = [
  // ground floor: in through the pivot door, along the hall to the reception, a look into the kitchen
  { lvl: 'GF', eye: [-8.5, 7.75, 1.6], look: [4.4, 7.75, 2.5], fov: 52, stop: 'entry' },
  { lvl: 'GF', eye: [-2.6, 7.75, 1.6], look: [4.4, 7.75, 1.8], fov: 50 },
  { lvl: 'GF', eye: [2.2, 7.75, 1.55], look: [6.6, 7.75, 1.5], fov: 56 },
  { lvl: 'GF', eye: [5.6, 7.75, 1.55], look: [9.6, 7.9, 1.45], fov: 60, stop: 'hall' },
  { lvl: 'GF', eye: [14.2, 7.9, 1.55], look: [17.9, 10.6, 1.2], fov: 58, stop: 'dining', w: 1.3 },
  { lvl: 'GF', eye: [16.0, 8.2, 1.55], look: [16.6, 5.0, 1.3], fov: 56 },
  { lvl: 'GF', eye: [16.35, 6.05, 1.55], look: [18.1, 3.9, 1.1], fov: 56, stop: 'kitchen' },
  { lvl: 'GF', eye: [16.0, 8.2, 1.55], look: [12.6, 8.6, 1.3], fov: 56 },
  // back to the balustrade, over it, and down through the double-height void
  { lvl: 'GF', eye: [12.3, 8.15, 1.6], look: [9.4, 11.2, -1.2], fov: 58, stop: 'void' },
  { lvl: 'GF', eye: [10.2, 10.5, 1.5], look: [8.8, 12.9, -2.6], fov: 60 },
  { lvl: 'B1', eye: [7.25, 9.9, 1.55], look: [10.2, 12.9, 1.75], fov: 62, stop: 'living', w: 1.4 },
  { lvl: 'B1', eye: [7.1, 11.7, 1.55], look: [3.0, 11.0, 1.4], fov: 58 },
  { lvl: 'B1', eye: [5.3, 11.9, 1.5], look: [2.2, 9.0, 1.9], fov: 58, stop: 'court' },
  // through the living area to the stair hall and into the lift
  { lvl: 'B1', eye: [7.1, 11.7, 1.55], look: [7.2, 8.6, 1.4], fov: 58 },
  { lvl: 'B1', eye: [7.15, 8.3, 1.55], look: [8.8, 7.2, 1.4], fov: 58 },
  { lvl: 'B1', eye: [8.4, 7.4, 1.55], look: [10.6, 7.1, 1.4], fov: 58 },
  { lvl: 'B1', eye: [10.35, 7.3, 1.55], look: [10.35, 4.4, 1.4], fov: 58 },
  { lvl: 'B1', eye: [10.35, 4.1, 1.55], look: [12.6, 4.1, 1.5], fov: 58 },
  { lvl: 'B1', eye: [12.4, 4.1, 1.55], look: [9.6, 4.1, 1.45], fov: 60, stop: 'lift1' },
  // first floor: out of the lift, along the corridor to the family lobby and the master bedroom
  { lvl: '1F', eye: [12.4, 4.1, 1.55], look: [9.6, 4.1, 1.45], fov: 60, w: 1.6 },
  { lvl: '1F', eye: [10.35, 4.1, 1.55], look: [10.35, 7.0, 1.45], fov: 58 },
  { lvl: '1F', eye: [10.35, 7.6, 1.55], look: [7.0, 7.7, 1.4], fov: 58 },
  { lvl: '1F', eye: [5.3, 7.6, 1.55], look: [5.2, 5.0, 1.4], fov: 58 },
  { lvl: '1F', eye: [5.2, 5.6, 1.55], look: [6.6, 4.0, 1.2], fov: 58 },
  { lvl: '1F', eye: [3.7, 5.7, 1.5], look: [7.7, 3.9, 1.0], fov: 58, stop: 'master' },
  { lvl: '1F', eye: [5.2, 5.6, 1.55], look: [5.3, 8.5, 1.4], fov: 58 },
  { lvl: '1F', eye: [5.3, 7.6, 1.55], look: [8.6, 7.6, 1.4], fov: 58 },
  { lvl: '1F', eye: [10.35, 7.6, 1.55], look: [10.35, 4.6, 1.4], fov: 58 },
  { lvl: '1F', eye: [10.35, 4.1, 1.55], look: [12.6, 4.1, 1.5], fov: 58 },
  { lvl: '1F', eye: [12.4, 4.1, 1.55], look: [9.6, 4.1, 1.45], fov: 60, stop: 'lift2' },
  // second floor: studio, office, and out onto the roof terrace
  { lvl: '2F', eye: [12.4, 4.1, 1.55], look: [9.6, 4.1, 1.45], fov: 60, w: 1.4 },
  { lvl: '2F', eye: [10.4, 4.1, 1.55], look: [10.4, 7.0, 1.45], fov: 58 },
  { lvl: '2F', eye: [10.4, 7.3, 1.55], look: [7.4, 7.6, 1.4], fov: 58 },
  { lvl: '2F', eye: [8.7, 7.3, 1.55], look: [5.4, 6.4, 1.3], fov: 58 },
  { lvl: '2F', eye: [8.0, 9.0, 1.55], look: [4.0, 5.0, 1.3], fov: 60, stop: 'studio' },
  { lvl: '2F', eye: [8.7, 7.3, 1.55], look: [11.5, 7.3, 1.4], fov: 58 },
  { lvl: '2F', eye: [12.6, 7.3, 1.55], look: [16.0, 7.2, 1.4], fov: 58 },
  { lvl: '2F', eye: [15.9, 7.15, 1.55], look: [19.6, 4.3, 1.1], fov: 58, stop: 'office' },
  { lvl: '2F', eye: [18.0, 7.0, 1.55], look: [17.0, 10.5, 1.3], fov: 58 },
  { lvl: '2F', eye: [18.05, 8.9, 1.55], look: [13.5, 11.9, 1.2], fov: 58, stop: 'roof', w: 1.3 },
];
