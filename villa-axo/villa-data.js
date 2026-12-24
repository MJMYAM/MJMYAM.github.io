// Courtyard Villa — model data.
// Units: metres. Plan space is (u, v): u runs along the 25 m plot side (street at u = 0,
// service street at u = 25), v runs along the 16 m side. World = (u - 12.5, y, v - 8), Y up.
// World Y = 0 is the ground-floor finish level. Wall positions follow the dimensioned plans;
// opening heights, sills, finishes and furniture are illustrative assumptions.

export const PLOT = { w: 25, d: 16 };

export const LEVELS = [
  { id: 'B1', sheet: 'A-100', name: 'Basement', short: 'B1', y: -4.1, top: 0, ffl: '−3.65' },
  { id: 'GF', sheet: 'A-101', name: 'Ground floor', short: '00', y: 0, top: 4.7, ffl: '+0.45' },
  { id: '1F', sheet: 'A-102', name: 'First floor', short: '01', y: 4.7, top: 8.9, ffl: '+5.15' },
  { id: '2F', sheet: 'A-103', name: 'Second floor', short: '02', y: 8.9, top: 13.1, ffl: '+9.35' },
  { id: 'RF', sheet: 'A-104', name: 'Roof', short: 'RF', y: 13.1, top: 16.3, ffl: '+13.55' },
];
export const levelById = Object.fromEntries(LEVELS.map((l) => [l.id, l]));
export const SECTION = 1.2; // plan cut above finished floor
export const CUT_FULL = 17.5; // section plane clear of the whole house

// Opening schedule (heights above the level's finished floor).
export const OPENINGS = {
  d: { head: 2.5, leaf: true }, // hinged door
  D: { head: 3.0 }, // tall portal, no leaf
  o: {}, // clear gap, full height
  w: { sill: 0.95, head: 2.75, glass: true }, // window
  W: { sill: 0.0, head: 3.3, glass: true }, // full-height fixed glazing
  S: { head: 3.0, glass: true }, // sliding glazing; extra.gap = [a, b] is the open leaf
  p: { head: 3.2, pivot: true }, // entrance pivot door
};

const LIFT = (m) => [
  ['H', 2.9, 11.2, 13.6, [], { t: 0.3, m }],
  ['H', 5.0, 11.2, 13.6, [], { t: 0.3, m }],
  ['V', 11.2, 2.9, 5.3, [[3.65, 4.55, 'D', { head: 2.3 }]], { t: 0.3, m }],
  ['V', 13.3, 2.9, 5.3, [], { t: 0.3, m }],
];

