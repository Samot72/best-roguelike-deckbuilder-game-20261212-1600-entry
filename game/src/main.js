// Verdigris Greenhouse — game state machine and screen flow.
// Screens: title -> map -> combat/reward/rest/shop/event -> boss -> end.
import { CARDS, CARD_BY_ID, DRAFT_POOL, RELICS, RELIC_BY_ID, makeCard, starterDeck, needsTarget } from './cards.js';
import { pickEncounter } from './enemies.js';
import { mulberry32, shuffle, generateRunMap, tierForFloor } from './map.js';
import { startCombat, beginPlayerTurn, playCard, enemyTurn, endPlayerTurn, aliveEnemies } from './combat.js';
import * as view from './render.js';
import { sfx, toggleMute, isMuted } from './audio.js';
import { installKeyboard, fitStageToWindow } from './input.js';

const screenEl = document.getElementById('screen');
const topbarEl = document.getElementById('topbar');
const floatersEl = document.getElementById('floaters');
const toastEl = document.getElementById('toast');
fitStageToWindow(document.getElementById('stage'));

let run = null;       // persistent run state (hp, deck, gold, relics, map)
let combat = null;    // active combat state, or null
let screen = 'title'; // current screen name
let overlayReturn = null;
let pending = {};     // reward offer / shop stock / event payload
let toastTimer = 0;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function newRun(seed) {
  const rng = mulberry32(seed);
  run = {
    seed, rng, hp: 72, maxHp: 72, gold: 60, kills: 0,
    deck: starterDeck(), relics: [], floor: -1, col: 1,
    map: generateRunMap(rng), path: [], available: [],
  };
  run.available = run.map[0].map(n => ({ floor: n.floor, col: n.col }));
  combat = null;
  showMap();
}
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}
function render(html) {
  screenEl.innerHTML = html;
  topbarEl.innerHTML = run ? view.topbarHTML(run, isMuted())
    : `<div class="brand">VERDIGRIS<small>GREENHOUSE</small></div><div class="spacer"></div>
       <button class="icon-btn" data-action="toggle-mute">${isMuted() ? '♪ off' : '♪ on'}</button>`;
}
function showTitle() { screen = 'title'; render(view.titleHTML()); }
function showMap() { screen = 'map'; combat = null; render(view.mapHTML(run)); }
function showCombat(banner) { screen = 'combat'; render(view.combatHTML(run, combat, banner)); }

// ---- floaters & hit feedback ----
function spawnFloater(who, text, cls = '') {
  const anchor = who === 'player' ? document.getElementById('keeper')
    : document.getElementById(`enemy-${who}`);
  if (!anchor) return;
  const stage = document.getElementById('stage').getBoundingClientRect();
  const rect = anchor.getBoundingClientRect();
  const scale = stage.width / 1280;
  const el = document.createElement('div');
  el.className = `floater ${cls}`;
  el.textContent = text;
  el.style.left = `${(rect.left + rect.width / 2 - stage.left) / scale + (Math.random() * 60 - 30)}px`;
  el.style.top = `${(rect.top + rect.height * 0.32 - stage.top) / scale}px`;
  floatersEl.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}
function presentEvents(events) {
  for (const ev of events) {
    if (ev.kind === 'damage' && ev.amount > 0) { spawnFloater(ev.who, `-${ev.amount}`); sfx.hit(); shakeEnemy(ev.who); }
    else if (ev.kind === 'hurt' && ev.amount > 0) { spawnFloater('player', `-${ev.amount}`); sfx.hurt(); }
    else if (ev.kind === 'block') { spawnFloater(ev.who, `🛡 ${ev.amount}`, 'block'); sfx.block(); }
    else if (ev.kind === 'heal') { spawnFloater('player', `+${ev.amount} ♥`, 'heal'); sfx.heal(); }
    else if (ev.kind === 'poison' && ev.amount > 0) { spawnFloater(ev.who, `☠ ${ev.amount}`, 'poison'); sfx.poison(); }
    else if (ev.kind === 'gold') { toast(`Harvest! +${ev.amount} gold`); sfx.coin(); }
    else if (ev.kind === 'debuff') toast('The pest hexes you!');
    else if (ev.kind === 'buff') toast('An enemy grows stronger…');
  }
}
function shakeEnemy(slot) {
  const el = document.getElementById(`enemy-${slot}`);
  if (el) { el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 420); }
}

