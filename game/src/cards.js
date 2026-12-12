// Card and relic definitions for Verdigris Greenhouse.
// fx keys: dmg, hits, aoe, block, poison, poisonAll, weak, vuln, str, dex,
// draw, energy, heal, gold, exhaustSelf, blockDmg (damage = current Block),
// poisonDmg (damage = target Poison), thorns, regen, maxHp.
export const CARDS = [
  // --- starter deck ---
  { id:'prune', name:'Pruning Shears', cost:1, type:'attack', rarity:'starter', icon:'shears',
    text:'Deal {dmg} damage.', fx:{ dmg:6 } },
  { id:'pane', name:'Cracked Pane', cost:1, type:'skill', rarity:'starter', icon:'pane',
    text:'Gain {block} Block.', fx:{ block:5 } },
  { id:'mist', name:'Morning Mist', cost:1, type:'skill', rarity:'starter', icon:'drop',
    text:'Gain {block} Block. Draw {draw}.', fx:{ block:3, draw:1 } },
  // --- attacks ---
  { id:'thornlash', name:'Thorn Lash', cost:1, type:'attack', rarity:'common', icon:'thorn',
    text:'Deal {dmg} damage. Apply {poison} Poison.', fx:{ dmg:4, poison:3 } },
  { id:'seedburst', name:'Seedburst', cost:1, type:'attack', rarity:'common', icon:'seed',
    text:'Deal {dmg} damage {hits} times.', fx:{ dmg:3, hits:2 } },
  { id:'copperhook', name:'Copper Hook', cost:2, type:'attack', rarity:'common', icon:'hook',
    text:'Deal {dmg} damage. Apply {vuln} Vulnerable.', fx:{ dmg:9, vuln:2 } },
  { id:'glasshail', name:'Glass Hail', cost:2, type:'attack', rarity:'uncommon', icon:'hail',
    text:'Deal {dmg} damage to ALL enemies.', fx:{ dmg:7, aoe:true } },
  { id:'venomfang', name:'Venom Fang', cost:0, type:'attack', rarity:'uncommon', icon:'fang',
    text:'Deal {dmg} damage. Apply {poison} Poison. Exhaust.', fx:{ dmg:3, poison:4, exhaustSelf:true } },
  { id:'sunderroot', name:'Sunderroot', cost:2, type:'attack', rarity:'uncommon', icon:'root',
    text:'Deal {dmg} damage. Gain {str} Strength.', fx:{ dmg:10, str:1 } },
  { id:'paneedge', name:'Pane Edge', cost:1, type:'attack', rarity:'uncommon', icon:'pane',
    text:'Deal damage equal to your Block.', fx:{ blockDmg:true } },
  { id:'bloomstrike', name:'Bloomstrike', cost:2, type:'attack', rarity:'rare', icon:'bloom',
    text:'Deal damage equal to twice the target\u2019s Poison.', fx:{ poisonDmg:2 } },
  { id:'hailstorm', name:'Verdigris Hail', cost:3, type:'attack', rarity:'rare', icon:'hail',
    text:'Deal {dmg} damage {hits} times to ALL enemies.', fx:{ dmg:4, hits:2, aoe:true } },
  { id:'reap', name:'Harvest Reap', cost:2, type:'attack', rarity:'rare', icon:'shears',
    text:'Deal {dmg} damage. If it kills, gain {gold} gold.', fx:{ dmg:14, goldOnKill:20 } },
  // --- skills ---
  { id:'trellis', name:'Iron Trellis', cost:2, type:'skill', rarity:'common', icon:'trellis',
    text:'Gain {block} Block.', fx:{ block:11 } },
  { id:'spores', name:'Spore Cloud', cost:1, type:'skill', rarity:'common', icon:'spore',
    text:'Apply {poisonAll} Poison to ALL enemies.', fx:{ poisonAll:3 } },
  { id:'shade', name:'Shade Cloth', cost:1, type:'skill', rarity:'common', icon:'shade',
    text:'Apply {weak} Weak and {vuln} Vulnerable.', fx:{ weak:2, vuln:1 } },
  { id:'photosyn', name:'Photosynthesis', cost:1, type:'skill', rarity:'common', icon:'sun',
    text:'Gain {energy} Energy. Draw {draw}. Exhaust.', fx:{ energy:1, draw:1, exhaustSelf:true } },
  { id:'dew', name:'Dew Collector', cost:0, type:'skill', rarity:'uncommon', icon:'drop',
    text:'Draw {draw}. Exhaust.', fx:{ draw:2, exhaustSelf:true } },
  { id:'compost', name:'Compost Heap', cost:1, type:'skill', rarity:'uncommon', icon:'heap',
    text:'Gain {block} Block. Heal {heal}. Exhaust.', fx:{ block:6, heal:3, exhaustSelf:true } },
  { id:'graft', name:'Grafting', cost:1, type:'skill', rarity:'uncommon', icon:'graft',
    text:'Gain {str} Strength and {dex} Dexterity. Exhaust.', fx:{ str:1, dex:1, exhaustSelf:true } },
  { id:'briarwall', name:'Briar Wall', cost:2, type:'skill', rarity:'uncommon', icon:'thorn',
    text:'Gain {block} Block and {thorns} Thorns.', fx:{ block:8, thorns:3 } },
  { id:'rainbarrel', name:'Rain Barrel', cost:1, type:'skill', rarity:'uncommon', icon:'barrel',
    text:'Gain {block} Block. Next turn draw {draw} extra.', fx:{ block:7, drawNext:2 } },
  { id:'nightshade', name:'Nightshade Draught', cost:1, type:'skill', rarity:'rare', icon:'fang',
    text:'Apply {poison} Poison. Draw {draw}.', fx:{ poison:6, draw:1 } },
  { id:'hothouse', name:'Hothouse Surge', cost:0, type:'skill', rarity:'rare', icon:'sun',
    text:'Gain {energy} Energy. Exhaust.', fx:{ energy:2, exhaustSelf:true } },
  // --- powers ---
  { id:'overgrowth', name:'Overgrowth', cost:2, type:'power', rarity:'uncommon', icon:'vine',
    text:'At the start of your turn, gain {block} Block.', fx:{ powerBlock:4 } },
  { id:'toxicsoil', name:'Toxic Soil', cost:2, type:'power', rarity:'uncommon', icon:'spore',
    text:'At the start of your turn, apply {poisonAll} Poison to ALL enemies.', fx:{ powerPoison:2 } },
  { id:'sunlamp', name:'Brass Sunlamp', cost:3, type:'power', rarity:'rare', icon:'sun',
    text:'Gain {energy} extra Energy every turn.', fx:{ powerEnergy:1 } },
  { id:'heartwood', name:'Heartwood', cost:2, type:'power', rarity:'rare', icon:'root',
    text:'Gain {regen} Regen and {maxHp} Max HP.', fx:{ regen:3, maxHp:6 } },
  { id:'carnivore', name:'Carnivore Bloom', cost:2, type:'power', rarity:'rare', icon:'bloom',
    text:'Whenever an enemy dies, heal {heal} and draw {draw}.', fx:{ powerFeast:true, heal:4, draw:1 } },
];
export const CARD_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
export const DRAFT_POOL = CARDS.filter(c => c.rarity !== 'starter');