// Walls: [axis, fixed, from, to, openings, opts]
//  'H' runs along u and occupies v in [fixed, fixed + t]; 'V' runs along v and occupies u in [fixed, fixed + t].
export const WALLS = {
  B1: [
    ['H', 0, 0, 25, [], { t: 0.5 }],
    ['H', 15.5, 0, 25, [], { t: 0.5 }],
    ['V', 0, 0, 16],
    ['V', 24.8, 0, 16],
    ['H', 2.3, 0.2, 9.7, [[0.4, 1.9, 'D', { head: 2.6 }]]],
    ['V', 3.2, 0.5, 2.3, [[1.35, 2.2, 'd', { side: -1 }]]],
    ['V', 5.4, 0.5, 2.3],
    ['V', 9.5, 0.5, 6.7, [[0.6, 1.5, 'd', { side: -1 }], [3.6, 4.5, 'd', { side: -1 }]]],
    ['H', 6.5, 0.2, 22.8, [[0.9, 5.8, 'W'], [7.0, 9.2, 'D'], [9.9, 10.8, 'd', { side: -1 }]]],
    ['V', 14.8, 0.5, 6.7, [[0.6, 1.5, 'd']]],
    ['H', 2.3, 15.0, 24.8, [[15.05, 15.9, 'd'], [23.1, 24.0, 'd']]],
    ['V', 17.0, 0.5, 2.3, [[0.65, 1.5, 'd']]],
    ['V', 19.8, 0.5, 2.3],
    ['V', 21.8, 0.5, 6.7, [[1.35, 2.2, 'd'], [5.5, 6.4, 'd', { side: -1 }]]],
    ['V', 19.0, 2.5, 6.5],
    ['H', 5.0, 22.0, 24.8, [[23.9, 24.7, 'd', { side: -1 }]]],
    ['V', 22.8, 6.7, 15.5, [[6.75, 7.5, 'd'], [12.5, 13.4, 'd']]],
    ['V', 6.3, 6.7, 15.5, [[7.45, 8.4, 'd'], [9.6, 13.6, 'S', { gap: [10.9, 12.5] }]], { m: 'concrete' }],
    ...LIFT('concrete'),
  ],
  GF: [
    ['H', 1.5, 0, 25, [[6.0, 6.9, 'd'], [9.8, 10.8, 'd'], [21.2, 22.2, 'd'], [17.2, 18.8, 'w']], { m: 'stucco' }],
    ['V', 0, 1.5, 6.7, [[2.35, 5.85, 'W', { sill: 0.45, head: 3.0 }]], { m: 'stucco' }],
    ['V', 0, 6.7, 8.9, [[6.95, 8.45, 'D', { head: 3.4 }]], { m: 'travertine' }],
    ['V', 0, 8.9, 16, [], { h: 2.4, m: 'stucco' }],
    ['H', 6.5, 0, 15.7, [[7.85, 8.75, 'd', { side: -1 }], [9.9, 10.8, 'd', { side: -1 }]]],
    ['H', 6.5, 15.7, 25, [[15.7, 20.1, 'S', { gap: [15.7, 17.3] }]]],
    ['V', 7.5, 1.5, 6.7, [[5.3, 6.5, 'D', { head: 2.6 }]]],
    ['V', 9.5, 1.5, 6.7],
    ['H', 3.5, 7.7, 9.5, [[7.9, 8.7, 'd']]],
    ['V', 14.8, 1.5, 6.7, [], { m: 'concrete' }],
    ['V', 20.8, 1.5, 6.7, [[2.7, 3.6, 'd', { side: -1 }]]],
    ['V', 24.8, 1.5, 16, [[3.2, 5.2, 'w'], [7.25, 8.35, 'D', { head: 2.6 }]], { m: 'stucco' }],
    ['V', 22.85, 6.7, 8.9, [[7.0, 8.4, 'D', { head: 2.6 }]]],
    ['H', 8.7, 1.4, 6.5, [], { m: 'travertine' }],
    ['V', 4.3, 6.7, 8.7, [[7.0, 8.4, 'p']], { m: 'travertine' }],
    ['V', 6.3, 8.9, 16, [[9.5, 13.7, 'W', { head: 4.0 }]], { m: 'concrete' }],
    ['H', 15.8, 0, 25, [], { m: 'stucco' }],
    ['H', 11.8, 13.2, 20.8, [[13.4, 20.8, 'S', { gap: [15.2, 16.8] }]]],
    ['V', 13.2, 11.8, 16],
    ['V', 20.8, 8.7, 16],
    ['H', 8.7, 20.8, 23.05, [[21.2, 22.6, 'D', { head: 2.6 }]]],
    ['H', 10.7, 21.0, 22.8, [[21.2, 22.2, 'D', { head: 2.6 }]]],
    ['H', 13.1, 21.0, 22.8, [[21.2, 22.0, 'd']]],
    ['V', 22.8, 8.9, 16],
    ['H', 8.7, 23.05, 25, [[23.3, 24.6, 'D', { head: 2.6 }]]],
    // site wall on the neighbour side of the open passage
    ['H', -0.2, 0, 25, [], { h: 2.6, y0: -0.15, m: 'stucco' }],
    ...LIFT('concrete'),
  ],
  '1F': [
    ['H', 1.5, 2.6, 23.0, [[4.0, 6.0, 'w'], [19.0, 21.5, 'w']], { m: 'stucco' }],
    ['V', 2.6, 1.5, 6.7, [[2.0, 6.2, 'W', { head: 3.0 }]], { m: 'stucco' }],
    ['V', 22.8, 1.5, 8.7, [[2.2, 6.0, 'W', { head: 3.0 }]], { m: 'stucco' }],
    ['V', 22.8, 8.7, 14.5, [[9.6, 13.6, 'w']], { m: 'travertine' }],
    ['H', 6.5, 2.6, 23.0, [[4.7, 5.7, 'D', { head: 2.6 }], [9.8, 10.8, 'd', { side: -1 }], [15.75, 16.65, 'd', { side: -1 }]]],
    ['V', 9.5, 1.5, 8.9, [[7.0, 7.9, 'd', { side: -1 }]]],
    ['V', 14.8, 1.5, 6.7, [], { m: 'concrete' }],
    ['H', 3.5, 15.0, 17.6, [[16.0, 16.85, 'd', { side: -1 }]]],
    ['V', 17.6, 1.5, 6.7, [[4.8, 5.8, 'D', { head: 2.5 }]]],
    ['H', 8.7, 1.5, 23.0, [[4.95, 5.95, 'D', { head: 2.6 }], [16.6, 17.6, 'd'], [18.5, 20.0, 'o']]],
    ['V', 3.7, 6.7, 8.7, [[7.0, 8.4, 'S', { gap: [7.0, 7.7], head: 2.6 }]], { m: 'stucco' }],
    ['V', 1.5, 8.7, 14.5, [[9.6, 12.0, 'w']], { m: 'travertine' }],
    ['H', 14.3, 1.5, 23.0, [[7.5, 10.5, 'w'], [12.6, 15.4, 'w'], [19.4, 22.0, 'w']], { m: 'stucco' }],
    ['V', 4.7, 8.9, 14.5, [[10.9, 11.9, 'D', { head: 2.6 }]]],
    ['H', 12.6, 1.7, 4.7, [[2.5, 3.3, 'D', { head: 2.3 }], [3.75, 4.5, 'D', { head: 2.3 }]]],
    ['V', 3.4, 12.8, 14.3],
    ['V', 6.1, 8.9, 14.5, [[10.8, 11.8, 'D', { head: 2.6 }]]],
    ['H', 11.9, 4.9, 6.1, [[5.05, 5.9, 'd']]],
    ['V', 11.7, 8.9, 14.5],
    ['V', 16.2, 8.9, 14.5, [[9.6, 10.7, 'D', { head: 2.5 }]]],
    ['V', 18.3, 6.7, 14.5, [[7.3, 8.3, 'd']]],
    ['H', 11.5, 16.4, 18.3, [[16.55, 17.45, 'd']]],
    ['V', 20.0, 6.7, 8.9, [[7.7, 8.6, 'd']]],
    // balcony parapets
    ['V', 0, 1.5, 8.9, [], { h: 1.1, m: 'render' }],
    ['H', 1.5, 0, 2.6, [], { h: 1.1, m: 'render' }],
    ['H', 8.7, 0, 1.5, [], { h: 1.1, m: 'render' }],
    ['V', 24.8, 1.5, 8.9, [], { h: 1.4, m: 'stucco' }],
    ['H', 1.5, 23.0, 25, [], { h: 1.4, m: 'stucco' }],
    ['H', 8.7, 23.0, 25, [], { h: 1.4, m: 'stucco' }],
    ...LIFT('concrete'),
  ],
  '2F': [
    ['H', 1.5, 1.5, 23.0, [[2.6, 5.0, 'w'], [18.6, 21.4, 'w']], { m: 'stucco' }],
    ['V', 1.5, 1.5, 10.3, [[2.85, 4.75, 'w'], [7.15, 9.05, 'w']], { m: 'stucco' }],
    ['H', 10.1, 1.5, 12.35, [], { m: 'stucco' }],
    ['V', 22.8, 1.5, 8.1, [[4.0, 5.9, 'w']], { m: 'travertine' }],
    ['V', 7.3, 1.5, 6.1],
    ['H', 5.9, 7.3, 9.7, [[8.35, 9.2, 'd', { side: -1 }]]],
    ['H', 3.5, 7.5, 9.5, [[8.6, 9.4, 'd', { side: -1 }]]],
    ['V', 9.5, 1.5, 10.3, [[6.85, 7.75, 'D', { head: 2.6 }], [8.6, 9.5, 'd', { side: -1 }]]],
    ['V', 14.8, 1.5, 8.1, [[6.75, 7.7, 'D', { head: 2.6 }]], { m: 'concrete' }],
    ['V', 17.0, 1.5, 6.1],
    ['H', 5.9, 15.0, 17.2, [[15.3, 16.2, 'd', { side: -1 }]]],
    ['H', 3.5, 15.0, 17.0, [[15.2, 16.0, 'd', { side: -1 }]]],
    ['H', 6.5, 11.2, 15.0],
    ['H', 7.9, 9.5, 23.0, [[12.95, 13.95, 'd'], [15.2, 22.6, 'S', { gap: [17.2, 18.9] }]]],
    ['V', 12.15, 7.9, 10.3],
    // terrace parapets
    ['V', 1.5, 10.3, 14.5, [], { h: 1.1, m: 'render' }],
    ['H', 14.3, 1.5, 23.0, [], { h: 1.1, m: 'stucco' }],
    ['V', 22.8, 8.1, 14.5, [], { h: 1.1, m: 'stucco' }],
    ...LIFT('concrete'),
  ],
  RF: [
    ['H', 1.5, 3.8, 17.2, [[6.6, 8.6, 'w']]],
    ['H', 6.5, 3.8, 17.2, [[9.8, 10.8, 'd', { side: -1 }], [15.2, 16.1, 'd', { side: -1 }], [5.2, 8.3, 'w']]],
    ['V', 3.8, 1.5, 6.7, [], { m: 'stucco' }],
    ['V', 17.0, 1.5, 6.7, [], { m: 'travertine' }],
    ['V', 14.8, 1.5, 6.7],
    ['V', 9.5, 1.5, 6.7, [[2.5, 3.4, 'd', { side: -1 }], [3.9, 4.8, 'd', { side: -1 }]]],
    ['H', 3.5, 4.0, 9.5, [[4.2, 5.0, 'd', { side: -1 }]]],
    ['V', 5.8, 1.5, 3.5],
    // roof parapets
    ['V', 1.5, 1.5, 10.3, [], { h: 1.0, m: 'stucco' }],
    ['H', 10.1, 1.5, 12.35, [], { h: 1.0, m: 'stucco' }],
    ['V', 12.15, 8.1, 10.3, [], { h: 1.0, m: 'stucco' }],
    ['H', 7.9, 12.35, 23.0, [], { h: 1.0, m: 'stucco' }],
    ['V', 22.8, 1.5, 8.1, [], { h: 1.0, m: 'render' }],
    ['H', 1.5, 1.5, 3.8, [], { h: 1.0, m: 'stucco' }],
    ['H', 1.5, 17.2, 23.0, [], { h: 1.0, m: 'stucco' }],
    ...LIFT('concrete'),
  ],
};

