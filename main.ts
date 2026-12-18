// Hexwire Descent — an original deckbuilder roguelike in one HTML file.
// Mira, a cyber-witch, descends a ten-floor branching map of a haunted
// server tower: fights, elites, rest sites, a shop and a boss. Combat is
// turn-based deckbuilding — draw 5, spend 3 energy, discard the rest,
// reshuffle when the draw pile empties — against enemies that telegraph
// their intent. 25 original cards across Attack, Block, Skill and Power,
// status effects (Vulnerable, Weak, Strength), 8 enemies, 2 elites, 1 boss
// and 8 passive relics; card, enemy and relic data live in plain JSON-style
// objects so content is easy to extend. After each fight the player drafts
// 1 of 3 cards or skips, rest sites heal or upgrade a card, and the shop
// sells cards, relics and repairs. Animated cards, floating damage,
// tap/drag and keyboard controls, responsive from desktop to phone,
// fully offline with no external libraries. This entrypoint copies the
// playable game and its screenshots into the output directory and writes
// the judge's dossier with the vendored make.fun game library from the
// competition kit, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "game"), join(out, "dashboard"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "README.md")))
  cpSync(join(root, "README.md"), join(out, "README.md"));

writeFileSync(join(out, "dossier.json"), buildDossier(out, { text_max_bytes: 163840 }));
console.log("Hexwire Descent dossier written to", out);