// ---- map / rooms ----
function enterNode(floor, col) {
  const node = run.map[floor].find(n => n.col === col);
  if (!node) return;
  run.floor = floor; run.col = col;
  run.path.push({ floor, col });
  run.available = [];
  sfx.click();
  if (node.type === 'combat' || node.type === 'elite' || node.type === 'boss') {
    const tier = tierForFloor(floor, node.type);
    beginCombat(pickEncounter(run.rng, tier), node.type);
  } else if (node.type === 'rest') { screen = 'rest'; render(view.restHTML(run)); }
  else if (node.type === 'shop') openShop();
  else if (node.type === 'event') openEvent();
}
function finishRoom() {
  const node = run.map[run.floor].find(n => n.col === run.col);
  run.available = node.next.map(i => {
    const n = run.map[run.floor + 1][i];
    return { floor: n.floor, col: n.col };
  });
  showMap();
}
function beginCombat(enemyIds, roomType) {
  combat = startCombat(run, enemyIds, run.rng);
  combat.roomType = roomType;
  const events = [];
  beginPlayerTurn(run, combat, events);
  showCombat(roomType === 'boss' ? '❀ THE CARRION ORCHID ❀'
    : roomType === 'elite' ? '♛ Elite pest!' : 'Your turn — play cards, then End Turn');
  presentEvents(events);
}
function draftOffer() {
  const pool = [];
  for (const card of DRAFT_POOL) {
    const weight = card.rarity === 'rare' ? 1 : card.rarity === 'uncommon' ? 3 : 5;
    for (let i = 0; i < weight; i++) pool.push(card.id);
  }
  const picked = new Set();
  while (picked.size < 3) picked.add(pool[Math.floor(run.rng() * pool.length)]);
  return [...picked].map(id => makeCard(id));
}
function gainRelic() {
  const unowned = RELICS.filter(r => !run.relics.includes(r.id));
  if (!unowned.length) return null;
  const relic = unowned[Math.floor(run.rng() * unowned.length)];
  run.relics.push(relic.id);
  if (relic.id === 'heart') { run.maxHp += 12; run.hp = Math.min(run.maxHp, run.hp + 12); }
  return relic;
}
function combatWon() {
  const roomType = combat.roomType;
  combat = null;
  if (roomType === 'boss') { screen = 'end'; sfx.win(); render(view.endHTML(run, true)); return; }
  let gold = roomType === 'elite' ? 45 + Math.floor(run.rng() * 25) : 14 + Math.floor(run.rng() * 14);
  if (run.relics.includes('purse')) gold = Math.round(gold * 1.3);
  run.gold += gold;
  let relic = null;
  if (roomType === 'elite') relic = gainRelic();
  if (run.relics.includes('kettle')) run.hp = Math.min(run.maxHp, run.hp + 6);
  pending = { offer: draftOffer(), gold, relic };
  screen = 'reward';
  sfx.win();
  render(view.rewardHTML(run, pending.offer, gold, relic));
}
function combatLost() {
  combat = null;
  screen = 'end';
  sfx.lose();
  render(view.endHTML(run, false));
}
async function resolveCard(index, targetSlot) {
  const events = playCard(run, combat, index, targetSlot);
  if (!events) { toast('Not enough Energy!'); return; }
  sfx.playCard();
  showCombat();
  presentEvents(events);
  await sleep(240);
  if (run.hp <= 0) return combatLost();
  if (aliveEnemies(combat).length === 0) return combatWon();
  showCombat();
}
async function endTurn() {
  if (screen !== 'combat' || !combat || combat.busy) return;
  combat.busy = true;
  endPlayerTurn(run, combat);
  showCombat('Enemy turn…');
  await sleep(420);
  for (const enemy of combat.enemies) {
    if (enemy.hp <= 0 || run.hp <= 0) continue;
    const el = document.getElementById(`enemy-${enemy.slot}`);
    if (el) el.classList.add('lunge');
    const events = [];
    enemyTurn(run, combat, enemy, events);
    await sleep(300);
    showCombat('Enemy turn…');
    presentEvents(events);
    if (events.some(e => e.kind === 'hurt' && e.amount > 0)) {
      const keeper = document.getElementById('keeper');
      if (keeper) keeper.classList.add('keeper-hit');
    }
    await sleep(430);
    if (aliveEnemies(combat).length === 0) return combatWon();
  }
  if (run.hp <= 0) return combatLost();
  combat.busy = false;
  const events = [];
  beginPlayerTurn(run, combat, events);
  showCombat(`Turn ${combat.turn} — your move`);
  presentEvents(events);
  if (run.hp <= 0) combatLost();
}

