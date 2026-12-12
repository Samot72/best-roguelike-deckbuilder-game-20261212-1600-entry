// Enemy definitions: greenhouse pests with readable, cycling intents.
// move kinds: attack (dmg x hits), block, buff (str), debuff (weak/vuln on you),
// poison (on you), summon-free "charge" telegraphs a bigger hit next.
export const ENEMIES = {
  aphid:   { name:'Glass Aphid', hp:22, art:'aphid', moves:[
    { kind:'attack', dmg:5, hits:1 }, { kind:'attack', dmg:3, hits:2 }, { kind:'buff', str:2 } ] },
  snail:   { name:'Copper Snail', hp:34, art:'snail', moves:[
    { kind:'block', block:9 }, { kind:'attack', dmg:8, hits:1 }, { kind:'attack', dmg:6, hits:1 }, { kind:'block', block:12 } ] },
  moth:    { name:'Dust Moth', hp:26, art:'moth', moves:[
    { kind:'debuff', weak:2 }, { kind:'attack', dmg:7, hits:1 }, { kind:'attack', dmg:4, hits:2 } ] },
  beetle:  { name:'Verdigris Beetle', hp:44, art:'beetle', moves:[
    { kind:'attack', dmg:9, hits:1 }, { kind:'block', block:10 }, { kind:'attack', dmg:5, hits:2 }, { kind:'buff', str:2 } ] },
  mite:    { name:'Rust Mite', hp:18, art:'mite', moves:[
    { kind:'poison', poison:2 }, { kind:'attack', dmg:6, hits:1 } ] },
  wasp:    { name:'Orchid Wasp', hp:30, art:'wasp', moves:[
    { kind:'attack', dmg:4, hits:3 }, { kind:'debuff', vuln:2 }, { kind:'attack', dmg:11, hits:1 } ] },
  slug:    { name:'Mossback Slug', hp:52, art:'slug', moves:[
    { kind:'attack', dmg:10, hits:1 }, { kind:'buff', str:3 }, { kind:'attack', dmg:7, hits:2 } ] },
  mantis:  { name:'Praying Mantis', hp:40, art:'mantis', moves:[
    { kind:'charge' }, { kind:'attack', dmg:18, hits:1 }, { kind:'attack', dmg:6, hits:2 }, { kind:'debuff', weak:2 } ] },
  // elites
  stag:    { name:'Stag Beetle Tyrant', hp:78, art:'beetle', elite:true, moves:[
    { kind:'attack', dmg:12, hits:1 }, { kind:'block', block:14 }, { kind:'attack', dmg:7, hits:2 }, { kind:'buff', str:3 } ] },
  queenmoth:{ name:'Queen of Dust', hp:66, art:'moth', elite:true, moves:[
    { kind:'debuff', weak:2, vuln:1 }, { kind:'attack', dmg:6, hits:3 }, { kind:'poison', poison:3 }, { kind:'attack', dmg:14, hits:1 } ] },
  // boss
  orchid:  { name:'THE CARRION ORCHID', hp:150, art:'orchid', boss:true, moves:[
    { kind:'attack', dmg:9, hits:2 }, { kind:'poison', poison:3 }, { kind:'charge' },
    { kind:'attack', dmg:24, hits:1 }, { kind:'debuff', weak:2, vuln:2 }, { kind:'block', block:18 },
    { kind:'attack', dmg:6, hits:3 }, { kind:'buff', str:2 } ] },
};

// Encounter tables by depth: [ [enemyIds, weight], ... ]
export const ENCOUNTERS = {
  early: [ [['aphid','aphid'],3], [['snail'],2], [['moth','mite'],2], [['aphid','mite','aphid'],2], [['beetle'],1] ],
  mid:   [ [['beetle','aphid'],3], [['wasp','moth'],2], [['slug'],2], [['mantis'],2], [['mite','mite','wasp'],2], [['snail','beetle'],1] ],
  late:  [ [['mantis','wasp'],3], [['slug','moth'],2], [['beetle','beetle'],2], [['wasp','wasp','mite'],2], [['mantis','slug'],1] ],
  elite: [ [['stag'],1], [['queenmoth'],1] ],
  boss:  [ [['orchid'],1] ],
};
export function pickEncounter(rng, tier) {
  const table = ENCOUNTERS[tier] || ENCOUNTERS.early;
  let total = table.reduce((s, e) => s + e[1], 0);
  let roll = rng() * total;
  for (const [ids, w] of table) { roll -= w; if (roll <= 0) return ids; }
  return table[0][0];
}
export function intentLabel(move, enemy) {
  const str = enemy.str || 0;
  switch (move.kind) {
    case 'attack': return { icon:'⚔', text:`${move.dmg + str}${move.hits > 1 ? '×' + move.hits : ''}`, label:'attack', calm:false };
    case 'block': return { icon:'🛡', text:`${move.block}`, label:'defend', calm:true };
    case 'buff': return { icon:'↑', text:`+${move.str} Str`, label:'buff', calm:true };
    case 'debuff': return { icon:'☁', text:[move.weak ? `Weak ${move.weak}` : '', move.vuln ? `Vuln ${move.vuln}` : ''].filter(Boolean).join(' '), label:'hex', calm:false };
    case 'poison': return { icon:'☠', text:`Poison ${move.poison}`, label:'poison', calm:false };
    case 'charge': return { icon:'…', text:'charging!', label:'charge', calm:false };
    default: return { icon:'?', text:'', label:'', calm:true };
  }
}
