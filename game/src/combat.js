// Combat engine: turns, energy, Block, Poison/Weak/Vulnerable/Strength,
// enemy intents, powers and relic hooks. Rendering lives in render.js;
// this file only mutates state and reports events for floaters/sound.
import { CARD_BY_ID, cardFx, needsTarget } from './cards.js';
import { ENEMIES } from './enemies.js';
import { shuffle } from './map.js';

export function startCombat(run, enemyIds, rng) {
  const c = {
    rng, turn: 0, energy: 0, maxEnergy: 3,
    hand: [], drawPile: shuffle(rng, run.deck.map(card => ({ ...card }))),
    discard: [], exhaust: [], powers: [], selected: -1, over: false, busy: false,
    player: { block: 0, str: 0, dex: 0, weak: 0, vuln: 0, poison: 0, thorns: 0, regen: 0, drawNext: 0 },
    enemies: enemyIds.map((id, i) => {
      const def = ENEMIES[id];
      const hp = Math.round(def.hp * (0.92 + rng() * 0.16));
      return { id, def, hp, maxHp: hp, block: 0, str: 0, weak: 0, vuln: 0, poison: 0,
               moveIdx: Math.floor(rng() * def.moves.length), slot: i };
    }),
  };
  if (run.relics.includes('shears')) c.player.str += 1;
  if (run.relics.includes('pane')) c.player.block += 8;
  if (run.relics.includes('thorncrown')) c.player.thorns += 3;
  if (run.relics.includes('lantern')) c.enemies.forEach(e => { e.weak += 1; });
  return c;
}
export function currentMove(enemy) { return enemy.def.moves[enemy.moveIdx % enemy.def.moves.length]; }
export function aliveEnemies(c) { return c.enemies.filter(e => e.hp > 0); }