// ---- shop / rest / events ----
function openShop() {
  const cards = draftOffer().map(card => ({
    card, sold: false,
    price: card.id && CARDS.find(c => c.id === card.id).rarity === 'rare' ? 150
      : CARDS.find(c => c.id === card.id).rarity === 'uncommon' ? 95 : 60,
  }));
  const unowned = RELICS.filter(r => !run.relics.includes(r.id));
  const relic = unowned.length
    ? { def: unowned[Math.floor(run.rng() * unowned.length)], price: 160, sold: false } : null;
  pending = { stock: { cards, relic, removePrice: 75, removed: false } };
  screen = 'shop';
  render(view.shopHTML(run, pending.stock));
}
const EVENTS = [
  { title: 'The Singing Fountain', body: 'A cracked fountain hums in a shaft of sun. The water smells of copper and mint.',
    choices: [
      { label: 'Drink deep', hint: 'Heal 14 HP.', apply: r => { r.hp = Math.min(r.maxHp, r.hp + 14); return 'Sweet and cold. +14 HP.'; } },
      { label: 'Fill your pockets', hint: 'Gain 55 gold, lose 6 HP to thorns.', apply: r => { r.gold += 55; r.hp -= 6; return '+55 gold, −6 HP.'; } },
    ] },
  { title: 'A Moth With a Map', body: 'An enormous moth unfolds wings printed like a treasure chart, then waits, politely.',
    choices: [
      { label: 'Follow it', hint: 'Gain a relic, lose 8 HP.', apply: r => { r.hp -= 8; const relic = gainRelic(); return relic ? `It leads you to ${relic.name}. −8 HP.` : 'Nothing but dust. −8 HP.'; } },
      { label: 'Shoo it away', hint: 'Gain 30 gold from shed scales.', apply: r => { r.gold += 30; return 'Golden scales. +30 gold.'; } },
    ] },
  { title: 'The Pruning Shrine', body: 'Shears of green bronze rest on a moss altar. A sign: “Cut away what weakens you.”',
    choices: [
      { label: 'Offer a card', hint: 'Remove a random card, heal 8 HP.', apply: r => { const i = Math.floor(r.rng() * r.deck.length); const [gone] = r.deck.splice(i, 1); r.hp = Math.min(r.maxHp, r.hp + 8); return `The shrine takes a card. +8 HP.`; } },
      { label: 'Sharpen your deck', hint: 'Upgrade a random card.', apply: r => { const open = r.deck.filter(c => !c.up); if (open.length) open[Math.floor(r.rng() * open.length)].up = true; return 'An edge gleams. A card is upgraded.'; } },
    ] },
  { title: 'Carnivore Nursery', body: 'Baby pitcher plants snap at your sleeves, adorable and absolutely trying it on.',
    choices: [
      { label: 'Feed them gold', hint: 'Pay 40 gold, gain a rare card.', apply: r => { if (r.gold < 40) return 'They spit your empty pockets back.'; r.gold -= 40; const rares = DRAFT_POOL.filter(c => c.rarity === 'rare'); r.deck.push(makeCard(rares[Math.floor(r.rng() * rares.length)].id)); return 'A rare card sprouts in your deck!'; } },
      { label: 'Back away slowly', hint: 'Nothing happens. Probably.', apply: () => 'You retreat, unbitten.' },
    ] },
];
function openEvent() {
  pending = { event: EVENTS[Math.floor(run.rng() * EVENTS.length)] };
  screen = 'event';
  render(view.eventHTML(pending.event));
}

