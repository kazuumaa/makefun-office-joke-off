// The One-Sentence Office Joke-Off — make.fun mini bounty entry.
//
// Writes one original office-life one-liner to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Single sentence, under 200 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My manager calls our open-plan office collaborative, which is generous, since all I collaborate on is Dave's chewing three desks away.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the entry must be one sentence, 1-199 chars, a single line.
if (JOKE.length < 1 || JOKE.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${JOKE.length}`);
}
if (JOKE.includes("\n") || JOKE.trim() !== JOKE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
if ((JOKE.match(/\./g) ?? []).length !== 1 || !JOKE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
console.log(`Wrote entry.txt (${JOKE.length} chars) to ${outDir}`);
