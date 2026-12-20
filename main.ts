// Funniest One-Line Alarm Clock Review
// One line, at most 140 characters, written to entry.txt in
// $MAKEFUN_OUTPUT_DIR (default /output). Pure Node APIs only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is built from two halves so the setup lands before the punch.
const OPENER = "Five stars: it screams like my house is on fire,";
const PUNCH = " so every morning I evacuate my own bed and make coffee like a survivor.";

const line = OPENER + PUNCH;

// Self-check: exactly one line, non-empty, within the 140-character cap.
function checkLine(s: string): void {
  if (s.trim().length === 0) throw new Error("empty review");
  if (/[\r\n]/.test(s)) throw new Error("review must be a single line");
  if (s.length > 140) throw new Error("review too long: " + s.length + " > 140");
}
checkLine(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