// ---- input wiring ----
function tryPlayCard(index) {
  if (screen !== 'combat' || !combat || combat.busy) return;
  const card = combat.hand[index];
  if (!card) return;
  if (needsTarget(card)) {
    if (combat.selected === index) { combat.selected = -1; showCombat(); return; }
    combat.selected = index;
    sfx.click();
    showCombat();
  } else {
    resolveCard(index, null);
  }
}
const ACTIONS = {
  'new-run': () => { sfx.click(); newRun((Math.random() * 2 ** 31) | 0); },
  'toggle-mute': () => { toggleMute(); render(screenEl.innerHTML); },
  'enter-node': el => enterNode(Number(el.dataset.floor), Number(el.dataset.col)),
  'play-card': el => tryPlayCard(Number(el.dataset.index)),
  'target-enemy': el => {
    if (combat && combat.selected >= 0) resolveCard(combat.selected, Number(el.dataset.index));
  },
  'end-turn': () => endTurn(),
  'draft-card': el => {
    const card = pending.offer[Number(el.dataset.index)];
    run.deck.push(card);
    toast(`Drafted ${CARD_BY_ID[card.id].name} into your deck (${run.deck.length} cards)`);
    sfx.coin();
    finishRoom();
  },
  'skip-draft': () => finishRoom(),
  'rest-heal': () => {
    run.hp = Math.min(run.maxHp, run.hp + Math.floor(run.maxHp * 0.3));
    sfx.heal(); finishRoom();
  },
  'rest-upgrade': () => { screen = 'upgrade'; render(view.deckHTML(run, '✂ Choose a card to upgrade', 'upgrade-card')); },
  'upgrade-card': el => {
    const card = run.deck[Number(el.dataset.index)];
    if (card.up) { toast('Already upgraded — pick another'); return; }
    card.up = true; sfx.win(); finishRoom();
  },
  'buy-card': el => {
    const item = pending.stock.cards[Number(el.dataset.index)];
    if (item.sold || run.gold < item.price) { toast('Not enough gold!'); return; }
    run.gold -= item.price; item.sold = true;
    run.deck.push(item.card); sfx.coin();
    render(view.shopHTML(run, pending.stock));
  },
  'buy-relic': () => {
    const item = pending.stock.relic;
    if (!item || item.sold || run.gold < item.price) return;
    run.gold -= item.price; item.sold = true;
    run.relics.push(item.def.id);
    if (item.def.id === 'heart') { run.maxHp += 12; run.hp = Math.min(run.maxHp, run.hp + 12); }
    sfx.win(); render(view.shopHTML(run, pending.stock));
  },
  'buy-remove': () => {
    if (run.gold < pending.stock.removePrice || pending.stock.removed) return;
    screen = 'remove';
    render(view.deckHTML(run, '✂ Choose a card to remove (75 gold)', 'remove-card'));
  },
  'remove-card': el => {
    run.deck.splice(Number(el.dataset.index), 1);
    run.gold -= pending.stock.removePrice;
    pending.stock.removed = true;
    sfx.coin();
    screen = 'shop';
    render(view.shopHTML(run, pending.stock));
  },
  'leave-shop': () => finishRoom(),
  'event-choice': el => {
    const message = pending.event.choices[Number(el.dataset.index)].apply(run);
    toast(message);
    if (run.hp <= 0) { screen = 'end'; render(view.endHTML(run, false)); return; }
    finishRoom();
    toast(message);
  },
  'view-deck': () => {
    if (!run || screen === 'upgrade' || screen === 'remove') return;
    overlayReturn = screen;
    screen = 'deck';
    render(view.deckHTML(run, '🂠 Your Deck'));
  },
  'view-pile': el => {
    if (!combat) return;
    const pile = el.dataset.index === 'draw' ? combat.drawPile : combat.discard;
    toast(`${el.dataset.index === 'draw' ? 'Draw' : 'Discard'} pile: ${pile.length} cards`);
  },
  'close-deck': () => {
    if (overlayReturn === 'combat' && combat) showCombat();
    else if (overlayReturn === 'map') showMap();
    else if (overlayReturn === 'shop') { screen = 'shop'; render(view.shopHTML(run, pending.stock)); }
    else if (overlayReturn === 'reward') { screen = 'reward'; render(view.rewardHTML(run, pending.offer, pending.gold, pending.relic)); }
    else if (overlayReturn === 'rest') { screen = 'rest'; render(view.restHTML(run)); }
    else if (overlayReturn === 'event') { screen = 'event'; render(view.eventHTML(pending.event)); }
    else showMap();
  },
};
document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (el && ACTIONS[el.dataset.action]) ACTIONS[el.dataset.action](el);
});
installKeyboard({
  playCardAt: tryPlayCard,
  endTurn: () => endTurn(),
  cancel: () => { if (combat && combat.selected >= 0) { combat.selected = -1; showCombat(); } },
  toggleMute: () => ACTIONS['toggle-mute'](),
  viewDeck: () => ACTIONS['view-deck'](),
});

