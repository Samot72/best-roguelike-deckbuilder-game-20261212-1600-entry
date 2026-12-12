// Rendering: builds the HTML for every screen. All interaction is wired
// through data-action attributes that main.js delegates.
import { CARD_BY_ID, RELIC_BY_ID, cardText } from './cards.js';
import { intentLabel } from './enemies.js';
import { currentMove } from './combat.js';
import { NODE_META } from './map.js';
import { keeperArt, enemyArt, cardIcon } from './art.js';

export const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[ch]));
const RARITY_GEM = { starter:'◆', common:'◆', uncommon:'◆◆', rare:'◆◆◆' };

export function cardHTML(card, opts = {}) {
  const def = CARD_BY_ID[card.id];
  const rot = opts.rot ?? 0;
  const cls = ['card', def.type, opts.selected ? 'selected' : '', opts.unplayable ? 'unplayable' : ''].join(' ');
  const attrs = opts.action ? `data-action="${opts.action}" data-index="${opts.index ?? ''}"` : '';
  return `<article class="${cls}" ${attrs} style="transform:rotate(${rot}deg) translateY(${Math.abs(rot) * 2.2}px)"
    title="${esc(def.name)} — ${esc(cardText(card))}">
    <div class="cost">${def.cost}</div>
    <div class="cname">${esc(def.name)}${card.up ? '+' : ''}</div>
    <div class="art">${cardIcon(def.icon)}</div>
    <div class="ctype">${def.type}</div>
    <div class="ctext">${esc(cardText(card))}</div>
    <div class="rarity" style="color:${def.rarity === 'rare' ? '#b87333' : '#8a7a52'}">${RARITY_GEM[def.rarity]}</div>
  </article>`;
}
export function topbarHTML(run, muted) {
  const relics = run.relics.map(id => {
    const r = RELIC_BY_ID[id];
    return `<span class="relic" title="${esc(r.name)} — ${esc(r.text)}">${r.icon}</span>`;
  }).join('');
  return `<div class="brand">VERDIGRIS<small>GREENHOUSE</small></div>
    <span class="pill hp">♥ ${run.hp} / ${run.maxHp}</span>
    <span class="pill gold">◉ ${run.gold} gold</span>
    <span class="pill floor">Floor ${Math.max(0, run.floor) + 1} / 11</span>
    <span class="pill">🂠 Deck ${run.deck.length}</span>
    <div class="relic-row">${relics}</div>
    <div class="spacer"></div>
    <button class="icon-btn" data-action="view-deck">Deck</button>
    <button class="icon-btn" data-action="toggle-mute">${muted ? '♪ off' : '♪ on'}</button>`;
}
function statusChips(s, isPlayer) {
  const chips = [];
  if (s.block > 0) chips.push(`<span class="chip block">🛡 Block ${s.block}</span>`);
  if (s.poison > 0) chips.push(`<span class="chip poison">☠ Poison ${s.poison}</span>`);
  if (s.str) chips.push(`<span class="chip good">↑ Strength ${s.str}</span>`);
  if (s.dex) chips.push(`<span class="chip good">↑ Dexterity ${s.dex}</span>`);
  if (s.thorns) chips.push(`<span class="chip good">♣ Thorns ${s.thorns}</span>`);
  if (s.regen) chips.push(`<span class="chip good">♥ Regen ${s.regen}</span>`);
  if (s.weak > 0) chips.push(`<span class="chip bad">☁ Weak ${s.weak}</span>`);
  if (s.vuln > 0) chips.push(`<span class="chip bad">◎ Vulnerable ${s.vuln}</span>`);
  return `<div class="status-row">${chips.join('')}</div>`;
}
function hpBar(hp, maxHp) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hpbar"><i style="width:${pct}%"></i><span>${Math.max(0, hp)} / ${maxHp}</span></div>`;
}
export function combatHTML(run, c, banner) {
  const targetable = c.selected >= 0;
  const enemies = c.enemies.filter(e => e.hp > 0).map(e => {
    const intent = intentLabel(currentMove(e), e);
    return `<div class="enemy ${e.def.boss ? 'boss' : ''} ${targetable ? 'targetable' : ''}"
        data-action="target-enemy" data-index="${e.slot}" id="enemy-${e.slot}">
      <div class="intent ${intent.calm ? 'calm' : ''}"><span>${intent.icon}</span><span>${esc(intent.text)}</span><span class="lbl">${intent.label}</span></div>
      <div class="portrait">${enemyArt(e.def.art)}</div>
      <div class="name">${esc(e.def.name)}</div>
      ${hpBar(e.hp, e.maxHp)}
      ${statusChips(e)}
    </div>`;
  }).join('');
  const n = c.hand.length;
  const hand = c.hand.map((card, i) => cardHTML(card, {
    action: 'play-card', index: i,
    rot: n > 1 ? (i - (n - 1) / 2) * 4.5 : 0,
    selected: c.selected === i,
    unplayable: CARD_BY_ID[card.id].cost > c.energy,
  })).join('');
  return `<div class="combat">
    ${banner ? `<div class="turn-banner">${esc(banner)}</div>` : ''}
    ${targetable ? `<div class="target-hint">Choose a target — click an enemy (Esc to cancel)</div>` : ''}
    <div class="arena">
      <div class="keeper" id="keeper">
        <div class="portrait">${keeperArt()}</div>
        <div class="name">The Keeper</div>
        ${hpBar(run.hp, run.maxHp)}
        ${statusChips(c.player, true)}
      </div>
      <div class="enemies">${enemies}</div>
    </div>
    <div class="hand-zone">
      <div class="energy-orb" title="Energy"><div><b>${c.energy}</b><small> / ${c.maxEnergy} ENERGY</small></div></div>
      <div class="pile draw" data-action="view-pile" data-index="draw" title="Draw pile"><div><b>${c.drawPile.length}</b><small>DRAW</small></div></div>
      <div class="pile discard" data-action="view-pile" data-index="discard" title="Discard pile"><div><b>${c.discard.length}</b><small>DISCARD</small></div></div>
      <button class="big-btn end-turn" data-action="end-turn">End Turn ⏎</button>
      <div class="hand">${hand}</div>
    </div>
  </div>`;
}
export function mapHTML(run) {
  const rows = run.map;
  const W = 1220, H = 512;
  const pos = node => ({
    x: 190 + node.col * ((W - 380) / 2),
    y: H - 26 - node.floor * ((H - 62) / 10),
  });
  let edges = '';
  rows.forEach((row, floor) => row.forEach(node => {
    const a = pos(node);
    for (const nextIdx of node.next) {
      const b = pos(rows[floor + 1][nextIdx]);
      const travelled = run.path.some(p => p.floor === floor && p.col === node.col)
        && run.path.some(p => p.floor === floor + 1 && p.col === rows[floor + 1][nextIdx].col);
      edges += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
        stroke="${travelled ? '#ffd968' : '#0d2f28'}" stroke-width="${travelled ? 6 : 4}"
        stroke-dasharray="${travelled ? '0' : '9 8'}" stroke-linecap="round" opacity="0.85"/>`;
    }
  }));
  const available = new Set(run.available.map(a => `${a.floor}:${a.col}`));
  const nodes = rows.flatMap(row => row.map(node => {
    const p = pos(node);
    const meta = NODE_META[node.type];
    const isCurrent = run.floor === node.floor && run.col === node.col;
    const isDone = run.path.some(q => q.floor === node.floor && q.col === node.col) && !isCurrent;
    const isAvail = available.has(`${node.floor}:${node.col}`);
    return `<div class="node ${node.type} ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''} ${isAvail ? 'available' : ''}"
      style="left:${p.x}px;top:${p.y}px" ${isAvail ? `data-action="enter-node" data-floor="${node.floor}" data-col="${node.col}"` : ''}
      title="${meta.label} — floor ${node.floor + 1}">${meta.icon}${node.type === 'boss' ? `<small>${meta.label}</small>` : ''}</div>`;
  })).join('');
  return `<div class="map-screen">
    <div class="map-head"><h2>The Glasshouse Climb</h2>
      <p>Pick a glowing room. Every path ends at the Carrion Orchid on floor 11.</p></div>
    <div class="map-board"><svg class="edges" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${edges}</svg>${nodes}</div>
    <div class="legend"><span>⚔ Combat — draft a card</span><span>♛ Elite — win a relic</span>
      <span>☾ Rest — heal or upgrade</span><span>◉ Shop</span><span>? Event</span><span>❀ Boss</span></div>
  </div>`;
}
export function titleHTML() {
  return `<div class="title-screen">
    <h1 class="title">VERDIGRIS<br>GREENHOUSE</h1>
    <p class="subtitle">A roguelike deckbuilder. The copper glasshouse has gone feral —
      climb eleven floors of pests and poison, draft a deck that blooms,
      and prune the Carrion Orchid.</p>
    <div class="how">
      <div class="how-card"><b>⚔ Read intents</b>Every pest telegraphs its next move. Block the big hits, race the small ones.</div>
      <div class="how-card"><b>🂠 Draft &amp; prune</b>Win fights to draft 1 of 3 cards. Poison, Block-scaling and exhaust synergies await.</div>
      <div class="how-card"><b>❀ One run, one boss</b>Branching rooms: elites for relics, rests to heal, shops to thin your deck.</div>
    </div>
    <button class="big-btn" data-action="new-run">🌱 Start a Run</button>
    <p style="font-size:16px;color:#eafff2;text-shadow:0 2px 6px #000">Mouse or keys <span class="kbd">1</span>–<span class="kbd">5</span> play cards · <span class="kbd">E</span> end turn · <span class="kbd">M</span> mute</p>
  </div>`;
}
export function rewardHTML(run, offer, gold, relic) {
  const cards = offer.map((card, i) =>
    `<div class="offer">${cardHTML(card, { action: 'draft-card', index: i })}</div>`).join('');
  return `<div class="panel-screen">
    <h2>Room Cleared!</h2>
    <p class="lede">You pruned the pests and pocketed <b style="color:#ffd968">◉ ${gold} gold</b>${relic ? ` and the relic <b style="color:#ffd968">${relic.icon} ${esc(relic.name)}</b> — ${esc(relic.text)}` : ''}.
      Draft one card into your deck (${run.deck.length} cards), or skip.</p>
    <div class="offer-row">${cards}</div>
    <button class="ghost-btn" data-action="skip-draft">Skip — keep the deck lean</button>
  </div>`;
}
export function restHTML(run) {
  const heal = Math.floor(run.maxHp * 0.3);
  return `<div class="panel-screen">
    <h2>☾ A Quiet Alcove</h2>
    <p class="lede">Rain ticks on the glass. The Keeper catches a breath at ${run.hp} / ${run.maxHp} HP.</p>
    <div class="choice-row">
      <button class="choice" data-action="rest-heal"><b>♥ Rest</b><span>Heal ${heal} HP (30% of max).</span></button>
      <button class="choice" data-action="rest-upgrade"><b>✂ Sharpen</b><span>Upgrade a card in your deck — bigger numbers, same cost.</span></button>
    </div>
  </div>`;
}
export function shopHTML(run, stock) {
  const cards = stock.cards.map((item, i) => item.sold
    ? `<div class="offer"><div class="card" style="display:grid;place-items:center;font-size:22px;font-weight:700">SOLD</div></div>`
    : `<div class="offer">${cardHTML(item.card, { action: 'buy-card', index: i })}
       <div class="price">◉ ${item.price}</div></div>`).join('');
  const relic = stock.relic && !stock.relic.sold
    ? `<button class="choice" data-action="buy-relic" ${run.gold < stock.relic.price ? 'disabled' : ''}>
         <b>${stock.relic.def.icon} ${esc(stock.relic.def.name)}</b>
         <span>${esc(stock.relic.def.text)}</span><span style="color:#ffd968;font-weight:700">◉ ${stock.relic.price}</span></button>`
    : '';
  return `<div class="panel-screen">
    <h2>◉ The Potting Shed Shop</h2>
    <p class="lede">“Mind the aphids, dear.” You carry <b style="color:#ffd968">◉ ${run.gold} gold</b>. Click a card to buy it.</p>
    <div class="offer-row">${cards}</div>
    <div class="choice-row">${relic}
      <button class="choice" data-action="buy-remove" ${run.gold < stock.removePrice || stock.removed ? 'disabled' : ''}>
        <b>✂ Pruning Service</b><span>Remove a card from your deck for good.</span>
        <span style="color:#ffd968;font-weight:700">◉ ${stock.removePrice}${stock.removed ? ' — done' : ''}</span></button>
      <button class="choice" data-action="leave-shop"><b>→ Leave</b><span>Back to the climb.</span></button>
    </div>
  </div>`;
}
export function eventHTML(event) {
  const choices = event.choices.map((ch, i) =>
    `<button class="choice" data-action="event-choice" data-index="${i}"><b>${esc(ch.label)}</b><span>${esc(ch.hint)}</span></button>`).join('');
  return `<div class="panel-screen">
    <h2>? ${esc(event.title)}</h2>
    <p class="lede">${esc(event.body)}</p>
    <div class="choice-row">${choices}</div>
  </div>`;
}
export function deckHTML(run, title, action) {
  const sorted = [...run.deck].sort((a, b) => CARD_BY_ID[a.id].name.localeCompare(CARD_BY_ID[b.id].name));
  const cards = sorted.map(card => {
    const idx = run.deck.indexOf(card);
    return cardHTML(card, action ? { action, index: idx } : {});
  }).join('');
  return `<div class="panel-screen">
    <h2>${esc(title)}</h2>
    <p class="lede">${run.deck.length} cards · ♥ ${run.hp}/${run.maxHp} · ◉ ${run.gold} gold</p>
    <div class="deck-grid">${cards}</div>
    ${action ? '' : '<button class="ghost-btn" data-action="close-deck">Close</button>'}
  </div>`;
}
export function endHTML(run, won) {
  return `<div class="end-screen">
    <h1 class="title" style="font-size:64px">${won ? '❀ THE ORCHID FALLS' : '☠ COMPOSTED'}</h1>
    <p class="subtitle">${won
      ? 'Dawn through clean glass. The greenhouse breathes again — and the Keeper takes a well-earned tea.'
      : 'The glasshouse keeps what it catches. Somewhere, a new seed is already sprouting…'}</p>
    <div class="stats-row">
      <div class="stat"><b>${run.floor + 1}</b>floor reached</div>
      <div class="stat"><b>${run.kills}</b>pests pruned</div>
      <div class="stat"><b>${run.deck.length}</b>cards drafted</div>
      <div class="stat"><b>${run.relics.length}</b>relics held</div>
      <div class="stat"><b>◉ ${run.gold}</b>gold</div>
    </div>
    <button class="big-btn" data-action="new-run">🌱 New Run (fresh seed)</button>
  </div>`;
}
