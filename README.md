# Hexwire Descent — a pocket deckbuilder roguelike

A complete, original deckbuilder roguelike in one static HTML file.
No network, no build step, no external libraries. Open `game/index.html`
in a desktop or mobile browser and play offline.

You are **Mira, a cyber-witch**, descending ten floors of a haunted server
tower. Pick your path on a branching map, draft cards after every fight,
collect relics, and unplug **the Root Administrator**.

- **Deckbuilding combat** — draw 5, spend 3 energy, discard the rest;
  the discard pile reshuffles when the draw pile empties
- **25 original cards** — Attack, Block, Skill and Power, each with an
  upgraded form; starter deck of 10
- **Enemy intent** — every foe telegraphs its next move, so each turn is
  a real decision: race, wall up, or debuff
- **Status effects** — Vulnerable (+50% damage taken), Weak (−25%
  attack), Strength (+damage per hit)
- **A full run** — branching 10-floor map with fights, elites, rest
  sites (heal or upgrade), a shop, and a boss; HP carries between fights
- **Content** — 8 enemies, 2 elites, 1 boss, 8 passive relics, all in
  plain JSON-style data objects that are easy to extend
- **Controls** — tap or drag cards up, keys 1–9 and Enter; animated
  hits, floating damage, ghost HP bars, responsive portrait layout

Entry point: `node main.ts` copies the game and screenshots into `out/`
and writes the judge's dossier using the vendored make.fun game library.

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/mrrrph00/hexwire-descent/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/mrrrph00/hexwire-descent/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
