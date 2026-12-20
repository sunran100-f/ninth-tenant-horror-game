// The Ninth Tenant — entry point (Node 22, runs TypeScript as-is).
// Copies the static game and its screenshots to the output directory
// and writes a dossier describing the entry. Deterministic: the same
// repository always produces byte-identical output, offline.
import { cpSync, mkdirSync, readdirSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL(".", import.meta.url).pathname;
const out = process.env.OUTPUT_DIR ?? join(root, "out");

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });

const screenshots = readdirSync(join(root, "screenshots"))
  .filter((f) => /\.(png|jpe?g)$/i.test(f))
  .sort()
  .map((f) => ({ file: `screenshots/${f}`, bytes: statSync(join(root, "screenshots", f)).size }));

const dossier = {
  title: "The Ninth Tenant",
  kind: "horror-game",
  summary:
    "A flashlight horror game in one static HTML file: explore five dark rooms of a condemned " +
    "boarding house, recover 5 torn ledger pages, manage health, sanity, battery and stamina, " +
    "and escape the front door while the Ninth Tenant — a half-seen thing that only walks " +
    "while unobserved and freezes in your light cone — hunts you.",
  play: "Open game/index.html in a desktop browser. WASD moves, mouse aims the flashlight, " +
    "Shift runs, F toggles the light, E interacts, R restarts. Fully offline, no network requests.",
  features: [
    "dark rooms the player moves through (parlour, hall, landlady's room, cellar stairs, boiler room)",
    "a flickering flashlight cone aimed with the mouse, weakening as the battery dies",
    "one thing in the dark that is only half seen: pale face, long arms, glowing eyes",
    "health, sanity, flashlight battery and stamina readouts, plus a ledger-page tracker",
    "death screen (YOU ARE THE NINTH) and escape screen (YOU GOT OUT)",
    "synthesized heartbeat, drone and shrieks; no audio files, no external assets",
  ],
  screenshots,
};

writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`dossier written: ${screenshots.length} screenshots, game copied to ${out}`);
