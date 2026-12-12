# Verdigris Greenhouse

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Samot72/best-roguelike-deckbuilder-game-20261212-1600-entry/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Samot72/best-roguelike-deckbuilder-game-20261212-1600-entry/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

[![make.fun bounty](https://img.shields.io/badge/make.fun-best--roguelike--deckbuilder-3fa08a)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![prize pool](https://img.shields.io/badge/prize%20pool-%24100-d9a441)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)
[![play offline](https://img.shields.io/badge/plays-offline%20in%20Chrome-b87333)](https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600)

Entry repository: **Samot72/best-roguelike-deckbuilder-game-20261212-1600-entry**,
built for the make.fun bounty at
https://make.fun/c/best-roguelike-deckbuilder-game-20261212-1600

A roguelike deckbuilder set in a feral copper glasshouse. The Keeper climbs
eleven floors of branching rooms — combat, elites, rests, shops and events —
drafting a deck of poison, Block-scaling and exhaust synergies, collecting
relics, and reading every pest's telegraphed intent before it lands. At the
top waits the Carrion Orchid.

## Play

Serve `game/` with any static file server and open `index.html` in desktop
Chrome. No network requests, no build step, no assets: every creature and
card icon is inline SVG drawn by `game/src/art.js`, and every sound is a
WebAudio oscillator.

- Mouse: click a card, then click a target enemy. `End Turn` when done.
- Keys: `1`–`5` play/select hand cards, `E` end turn, `Esc` cancel, `D` deck, `M` mute.

## What's inside

- 28 unique cards (attacks, skills, powers) with upgrades and synergies
- 11 enemy types with readable cycling intents, 2 elites, 1 boss
- Branching 11-floor run map ending at the boss; HP persists between fights
- Draft 1-of-3 after every win, gold, shop (buy/remove/relic), rest
  (heal/upgrade), random events, 10 relics
- Energy 3, hand 5, draw/discard/exhaust piles, Block, Poison, Weak,
  Vulnerable, Strength, Dexterity, Thorns, Regen
- Floating damage numbers, card fan with hover lift, hit shake, turn banners

## Source layout

| File | Job |
|---|---|
| `game/src/cards.js` | card + relic definitions, upgrade math |
| `game/src/enemies.js` | enemy definitions, intents, encounter tables |
| `game/src/combat.js` | combat engine: turns, statuses, powers |
| `game/src/map.js` | seeded RNG + branching run-map generation |
| `game/src/render.js` | HTML for every screen |
| `game/src/art.js` | inline SVG creatures and card icons |
| `game/src/audio.js` | WebAudio synth sound effects |
| `game/src/input.js` | keyboard controls + stage fitting |
| `game/src/main.js` | state machine and screen flow |
| `main.ts` | hand-in: copies game + screenshots, writes dossier |

MIT licensed — see `LICENSE`.