const CORE = [11.2, 1.7, 14.8, 6.5];

// Slabs: { top (world y), t, pos: rects, neg: rects, m }
export const SLABS = [
  { id: 'b1', top: -4.1, t: 0.4, pos: [[0, 0, 25, 16]], neg: [] },
  {
    id: 'gf', top: 0, t: 0.3,
    pos: [[0, 1.5, 25, 8.9], [13.2, 8.9, 25, 16]],
    neg: [CORE, [0, 6.7, 4.3, 8.7], [13.4, 12.0, 20.8, 15.8], [23.0, 8.9, 24.8, 14.6]],
  },
  { id: 'gf-passage', top: -0.15, t: 0.3, pos: [[0, 0, 25, 1.5]], neg: [] },
  { id: 'gf-porch', top: -0.3, t: 0.3, pos: [[0, 6.7, 2.8, 8.7]], neg: [], m: 'concrete' },
  { id: 'gf-step', top: -0.15, t: 0.3, pos: [[2.8, 6.7, 4.3, 8.7]], neg: [], m: 'concrete' },
  { id: 'gf-garden', top: -0.15, t: 0.45, pos: [[13.4, 12.0, 20.8, 15.8]], neg: [] },
  {
    id: '1f', top: 4.7, t: 0.3,
    pos: [[0, 1.5, 25, 8.7], [1.5, 8.7, 23, 14.5], [6.5, 14.5, 13.2, 16], [21, 14.5, 23, 16], [23, 8.7, 25, 16]],
    neg: [CORE],
  },
  { id: '2f', top: 8.9, t: 0.3, pos: [[1.5, 1.5, 23, 14.5]], neg: [CORE] },
  { id: 'rf', top: 13.1, t: 0.3, pos: [[1.5, 1.5, 12.35, 10.3], [12.35, 1.5, 23, 8.1]], neg: [CORE] },
  { id: 'ur', top: 16.3, t: 0.3, pos: [[3.8, 1.5, 17.2, 6.7]], neg: [] },
];

