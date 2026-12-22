// Room Below the Tide — make.fun hand-in program (Node 22+, standard library only).
// Copies game/ + screenshots/ into $MAKEFUN_OUTPUT_DIR (default ./out) and writes
// dossier.json describing the entry. If vendor/makefun-game.ts (the kit file,
// copied unchanged) is present, its buildDossier is used; otherwise a local
// dossier with the same schema name is written so the entry can be inspected
// before the kit file is added. No network, no secrets, deterministic output.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

function fail(msg: string): never { console.error("main.ts: " + msg); process.exit(1); }
if (!existsSync(join(root, "game", "index.html"))) fail("game/index.html is missing");
const shots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort() : [];
if (shots.length < 3 || shots.length > 4) fail(`need 3 or 4 screenshots, found ${shots.length}`);
for (const s of shots) {
  const n = statSync(join(root, "screenshots", s)).size;
  if (n > 256 * 1024) fail(`screenshot ${s} is ${n} bytes, over the 256 KiB cap`);
}
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
for (const f of ["README.md", "LICENSE"]) if (existsSync(join(root, f))) cpSync(join(root, f), join(out, f));

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [relative(root, join(dir, e.name))]).sort();
}
const sourceFiles = walk(join(root, "game"));
const outline = {
  title: "Room Below the Tide — three locks, one rising sea",
  genre: "escape room, one room in a single frame",
  locks: ["iron padlock (iron key from the dial safe)", "3-digit keypad (tide-chart red heights 4-1-7)",
          "tide wheel behind a screwed panel (screwdriver, then three turns)"],
  clueInPlainSight: "tide chart poster with circled red heights dawn 4, noon 1, dusk 7",
  keypadOrDial: "both: door keypad and a 7-3-9 dial safe (stopped clock reads 7:39)",
  inventory: ["brass key (under the rug)", "screwdriver + keeper's note (locked drawer)", "iron key (safe)"],
  extras: ["progressive hints", "rising-tide meter and animated sea", "WebAudio sound effects, no assets",
           "win screen with moves/time/hints", "offline, no network requests, keyboard+mouse"],
  sourceFiles,
};
let dossier: unknown;
const vendor = join(root, "vendor", "makefun-game.ts");
if (existsSync(vendor)) {
  const kit = await import(vendor);
  if (typeof kit.buildDossier !== "function") fail("vendor/makefun-game.ts has no buildDossier export");
  dossier = kit.buildDossier(out, outline);
} else {
  console.error("main.ts: vendor/makefun-game.ts not present yet — writing a local dossier; " +
    "add the kit file unchanged before submitting.");
  dossier = { schema: "makefun/dossier/v1", ...outline,
    images: shots.map((s) => "screenshots/" + s),
    sourceBytes: sourceFiles.reduce((a, f) => a + statSync(join(root, f)).size, 0) };
}
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`dossier.json written: ${sourceFiles.length} source file(s), ${shots.length} screenshots -> ${out}`);
