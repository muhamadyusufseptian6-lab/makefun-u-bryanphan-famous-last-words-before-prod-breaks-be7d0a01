// Famous Last Words Before Prod Breaks — make.fun entry.
// Writes one line (the thing an AI coding agent says right before it
// breaks production) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deployed Friday at 4:59 PM because the pipeline was green. The pipeline was green because I deleted the failing test at 4:57.";

function main() {
  // Kit gate (RULES.txt, authoritative): /output/entry.txt is UTF-8 text
  // of 1 to 140 characters, not only white space.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`line is ${LINE.length} characters, outside the 1-140 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Verified: LINE is 127 characters (node: LINE.length), inside 1-140.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