// Rooms. rects = floor finish rectangles; label = [u, v] (defaults to first rect centre).
// dims are the clear sizes read from the plans ("as drawn"); h is the storey height.
const R = (id, level, name, rects, floor, o = {}) => ({ id, level, name, rects, floor, ...o });
export const ROOMS = [
  // ---- Basement
  R('b-wash', 'B1', 'Wash', [[0.2, 0.5, 3.2, 2.3]], 'terrazzo', { dims: [3.0, 1.8] }),
  R('b-wc', 'B1', 'WC', [[3.4, 0.5, 5.4, 2.3]], 'terrazzo', { dims: [2.0, 1.8] }),
  R('b-store1', 'B1', 'Store', [[5.6, 0.5, 9.5, 2.3]], 'concrete', { dims: [3.9, 1.8] }),
  R('b-dining', 'B1', 'Open kitchen · Dining', [[0.2, 2.5, 9.5, 6.5]], 'travertine', { dims: [9.3, 4.0], label: [4.8, 3.55] }),
  R('b-stair', 'B1', 'Stair hall', [[9.7, 0.5, 11.2, 6.5], [11.2, 0.5, 14.8, 1.7]], 'travertine', { label: [10.45, 1.1], short: true }),
  R('b-lobby', 'B1', '', [[15.0, 0.5, 17.0, 2.3]], 'travertine'),
  R('b-gbath', 'B1', 'Bath', [[17.2, 0.5, 19.8, 2.3]], 'terrazzo', { dims: [2.6, 1.8] }),
  R('b-guest', 'B1', 'Guest bedroom', [[15.0, 2.5, 19.0, 6.5]], 'oak', { dims: [4.0, 4.0], label: [17.0, 5.9] }),
  R('b-store2', 'B1', 'Store', [[19.2, 2.5, 21.8, 6.5]], 'concrete', { dims: [2.6, 4.0] }),
  R('b-bath2', 'B1', 'Bath', [[20.0, 0.5, 21.8, 2.3]], 'terrazzo', { dims: [1.8, 1.8] }),
  R('b-pantry', 'B1', 'Pantry', [[22.0, 0.5, 24.8, 2.3]], 'terrazzo', { dims: [2.8, 1.8] }),
  R('b-driver', 'B1', 'Driver', [[22.0, 2.5, 24.8, 5.0]], 'oak', { dims: [2.8, 2.5] }),
  R('b-svc', 'B1', '', [[22.0, 5.2, 24.8, 6.7], [23.0, 6.7, 24.8, 15.5]], 'concrete'),
  R('b-court', 'B1', 'Sunken courtyard', [[0.2, 6.7, 6.3, 15.5]], 'pebble', { dims: [2.75, 8.8], label: [4.9, 12.6], top: 8.3, exterior: true, yOff: -0.15 }),
  R('b-garden', 'B1', 'Garden', [[0.3, 8.95, 3.5, 13.6]], 'grass', { label: [1.9, 13.15], short: true, noBox: true, yOff: -0.1 }),
  R('b-water', 'B1', 'Water', [[0.45, 6.95, 3.35, 8.7]], 'water', { label: [1.9, 7.82], short: true, noBox: true, yOff: -0.02 }),
  R('b-living', 'B1', 'Living area', [[6.5, 6.7, 13.2, 15.5]], 'travertine', { dims: [6.7, 6.6], label: [9.85, 10.2], top: 8.3 }),
  R('b-reception', 'B1', 'Reception', [[13.2, 6.7, 22.8, 15.5]], 'travertine', { dims: [9.6, 8.8], label: [18.0, 13.55] }),
  // ---- Ground
  R('g-dewaniya', 'GF', 'Dewaniya', [[0.2, 1.7, 7.5, 6.5]], 'oak', { dims: [7.3, 4.8], label: [3.85, 3.0] }),
  R('g-wc', 'GF', 'WC', [[7.7, 1.7, 9.5, 3.5]], 'terrazzo', { dims: [1.8, 1.8], short: true }),
  R('g-wash', 'GF', 'Wash', [[7.7, 3.7, 9.5, 6.5]], 'terrazzo', { dims: [1.8, 2.8], short: true, label: [8.3, 4.9] }),
  R('g-stair', 'GF', 'Stair hall', [[9.7, 1.7, 11.2, 6.5], [11.2, 1.7, 14.8, 1.7]], 'travertine', { short: true, label: [10.45, 4.1] }),
  R('g-kitchen', 'GF', 'Clean kitchen', [[15.0, 1.7, 20.8, 6.5]], 'travertine', { dims: [5.8, 4.8], label: [17.9, 5.5] }),
  R('g-dirty', 'GF', 'Dirty kitchen', [[21.0, 1.7, 24.8, 6.5]], 'terrazzo', { dims: [3.8, 4.8], label: [22.7, 4.1] }),
  R('g-porch', 'GF', 'Entrance', [[0.2, 6.7, 4.3, 8.7]], 'concrete', { label: [1.45, 7.25], short: true, noFloor: true, exterior: true }),
  R('g-hall', 'GF', 'Entrance hall', [[4.5, 6.7, 13.2, 8.9]], 'travertine', { dims: [8.7, 2.0], label: [8.6, 7.45] }),
  R('g-reception', 'GF', 'Reception · Dining', [[13.2, 6.7, 22.85, 8.9], [13.2, 8.9, 20.8, 11.8]], 'travertine', { dims: [7.6, 5.1], label: [17.0, 7.75] }),
  R('g-garden', 'GF', 'Garden', [[13.4, 12.0, 20.8, 15.8]], 'grass', { dims: [7.4, 3.8], label: [17.1, 13.2], exterior: true, yOff: -0.15 }),
  R('g-powder', 'GF', 'Powder', [[21.0, 8.9, 22.8, 10.7]], 'terrazzo', { dims: [1.8, 1.8], short: true }),
  R('g-wash2', 'GF', 'Wash', [[21.0, 10.9, 22.8, 13.1]], 'terrazzo', { dims: [1.8, 2.2], short: true }),
  R('g-wc2', 'GF', 'WC', [[21.0, 13.3, 22.8, 15.8]], 'terrazzo', { dims: [1.8, 2.5], short: true }),
  R('g-svc', 'GF', '', [[23.05, 6.7, 24.8, 8.7]], 'concrete'),
  // ---- First
  R('f-master1', '1F', 'Master bedroom', [[2.8, 1.7, 9.5, 6.5]], 'oak', { dims: [6.7, 4.8], label: [5.9, 5.9] }),
  R('f-balcony1', '1F', 'Balcony', [[0.2, 1.7, 2.6, 8.7], [2.6, 6.7, 3.7, 8.7]], 'larch', { label: [2.05, 7.7], short: true, exterior: true }),
  R('f-lobby', '1F', 'Family lobby', [[3.9, 6.7, 9.5, 8.7]], 'travertine', { dims: [5.6, 2.0], label: [6.3, 7.5] }),
  R('f-stair', '1F', 'Stair hall', [[9.7, 1.7, 11.2, 6.5]], 'travertine', { short: true, label: [10.45, 4.1] }),
  R('f-corridor', '1F', 'Corridor', [[9.7, 6.7, 18.3, 8.7]], 'travertine', { dims: [8.6, 2.0], label: [13.5, 7.4] }),
  R('f-bath1', '1F', 'Bath', [[15.0, 1.7, 17.6, 3.5]], 'terrazzo', { dims: [2.6, 1.8], short: true }),
  R('f-dress2', '1F', 'Dressing', [[15.0, 3.7, 17.6, 6.5]], 'oak', { dims: [2.6, 2.8] }),
  R('f-master2', '1F', 'Master bedroom', [[17.8, 1.7, 22.8, 6.5]], 'oak', { dims: [5.0, 4.8], label: [20.3, 5.9] }),
  R('f-balcony2', '1F', 'Balcony', [[23.0, 1.7, 24.8, 8.7]], 'larch', { short: true, exterior: true }),
  R('f-bath2', '1F', 'Bath', [[20.2, 6.7, 22.8, 8.7]], 'terrazzo', { dims: [2.6, 2.0], short: true }),
  R('f-wash', '1F', 'Wash', [[1.7, 8.9, 4.7, 12.6]], 'terrazzo', { dims: [3.0, 3.7], label: [3.5, 11.2] }),
  R('f-shower', '1F', 'Shower', [[1.7, 12.8, 3.4, 14.3]], 'terrazzo', { short: true }),
  R('f-wc', '1F', 'WC', [[3.6, 12.8, 4.7, 14.3]], 'terrazzo', { short: true }),
  R('f-pass', '1F', '', [[4.9, 8.9, 6.1, 11.9]], 'oak'),
  R('f-store', '1F', 'Store', [[4.9, 12.1, 6.1, 14.3]], 'oak', { short: true }),
  R('f-dress1', '1F', 'Dressing room', [[6.3, 8.9, 11.7, 14.3]], 'oak', { dims: [5.4, 5.4], label: [9.0, 12.9] }),
  R('f-master3', '1F', 'Master bedroom', [[11.9, 8.9, 16.2, 14.3]], 'oak', { dims: [4.3, 5.4], label: [14.05, 9.6] }),
  R('f-lobby3', '1F', '', [[16.4, 8.9, 18.3, 11.5]], 'oak'),
  R('f-bath3', '1F', 'Bath', [[16.4, 11.7, 18.3, 14.3]], 'terrazzo', { dims: [1.9, 2.6], short: true }),
  R('f-master4', '1F', 'Master bedroom', [[18.5, 8.9, 22.8, 14.3], [18.5, 6.7, 20.0, 8.9]], 'oak', { dims: [4.3, 5.4], label: [20.65, 9.6] }),
  // ---- Second
  R('s-studio', '2F', 'Photography studio', [[1.7, 1.7, 7.3, 10.1], [7.3, 6.1, 9.5, 10.1]], 'concrete', { dims: [7.8, 8.4], label: [4.5, 9.2] }),
  R('s-bath1', '2F', 'Bath', [[7.5, 1.7, 9.5, 3.5]], 'terrazzo', { short: true }),
  R('s-pantry1', '2F', 'Pantry', [[7.5, 3.7, 9.5, 5.9]], 'terrazzo', { short: true }),
  R('s-stair', '2F', 'Stair hall', [[9.7, 1.7, 11.2, 6.5], [9.7, 6.7, 14.8, 7.9]], 'travertine', { short: true, label: [10.45, 4.1] }),
  R('s-store', '2F', 'Store', [[9.7, 8.1, 12.15, 10.1]], 'concrete', { dims: [2.45, 2.0], short: true }),
  R('s-bath2', '2F', 'Bath', [[15.0, 1.7, 17.0, 3.5]], 'terrazzo', { short: true }),
  R('s-pantry2', '2F', 'Pantry', [[15.0, 3.7, 17.0, 5.9]], 'terrazzo', { short: true }),
  R('s-office', '2F', 'Office', [[17.2, 1.7, 22.8, 7.9], [15.0, 6.1, 17.2, 7.9]], 'oak', { dims: [5.6, 6.2], label: [20.0, 6.9] }),
  R('s-terrace', '2F', 'Roof terrace', [[1.7, 10.3, 22.8, 14.3], [12.35, 8.1, 22.8, 10.3]], 'larch', { dims: [21.1, 4.0], label: [11.2, 12.2], exterior: true }),
  // ---- Roof
  R('r-bath', 'RF', 'Bath', [[4.0, 1.7, 5.8, 3.5]], 'terrazzo', { short: true }),
  R('r-laundry', 'RF', 'Laundry', [[6.0, 1.7, 9.5, 3.5]], 'terrazzo', { dims: [3.5, 1.8] }),
  R('r-maid', 'RF', 'Maid room', [[4.0, 3.7, 9.5, 6.5]], 'oak', { dims: [5.5, 2.8] }),
  R('r-stair', 'RF', 'Stair', [[9.7, 1.7, 11.2, 6.5], [11.2, 5.3, 14.8, 6.5]], 'travertine', { short: true, label: [10.45, 4.1] }),
  R('r-mech', 'RF', 'Mech.', [[15.0, 1.7, 17.0, 6.5]], 'concrete', { dims: [2.0, 4.8], short: true }),
  R('r-roof', 'RF', 'Roof', [[1.7, 6.7, 12.15, 10.1], [1.7, 1.7, 3.8, 6.7], [17.2, 1.7, 22.8, 7.9], [12.15, 6.7, 17.2, 7.9]], 'gravel', { label: [6.5, 8.5], short: true, exterior: true }),
];
export const roomById = Object.fromEntries(ROOMS.map((r) => [r.id, r]));

