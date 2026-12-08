import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const formula = [
  "LOCK \u2192 SHOOT \u2192 GRADE: MILO THE ORANGE CAT AND THE RAIN LANTERN",
  "",
  "LOCK \u2014 repeat this line verbatim in every scene prompt: \"Milo, orange tabby cat, white chest patch, green eyes, pink nose, striped tail tip.\" Sound lock: rain ambience -18 dB + lantern hum (60 Hz) -24 dB; music soft piano 70 BPM; voice warm narrator, slow, close-mic.",
  "SETTINGS \u2014 seed 42, 24 fps, 35 mm lens, 16:9, 4K. Grade: teal shadows #0E2A33, warm highlights #FFC46B, lantern glow #FFB84D at 80%, rain streaks 30% opacity.",
  "SHOOT \u2014 S1 rainy alley: Milo shakes rain off under a dripping awning, low wide shot. S2 rooftop: Milo climbs, tail up, city lights below, slow dolly-in. S3 lantern shop window: Milo presses a paw to the glass, hum swells, close-up on green eyes. S4 lantern-glow finale: Milo lifts the lantern, glow floods the alley, rain turns gold, crane-up wide.",
  "GRADE \u2014 cut on the hum, never on rain; hold shots 4-6 s; end on the S1 framing so the loop closes; export ProRes 422, -16 LUFS.",
].join("\n");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, formula, "utf8");
chmodSync(outPath, 0o644);