// Upgraded numbers: +3 damage, +3 Block, +2 Poison, +1 to most else.
export function upgradedFx(card) {
  const fx = { ...card.fx };
  for (const k of Object.keys(fx)) {
    if (typeof fx[k] !== 'number') continue;
    if (k === 'dmg' || k === 'block' || k === 'powerBlock') fx[k] += 3;
    else if (k === 'poison' || k === 'poisonAll' || k === 'powerPoison') fx[k] += 2;
    else if (k === 'heal' || k === 'regen' || k === 'maxHp') fx[k] += 2;
    else if (k === 'hits' || k === 'energy' || k === 'powerEnergy' || k === 'poisonDmg') { /* unchanged */ }
    else fx[k] += 1;
  }
  return fx;
}
export function cardFx(instance) {
  const def = CARD_BY_ID[instance.id];
  return instance.up ? upgradedFx(def) : def.fx;
}
export function cardText(instance) {
  const def = CARD_BY_ID[instance.id];
  const fx = cardFx(instance);
  return def.text.replace(/\{(\w+)\}/g, (_, k) => fx[k] ?? '');
}
export function needsTarget(instance) {
  const fx = cardFx(instance);
  return !!(fx.dmg || fx.poison || fx.weak || fx.vuln || fx.blockDmg || fx.poisonDmg) && !fx.aoe && !fx.poisonAll;
}
export function makeCard(id, up = false) { return { id, up, uid: Math.random().toString(36).slice(2, 9) }; }
export function starterDeck() {
  return ['prune','prune','prune','prune','pane','pane','pane','pane','mist','mist'].map(id => makeCard(id));
}

export const RELICS = [
  { id:'shears', icon:'✂', name:'Gilded Shears', text:'Start each combat with 1 Strength.' },
  { id:'kettle', icon:'♨', name:'Copper Kettle', text:'Heal 6 HP after every combat.' },
  { id:'pane', icon:'▦', name:'Lucky Pane', text:'Start each combat with 8 Block.' },
  { id:'seedpouch', icon:'❧', name:'Seed Pouch', text:'Draw 2 extra cards on turn 1.' },
  { id:'bell', icon:'♪', name:'Glass Bell', text:'Gain 1 Energy on turn 1.' },
  { id:'heart', icon:'♥', name:'Heartwood Charm', text:'+12 Max HP, heal 12.' },
  { id:'venom', icon:'☠', name:'Venom Vial', text:'Your Poison applies +1 extra.' },
  { id:'purse', icon:'◉', name:'Coin Purse', text:'Gain 30% more gold.' },
  { id:'thorncrown', icon:'♛', name:'Thorn Crown', text:'Start each combat with 3 Thorns.' },
  { id:'lantern', icon:'☀', name:'Moth Lantern', text:'Enemies start combat with 1 Weak.' },
];
export const RELIC_BY_ID = Object.fromEntries(RELICS.map(r => [r.id, r]));