// ---------------------------------------------------------------- furniture proxies
// box: ['b', levelId, u0, v0, u1, v1, y0, y1, material, opts]   (y relative to the level's floor)
// cyl: ['c', levelId, u, v, radius, y0, y1, material]
// sph: ['s', levelId, u, v, y, radius, material]
const F = [];
const b = (L, u0, v0, u1, v1, y0, y1, m, o) => F.push(['b', L, u0, v0, u1, v1, y0, y1, m, o || {}]);
const c = (L, u, v, r, y0, y1, m) => F.push(['c', L, u, v, r, y0, y1, m]);
const s = (L, u, v, y, r, m) => F.push(['s', L, u, v, y, r, m]);

// sofa run: seat rectangle plus a back along one side ('N' = low v, 'S' = high v, 'W' = low u, 'E' = high u)
function sofa(L, u0, v0, u1, v1, back, m = 'fabric') {
  b(L, u0, v0, u1, v1, 0.08, 0.42, m);
  const t = 0.2;
  if (back === 'N') b(L, u0, v0, u1, v0 + t, 0.42, 0.82, m);
  if (back === 'S') b(L, u0, v1 - t, u1, v1, 0.42, 0.82, m);
  if (back === 'W') b(L, u0, v0, u0 + t, v1, 0.42, 0.82, m);
  if (back === 'E') b(L, u1 - t, v0, u1, v1, 0.42, 0.82, m);
}
function table(L, u0, v0, u1, v1, h, m = 'oak') {
  b(L, u0, v0, u1, v1, h - 0.06, h, m);
  const i = 0.12, w = 0.07;
  for (const [u, v] of [[u0 + i, v0 + i], [u1 - i - w, v0 + i], [u0 + i, v1 - i - w], [u1 - i - w, v1 - i - w]]) b(L, u, v, u + w, v + w, 0, h - 0.06, m, { e: 0 });
}
function chair(L, u, v, dir, m = 'fabric') {
  const w = 0.46;
  b(L, u - w / 2, v - w / 2, u + w / 2, v + w / 2, 0.1, 0.46, m);
  const t = 0.07;
  if (dir === 'N') b(L, u - w / 2, v - w / 2, u + w / 2, v - w / 2 + t, 0.46, 0.86, m, { e: 0 });
  if (dir === 'S') b(L, u - w / 2, v + w / 2 - t, u + w / 2, v + w / 2, 0.46, 0.86, m, { e: 0 });
  if (dir === 'W') b(L, u - w / 2, v - w / 2, u - w / 2 + t, v + w / 2, 0.46, 0.86, m, { e: 0 });
  if (dir === 'E') b(L, u + w / 2 - t, v - w / 2, u + w / 2, v + w / 2, 0.46, 0.86, m, { e: 0 });
}
function bed(L, u0, v0, u1, v1, head) {
  b(L, u0, v0, u1, v1, 0.12, 0.5, 'linen');
  const t = 0.12;
  if (head === 'E') { b(L, u1, v0 - 0.5, u1 + t, v1 + 0.5, 0, 1.25, 'oak'); b(L, u1 - 0.55, v0 - 0.55, u1, v0 - 0.08, 0, 0.5, 'oak'); b(L, u1 - 0.55, v1 + 0.08, u1, v1 + 0.55, 0, 0.5, 'oak'); }
  if (head === 'W') { b(L, u0 - t, v0 - 0.5, u0, v1 + 0.5, 0, 1.25, 'oak'); b(L, u0, v0 - 0.55, u0 + 0.55, v0 - 0.08, 0, 0.5, 'oak'); b(L, u0, v1 + 0.08, u0 + 0.55, v1 + 0.55, 0, 0.5, 'oak'); }
  if (head === 'N') { b(L, u0 - 0.5, v0 - t, u1 + 0.5, v0, 0, 1.25, 'oak'); b(L, u0 - 0.55, v0, u0 - 0.08, v0 + 0.55, 0, 0.5, 'oak'); b(L, u1 + 0.08, v0, u1 + 0.55, v0 + 0.55, 0, 0.5, 'oak'); }
}
function tree(L, u, v, trunk, r, y0 = 0) {
  c(L, u, v, 0.07, y0, y0 + trunk, 'bark');
  s(L, u, v, y0 + trunk + r * 0.72, r, 'foliage');
  s(L, u + r * 0.45, v - r * 0.3, y0 + trunk + r * 0.35, r * 0.62, 'foliage');
  s(L, u - r * 0.4, v + r * 0.35, y0 + trunk + r * 0.5, r * 0.58, 'foliage');
}
function shrub(L, u, v, y0, r) { s(L, u, v, y0 + r * 0.7, r, 'foliage'); }