// ---- deterministic screenshot poses (?shot=1..4) ----
function poseRun() {
  newRun(20261212);
  run.hp = 54; run.maxHp = 72; run.gold = 137; run.kills = 9;
  run.relics = ['shears', 'kettle', 'venom'];
  run.deck.push(makeCard('thornlash'), makeCard('spores'), makeCard('trellis'),
    makeCard('glasshail'), makeCard('bloomstrike', true), makeCard('briarwall'));
}
function poseCombat(enemyIds, handIds, tweak) {
  combat = startCombat(run, enemyIds, mulberry32(777));
  combat.roomType = 'combat';
  const events = [];
  beginPlayerTurn(run, combat, events);
  combat.hand = handIds.map(id => makeCard(id.replace('+', ''), id.endsWith('+')));
  combat.energy = 3; combat.maxEnergy = 3;
  combat.player.block = 8;
  combat.drawPile = combat.drawPile.slice(0, 7);
  combat.discard = [makeCard('prune'), makeCard('pane'), makeCard('mist')];
  tweak(combat);
  showCombat();
}
function applyShotPose(shot) {
  poseRun();
  if (shot === '1') {
    run.floor = 5; run.col = 1;
    poseCombat(['beetle', 'wasp', 'mite'],
      ['thornlash', 'trellis', 'glasshail', 'photosyn', 'bloomstrike+'], c => {
        c.enemies[0].hp = 31; c.enemies[0].poison = 6; c.enemies[0].vuln = 2; c.enemies[0].moveIdx = 0;
        c.enemies[1].hp = 24; c.enemies[1].poison = 3; c.enemies[1].moveIdx = 0;
        c.enemies[2].hp = 15; c.enemies[2].moveIdx = 1;
        c.player.str = 1;
      });
    spawnFloater(0, '-12'); spawnFloater(1, '☠ 3', 'poison'); spawnFloater('player', '🛡 8', 'block');
  } else if (shot === '2') {
    // walk a path up to floor 5 so the map shows travelled + available rooms
    let col = run.map[0][1].col;
    run.path = [{ floor: 0, col }];
    for (let floor = 0; floor < 5; floor++) {
      const node = run.map[floor].find(n => n.col === col);
      const next = run.map[floor + 1][node.next[0]];
      col = next.col;
      run.path.push({ floor: floor + 1, col });
    }
    run.floor = 5; run.col = col;
    const here = run.map[5].find(n => n.col === col);
    run.available = here.next.map(i => ({ floor: 6, col: run.map[6][i].col }));
    showMap();
  } else if (shot === '3') {
    run.floor = 4; run.col = 0;
    pending = { offer: [makeCard('nightshade'), makeCard('paneedge'), makeCard('carnivore')],
                gold: 26, relic: RELIC_BY_ID.venom };
    screen = 'reward';
    render(view.rewardHTML(run, pending.offer, pending.gold, pending.relic));
  } else if (shot === '4') {
    run.floor = 10; run.col = 1; run.hp = 41; run.relics.push('pane');
    poseCombat(['orchid'],
      ['spores', 'briarwall', 'sunderroot', 'dew', 'hailstorm'], c => {
        c.roomType = 'boss';
        c.enemies[0].hp = 96; c.enemies[0].poison = 9; c.enemies[0].weak = 1; c.enemies[0].moveIdx = 3;
        c.player.thorns = 3;
      });
    spawnFloater(0, '☠ 9', 'poison'); spawnFloater(0, '-18');
  }
}
const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShotPose(params.get('shot'));
else showTitle();