export function beginPlayerTurn(run, c, events) {
  c.turn += 1;
  const p = c.player;
  if (c.turn > 1) p.block = 0;
  if (p.regen > 0) healPlayer(run, p.regen, events);
  if (p.poison > 0) { damagePlayer(run, c, p.poison, events, 'poison'); p.poison -= 1; }
  for (const power of c.powers) {
    const fx = cardFx(power);
    if (fx.powerBlock) gainBlock(c, fx.powerBlock, events);
    if (fx.powerPoison) for (const e of aliveEnemies(c)) applyPoison(run, e, fx.powerPoison, events);
  }
  c.maxEnergy = 3 + c.powers.reduce((s, pw) => s + (cardFx(pw).powerEnergy || 0), 0);
  c.energy = c.maxEnergy + (c.turn === 1 && run.relics.includes('bell') ? 1 : 0);
  let draw = 5 + p.drawNext; p.drawNext = 0;
  if (c.turn === 1 && run.relics.includes('seedpouch')) draw += 2;
  drawCards(c, draw);
}
export function drawCards(c, n) {
  for (let i = 0; i < n; i++) {
    if (c.hand.length >= 10) return;
    if (c.drawPile.length === 0) {
      if (c.discard.length === 0) return;
      c.drawPile = shuffle(c.rng, c.discard);
      c.discard = [];
    }
    c.hand.push(c.drawPile.pop());
  }
}
export function gainBlock(c, amount, events) {
  const total = amount + c.player.dex;
  c.player.block += total;
  events.push({ kind: 'block', who: 'player', amount: total });
}
export function healPlayer(run, amount, events) {
  const healed = Math.min(amount, run.maxHp - run.hp);
  run.hp += healed;
  if (healed > 0) events.push({ kind: 'heal', who: 'player', amount: healed });
}
export function applyPoison(run, enemy, amount, events) {
  const total = amount + (run.relics.includes('venom') ? 1 : 0);
  enemy.poison += total;
  events.push({ kind: 'poison', who: enemy.slot, amount: total });
}
// Returns true if the enemy died from this hit.
export function damageEnemy(run, c, enemy, base, events) {
  let dmg = base + c.player.str;
  if (c.player.weak > 0) dmg = Math.floor(dmg * 0.75);
  if (enemy.vuln > 0) dmg = Math.floor(dmg * 1.5);
  dmg = Math.max(0, dmg);
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  const dealt = dmg - blocked;
  enemy.hp -= dealt;
  events.push({ kind: 'damage', who: enemy.slot, amount: dealt, blocked });
  if (enemy.hp <= 0 && !enemy.counted) {
    enemy.counted = true;
    run.kills += 1;
    for (const power of c.powers) {
      const fx = cardFx(power);
      if (fx.powerFeast) { healPlayer(run, fx.heal, events); drawCards(c, fx.draw); }
    }
    return true;
  }
  return false;
}
export function damagePlayer(run, c, base, events, source = 'attack') {
  let dmg = base;
  if (source === 'attack' && c.player.vuln > 0) dmg = Math.floor(dmg * 1.5);
  const blocked = Math.min(c.player.block, dmg);
  c.player.block -= blocked;
  const dealt = dmg - blocked;
  run.hp -= dealt;
  events.push({ kind: source === 'poison' ? 'poison' : 'hurt', who: 'player', amount: dealt, blocked });
  return dealt;
}
// Play hand[index] at targetSlot (null for untargeted). Returns event list,
// or null when the card cannot be played.
export function playCard(run, c, index, targetSlot) {
  const card = c.hand[index];
  if (!card || c.over || c.busy) return null;
  const def = CARD_BY_ID[card.id];
  const fx = cardFx(card);
  if (def.cost > c.energy) return null;
  if (needsTarget(card) && targetSlot == null) return null;
  c.energy -= def.cost;
  c.hand.splice(index, 1);
  c.selected = -1;
  const events = [{ kind: 'play', card: def.name }];
  const target = targetSlot != null ? c.enemies[targetSlot] : null;
  const targets = fx.aoe ? aliveEnemies(c) : (target ? [target] : []);
  let killed = false;
  if (fx.blockDmg && target) killed = damageEnemy(run, c, target, c.player.block, events) || killed;
  if (fx.poisonDmg && target) killed = damageEnemy(run, c, target, target.poison * fx.poisonDmg, events) || killed;
  if (fx.dmg) {
    for (const e of targets) {
      for (let h = 0; h < (fx.hits || 1) && e.hp > 0; h++) {
        killed = damageEnemy(run, c, e, fx.dmg, events) || killed;
      }
    }
  }
  if (fx.goldOnKill && killed) { run.gold += fx.goldOnKill; events.push({ kind: 'gold', amount: fx.goldOnKill }); }
  if (fx.poison && target && target.hp > 0) applyPoison(run, target, fx.poison, events);
  if (fx.poisonAll) for (const e of aliveEnemies(c)) applyPoison(run, e, fx.poisonAll, events);
  if (fx.weak && target) target.weak += fx.weak;
  if (fx.vuln && target) target.vuln += fx.vuln;
  if (fx.block) gainBlock(c, fx.block, events);
  if (fx.thorns) c.player.thorns += fx.thorns;
  if (fx.str) c.player.str += fx.str;
  if (fx.dex) c.player.dex += fx.dex;
  if (fx.energy) c.energy += fx.energy;
  if (fx.heal && !fx.powerFeast) healPlayer(run, fx.heal, events);
  if (fx.maxHp) { run.maxHp += fx.maxHp; healPlayer(run, fx.maxHp, events); }
  if (fx.regen) c.player.regen += fx.regen;
  if (fx.drawNext) c.player.drawNext += fx.drawNext;
  if (fx.draw && !fx.powerFeast) drawCards(c, fx.draw);
  if (def.type === 'power') c.powers.push(card);
  else if (fx.exhaustSelf) c.exhaust.push(card);
  else c.discard.push(card);
  return events;
}
// One enemy takes its turn: poison ticks first, then its telegraphed move.
export function enemyTurn(run, c, enemy, events) {
  if (enemy.hp <= 0) return;
  if (enemy.poison > 0) {
    enemy.hp -= enemy.poison;
    events.push({ kind: 'poison', who: enemy.slot, amount: enemy.poison });
    enemy.poison -= 1;
    if (enemy.hp <= 0) {
      if (!enemy.counted) { enemy.counted = true; run.kills += 1; }
      return;
    }
  }
  const move = currentMove(enemy);
  enemy.moveIdx += 1;
  enemy.block = 0;
  if (move.kind === 'attack') {
    for (let h = 0; h < (move.hits || 1); h++) {
      let dmg = move.dmg + enemy.str;
      if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
      damagePlayer(run, c, dmg, events);
      if (c.player.thorns > 0 && enemy.hp > 0) {
        enemy.hp -= c.player.thorns;
        events.push({ kind: 'damage', who: enemy.slot, amount: c.player.thorns });
        if (enemy.hp <= 0 && !enemy.counted) { enemy.counted = true; run.kills += 1; }
      }
      if (run.hp <= 0) return;
    }
  } else if (move.kind === 'block') {
    enemy.block += move.block;
    events.push({ kind: 'block', who: enemy.slot, amount: move.block });
  } else if (move.kind === 'buff') {
    enemy.str += move.str;
    events.push({ kind: 'buff', who: enemy.slot, amount: move.str });
  } else if (move.kind === 'debuff') {
    if (move.weak) c.player.weak += move.weak;
    if (move.vuln) c.player.vuln += move.vuln;
    events.push({ kind: 'debuff', who: 'player' });
  } else if (move.kind === 'poison') {
    c.player.poison += move.poison;
    events.push({ kind: 'poison', who: 'player', amount: move.poison });
  }
  if (enemy.weak > 0) enemy.weak -= 1;
  if (enemy.vuln > 0) enemy.vuln -= 1;
}
export function endPlayerTurn(run, c) {
  c.discard.push(...c.hand);
  c.hand = [];
  c.selected = -1;
  if (c.player.weak > 0) c.player.weak -= 1;
  if (c.player.vuln > 0) c.player.vuln -= 1;
}