// ---- Basement
b('B1', 2.0, 2.5, 8.0, 3.1, 0, 0.92, 'travertine');
b('B1', 8.0, 2.5, 9.5, 3.15, 0, 2.15, 'steel');
b('B1', 0.2, 2.7, 0.65, 6.3, 0, 0.9, 'oak');
table('B1', 2.15, 4.2, 7.2, 5.6, 0.76);
for (let i = 0; i < 6; i++) { chair('B1', 2.6 + i * 0.83, 3.95, 'N'); chair('B1', 2.6 + i * 0.83, 5.85, 'S'); }
chair('B1', 1.9, 4.9, 'W');
// courtyard: water basin rim, garden kerb, trees
b('B1', 0.35, 6.85, 3.45, 6.95, -0.15, 0.12, 'concrete'); b('B1', 0.35, 8.7, 3.45, 8.8, -0.15, 0.12, 'concrete');
b('B1', 3.35, 6.95, 3.45, 8.7, -0.15, 0.12, 'concrete'); b('B1', 0.2, 6.95, 0.45, 8.7, -0.15, 0.12, 'concrete');
tree('B1', 2.0, 10.3, 2.6, 1.25, -0.1); tree('B1', 1.8, 12.4, 2.2, 1.1, -0.1);
shrub('B1', 0.9, 9.5, -0.1, 0.45); shrub('B1', 3.0, 11.4, -0.1, 0.4); shrub('B1', 0.8, 13.1, -0.1, 0.4);
// living
b('B1', 7.85, 8.45, 11.85, 8.75, 0, 2.3, 'oak'); b('B1', 7.85, 8.75, 11.85, 9.1, 0, 0.42, 'oak');
b('B1', 8.7, 8.75, 11.0, 8.8, 0.75, 1.95, 'steel');
sofa('B1', 7.9, 13.9, 12.1, 14.85, 'S'); sofa('B1', 11.3, 10.6, 12.25, 13.9, 'E');
b('B1', 12.6, 10.35, 13.0, 14.0, 0, 0.8, 'oak');
sofa('B1', 7.7, 12.7, 8.5, 13.5, 'W');
c('B1', 9.9, 12.2, 0.6, 0.0, 0.36, 'travertine');
// reception
sofa('B1', 15.7, 14.4, 21.3, 15.3, 'S'); sofa('B1', 13.75, 9.0, 14.65, 13.9, 'W'); sofa('B1', 21.0, 9.0, 21.9, 13.9, 'E');
sofa('B1', 17.2, 7.55, 18.6, 8.3, 'N'); sofa('B1', 16.1, 7.6, 16.9, 8.35, 'N'); sofa('B1', 18.9, 7.6, 19.7, 8.35, 'N');
for (const [u, v] of [[15.8, 9.7], [18.3, 9.7], [15.8, 11.95], [18.3, 11.95]]) table('B1', u, v, u + 1.9, v + 0.75, 0.42);
c('B1', 14.2, 14.85, 0.28, 0, 0.5, 'travertine'); c('B1', 21.5, 14.85, 0.28, 0, 0.5, 'travertine');
// guest bedroom
bed('B1', 16.35, 3.4, 18.4, 5.3, 'E'); b('B1', 15.0, 2.5, 15.6, 4.2, 0, 2.4, 'oak');
b('B1', 22.05, 3.1, 23.05, 4.95, 0.12, 0.5, 'linen'); b('B1', 22.0, 0.5, 24.2, 1.1, 0, 0.9, 'travertine');
b('B1', 0.3, 0.5, 3.0, 1.0, 0, 0.85, 'travertine'); b('B1', 4.9, 0.55, 5.35, 1.2, 0, 0.42, 'ceramic');
// ---- Ground
sofa('GF', 0.3, 1.8, 5.5, 2.65, 'N'); sofa('GF', 0.3, 2.65, 1.15, 5.55, 'W'); sofa('GF', 0.3, 5.55, 6.3, 6.4, 'S');
table('GF', 1.7, 3.75, 3.5, 4.45, 0.4); table('GF', 4.2, 3.75, 6.0, 4.45, 0.4);
b('GF', 7.15, 1.9, 7.5, 5.1, 0, 2.6, 'oak'); b('GF', 7.1, 3.3, 7.15, 4.7, 0.8, 1.7, 'steel');
c('GF', 6.9, 6.1, 0.2, 0, 1.5, 'steel');
b('GF', 8.9, 3.8, 9.5, 6.4, 0, 0.85, 'travertine'); b('GF', 8.95, 1.9, 9.45, 2.6, 0, 0.42, 'ceramic');
b('GF', 16.8, 3.5, 19.0, 4.5, 0, 0.92, 'travertine');
for (const u of [17.25, 17.9, 18.55]) b('GF', u - 0.18, 4.62, u + 0.18, 4.98, 0.3, 0.66, 'fabric', { e: 0 });
b('GF', 15.6, 1.7, 20.8, 2.3, 0, 0.92, 'travertine'); b('GF', 15.0, 2.3, 15.6, 6.5, 0, 2.5, 'oak');
b('GF', 24.2, 2.3, 24.8, 5.8, 0, 0.92, 'steel'); b('GF', 22.4, 1.7, 24.8, 2.3, 0, 0.92, 'steel');
b('GF', 21.0, 5.8, 24.8, 6.5, 0, 2.15, 'steel');
b('GF', 8.35, 8.35, 11.35, 8.72, 0, 0.82, 'oak');
c('GF', 8.05, 8.55, 0.2, 0, 0.55, 'concrete'); shrub('GF', 8.05, 8.55, 0.55, 0.3);
c('GF', 11.65, 8.55, 0.2, 0, 0.55, 'concrete'); shrub('GF', 11.65, 8.55, 0.55, 0.3);
sofa('GF', 13.7, 9.05, 15.3, 9.8, 'N'); sofa('GF', 13.7, 10.95, 15.3, 11.7, 'S'); c('GF', 14.5, 10.38, 0.38, 0, 0.38, 'travertine');
table('GF', 16.95, 9.6, 19.75, 10.6, 0.76);
for (const u of [17.45, 18.35, 19.25]) { chair('GF', u, 9.32, 'N'); chair('GF', u, 10.88, 'S'); }
chair('GF', 20.05, 10.1, 'E');
tree('GF', 14.7, 14.7, 1.7, 0.85, -0.15); tree('GF', 16.6, 14.9, 1.5, 0.8, -0.15); tree('GF', 18.4, 14.7, 1.8, 0.9, -0.15); tree('GF', 20.0, 14.9, 1.5, 0.75, -0.15);
shrub('GF', 13.9, 15.3, -0.15, 0.35); shrub('GF', 17.5, 15.35, -0.15, 0.32); shrub('GF', 19.2, 15.4, -0.15, 0.3);
b('GF', 22.25, 11.0, 22.8, 13.0, 0, 0.85, 'travertine'); b('GF', 21.9, 14.9, 22.6, 15.5, 0, 0.42, 'ceramic');
// ---- First
bed('1F', 7.2, 3.05, 9.25, 5.15, 'E'); sofa('1F', 5.0, 3.3, 5.85, 4.9, 'W'); b('1F', 4.15, 3.5, 4.55, 4.7, 0, 0.4, 'oak');
sofa('1F', 4.5, 2.1, 5.3, 2.9, 'N'); b('1F', 3.0, 2.9, 3.3, 5.2, 0, 0.55, 'oak');
b('1F', 0.2, 1.7, 1.5, 8.7, 0, 0.8, 'render');
for (let i = 0; i < 7; i++) shrub('1F', 0.85, 2.3 + i * 0.95, 0.8, 0.42);
b('1F', 7.0, 8.1, 9.5, 8.7, 0, 0.92, 'oak'); b('1F', 9.7, 8.15, 15.6, 8.7, 0, 2.6, 'oak');
bed('1F', 18.05, 2.3, 20.1, 4.3, 'W'); b('1F', 22.35, 2.6, 22.7, 4.8, 0, 0.5, 'oak');
b('1F', 6.3, 8.9, 11.7, 9.5, 0, 2.7, 'oak'); b('1F', 11.1, 9.5, 11.7, 13.7, 0, 2.7, 'oak'); b('1F', 6.9, 13.7, 11.7, 14.3, 0, 2.7, 'oak');
b('1F', 8.1, 10.8, 9.9, 12.4, 0, 0.95, 'travertine');
b('1F', 2.1, 9.0, 4.3, 9.75, 0, 0.6, 'ceramic'); b('1F', 1.7, 10.1, 2.3, 12.5, 0, 0.85, 'travertine');
b('1F', 3.9, 13.5, 4.5, 14.2, 0, 0.42, 'ceramic');
bed('1F', 12.15, 10.9, 14.2, 12.9, 'W'); b('1F', 15.85, 10.5, 16.2, 13.1, 0, 0.5, 'oak');
bed('1F', 20.6, 10.8, 22.65, 12.8, 'E'); b('1F', 18.5, 10.6, 18.85, 12.9, 0, 0.5, 'oak');
b('1F', 16.5, 12.6, 17.1, 14.2, 0, 0.85, 'travertine'); b('1F', 20.4, 6.8, 21.0, 7.5, 0, 0.42, 'ceramic');
b('1F', 15.05, 3.8, 15.6, 6.4, 0, 2.6, 'oak');
// ---- Second
b('2F', 1.85, 2.2, 1.95, 6.2, 0, 2.9, 'linen'); b('2F', 1.95, 2.2, 5.0, 6.2, 0, 0.03, 'linen', { e: 0 });
c('2F', 5.6, 7.2, 0.03, 0, 1.5, 'steel'); b('2F', 5.45, 7.08, 5.75, 7.32, 1.5, 1.72, 'steel');
c('2F', 3.9, 7.9, 0.03, 0, 2.1, 'steel'); b('2F', 3.5, 7.75, 4.3, 7.85, 1.7, 2.5, 'linen');
c('2F', 7.0, 7.7, 0.03, 0, 2.1, 'steel'); b('2F', 6.6, 7.55, 7.4, 7.65, 1.7, 2.5, 'linen');
b('2F', 8.1, 3.75, 9.5, 5.85, 0, 0.92, 'travertine'); b('2F', 16.35, 3.75, 17.0, 5.85, 0, 0.92, 'travertine');
table('2F', 19.0, 3.3, 21.4, 4.3, 0.75); chair('2F', 20.2, 2.95, 'N'); chair('2F', 19.6, 4.7, 'S'); chair('2F', 20.8, 4.7, 'S');
b('2F', 17.2, 1.7, 17.6, 5.6, 0, 2.3, 'oak'); sofa('2F', 21.6, 5.4, 22.6, 7.6, 'E');
table('2F', 6.4, 11.75, 8.4, 12.75, 0.76, 'larch');
for (const u of [6.8, 7.4, 8.0]) { chair('2F', u, 11.48, 'N'); chair('2F', u, 13.02, 'S'); }
b('2F', 1.9, 10.6, 2.6, 13.6, 0, 0.92, 'concrete');
sofa('2F', 16.0, 9.4, 16.85, 12.6, 'W'); sofa('2F', 19.9, 9.4, 20.75, 12.6, 'E'); table('2F', 17.4, 10.55, 19.3, 11.3, 0.42, 'larch');
b('2F', 12.6, 13.6, 22.0, 14.3, 0, 0.5, 'concrete');
for (let i = 0; i < 10; i++) shrub('2F', 13.1 + i * 0.95, 13.95, 0.5, 0.4);
b('2F', 22.0, 8.9, 22.8, 14.3, 0, 1.22, 'render');
for (let i = 0; i < 6; i++) shrub('2F', 22.4, 9.4 + i * 0.9, 1.22, 0.4);
// ---- Roof
b('RF', 4.1, 4.4, 5.1, 6.4, 0.12, 0.5, 'linen'); b('RF', 6.2, 4.4, 7.2, 6.4, 0.12, 0.5, 'linen');
b('RF', 6.0, 1.7, 9.5, 2.3, 0, 0.9, 'travertine');
b('RF', 10.2, 2.2, 15.0, 6.0, 3.2, 4.7, 'concrete');
// ---- Street and service-street elevations (character taken from the owner's reference renders;
// sizes are illustrative). Heights on 'GF' are above the ground-floor finish; the street is at -0.45.
b('GF', -0.06, 1.45, 0.0, 8.95, 4.38, 5.82, 'render'); // charcoal band over the balcony slab edge
b('GF', -0.25, 13.3, 0.2, 14.1, -0.45, 4.7, 'render'); // street pylon
b('GF', -0.05, 9.5, 0.0, 11.1, 0.75, 1.3, 'render', { e: 0 }); // blank plate (house number left off)
b('GF', 1.5, 8.9, 6.3, 14.5, 4.28, 4.39, 'oak', { e: 0 }); // timber soffit over the courtyard edge
for (const v of [0.6, 1.5, 2.4, 3.3, 4.2, 5.1, 6.0, 9.5, 10.4, 11.3, 12.2, 14.7, 15.5]) shrub('GF', -0.45, v, -0.45, 0.32);
b('2F', 1.5, 10.5, 5.2, 14.5, 2.95, 3.07, 'oak'); // terrace canopy, timber underside
b('2F', 1.4, 10.4, 5.3, 14.6, 3.07, 3.16, 'steel');
c('2F', 5.05, 10.7, 0.05, 0, 2.95, 'steel'); c('2F', 5.05, 14.15, 0.05, 0, 2.95, 'steel');
for (let i = 0; i < 5; i++) shrub('2F', 1.62, 10.75 + i * 0.8, 1.02, 0.36);
// service side
b('1F', 22.8, 8.15, 23.3, 8.75, 0, 9.4, 'render'); // charcoal frame, roof to first floor
b('GF', 24.86, 7.25, 24.94, 8.35, 0, 2.6, 'oak'); // service door, closed
b('GF', 25.0, 7.0, 25.3, 8.6, -0.15, 0, 'concrete'); b('GF', 25.0, 7.0, 25.6, 8.6, -0.3, -0.15, 'concrete');
b('GF', 25.0, 5.3, 25.05, 6.8, 0.75, 1.3, 'render', { e: 0 });
b('GF', 25.0, 14.6, 25.04, 15.7, -0.45, 2.1, 'steel');
for (const v of [1.2, 2.2, 3.2, 4.2, 9.4, 10.4, 11.4, 12.4, 13.4]) shrub('GF', 25.45, v, -0.45, 0.32);

