import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry = [
  "MILO ANIMATION FORMULA: Milo the Orange Cat and the Rain Lantern",
  "",
  "CHARACTER LOCK (repeat every scene): Milo, orange tabby cat, short fur, white chest patch, green eyes, pink nose, lean body, striped tail tip.",
  "SOUND LOCK (every scene): steady rain ambience, low lantern hum, soft piano, warm narrator voice.",
  "PROMPT TEMPLATE: [SCENE] + CHARACTER LOCK + [ACTION] + [CAMERA: slow dolly, eye-level] + SOUND LOCK + warm amber light, 24fps, 1280x720.",
  "WORKFLOW: 1 script 2 seed 42 + ref image 3 generate/scene 4 upscale 5 edit+mix 6 export.",
  "TOOLS: Midjourney v6 character ref, Runway Gen-3 motion, Topaz upscale, DaVinci Resolve edit and mix.",
  "S1 Rainy street: Milo shelters under an awning and finds the glowing lantern.",
  "S2 Lantern lit: Milo paws the lantern; warm light spreads down the street.",
  "S3 Rain storm: Milo carries the lantern through the storm; rain louder, hum steady.",
  "S4 Finale: lantern glow lights the whole street; Milo curled beside it, rain fades, piano resolves.",
].join("\n");

// Hard gate: the entry must be 1-1000 characters of non-whitespace text.
if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${entry.length}`);
}

const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort; the file is already written
}
