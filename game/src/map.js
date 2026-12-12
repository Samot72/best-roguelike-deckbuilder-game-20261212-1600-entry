// Run map generation: a branching climb through the glasshouse,
// eleven floors of rooms ending at the Carrion Orchid.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(rng, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const NODE_META = {
  combat: { icon:'⚔', label:'Combat' },
  elite:  { icon:'♛', label:'Elite' },
  rest:   { icon:'☾', label:'Rest' },
  shop:   { icon:'◉', label:'Shop' },
  event:  { icon:'?', label:'Event' },
  boss:   { icon:'❀', label:'BOSS' },
  start:  { icon:'⌂', label:'Door' },
};
const FLOORS = 11; // floors 0..9 rooms, floor 10 boss
export function generateRunMap(rng) {
  const rows = [];
  for (let floor = 0; floor < FLOORS; floor++) {
    if (floor === FLOORS - 1) { rows.push([{ floor, col: 1, type: 'boss', next: [] }]); continue; }
    if (floor === FLOORS - 2) { // breather before the boss
      rows.push([{ floor, col: 0, type: 'rest', next: [] }, { floor, col: 2, type: 'shop', next: [] }]);
      continue;
    }
    const count = floor === 0 ? 3 : 2 + (rng() < 0.55 ? 1 : 0);
    const cols = count === 3 ? [0, 1, 2] : (rng() < 0.5 ? [0, 2] : [0, 1]);
    const row = cols.map(col => ({ floor, col, type: pickNodeType(rng, floor), next: [] }));
    rows.push(row);
  }
  // wire edges: each node links to the nearest node(s) on the next floor
  for (let floor = 0; floor < FLOORS - 1; floor++) {
    const here = rows[floor], above = rows[floor + 1];
    for (const node of here) {
      const sorted = [...above].sort((a, b) => Math.abs(a.col - node.col) - Math.abs(b.col - node.col));
      node.next = [above.indexOf(sorted[0])];
      if (sorted[1] && rng() < 0.45) node.next.push(above.indexOf(sorted[1]));
    }
    // make sure every node above is reachable from somewhere
    above.forEach((node, i) => {
      if (!here.some(h => h.next.includes(i))) {
        const nearest = [...here].sort((a, b) => Math.abs(a.col - node.col) - Math.abs(b.col - node.col))[0];
        nearest.next.push(i);
      }
    });
  }
  return rows;
}
function pickNodeType(rng, floor) {
  if (floor === 0) return 'combat';
  const roll = rng();
  if (floor >= 3 && roll < 0.13) return 'elite';
  if (roll < 0.24) return 'rest';
  if (roll < 0.36) return 'shop';
  if (roll < 0.52) return 'event';
  return 'combat';
}
export function tierForFloor(floor, type) {
  if (type === 'boss') return 'boss';
  if (type === 'elite') return 'elite';
  if (floor <= 2) return 'early';
  if (floor <= 6) return 'mid';
  return 'late';
}