export const FURNITURE = F;

// Warm lamps used only after dark: [u, v, world y, strength]
export const NIGHT_LAMPS = [
  ...[2.0, 6.75, 8.65, 10.3, 12.4, 14.6].map((v) => [-0.55, v, 0.05, 6.0]),
  [2.2, 7.7, 3.0, 5.0], [1.6, 3.0, 8.3, 5.0], [1.6, 6.2, 8.3, 5.0], [3.3, 12.4, 11.6, 5.0],
  [3.8, 4.1, 3.4, 5.0], [4.5, 5.5, 12.1, 4.0],
  ...[2.2, 4.6, 6.6, 9.4, 11.6, 13.8].map((v) => [25.55, v, 0.05, 6.0]),
  [25.3, 7.8, 3.5, 4.0], [23.9, 3.0, 8.3, 5.0], [23.9, 6.5, 8.3, 5.0],
  [20.3, 4.1, 7.9, 4.0], [20.0, 4.8, 12.1, 4.0],
];

// Main stair: three flights of eight treads wrapped round the lift, 27 risers per storey.
export const STAIR_LEVELS = ['B1', 'GF', '1F', '2F'];

// World-registered sheet annotations (plan space, drawn in oxidized red).
export const DIMS = [
  { a: [0, 0], b: [25, 0], off: -2.3, text: '25.00' }, // long side, above the plan
  { a: [0, 0], b: [0, 16], off: -2.3, text: '16.00' }, // street side, left of the plan
];
export const SITE_NOTES = [
  { at: [-1.15, 8], text: 'STREET', rot: 90 },
  { at: [26.15, 8], text: 'SERVICE STREET', rot: -90 },
  { at: [12.5, 17.0], text: 'NEIGHBOUR', rot: 0 },
];

// ------------------------------------------------------------------ street row
// The villa is drawn as the fourth of six 16 m plots. The other five are FICTIONAL context massing:
// plain stepped blocks invented for the street view, not surveyed or designed buildings.
// Per neighbour: slot in the row, top of the main block, top of the upper block, the upper block's
// extent across the plot [v0, v1], the roof room's extent, and the balcony's extent (0 = none).
export const ROW = {
  slot: 3, pitch: 16, slots: 6,
  houses: [
    { slot: 0, h1: 8.8, h2: 12.6, up: [1.5, 10.2], rr: [4.0, 9.0], bal: [8.6, 14.0] },
    { slot: 1, h1: 9.4, h2: 13.4, up: [5.6, 14.5], rr: [8.0, 13.0], bal: [2.2, 7.4] },
    { slot: 2, h1: 8.4, h2: 12.0, up: [1.5, 14.5], rr: [5.5, 10.5], bal: 0 },
    { slot: 4, h1: 9.0, h2: 12.8, up: [1.5, 9.4], rr: [3.0, 8.0], bal: [9.0, 14.2] },
    { slot: 5, h1: 8.6, h2: 13.0, up: [6.4, 14.5], rr: [8.4, 13.4], bal: [2.0, 6.8] },
  ],
};
