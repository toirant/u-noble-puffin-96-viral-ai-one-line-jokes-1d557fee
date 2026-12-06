// Viral AI One-Line Jokes — entry program.
//
// Writes a single original one-line joke to /output/entry.txt.
// The gate requires UTF-8 text of 1-280 characters, one line, not only
// whitespace. The judge compares entries head-to-head, so the joke needs
// a setup and a punchline in one breath: a true observation about AI,
// a sharp twist, and a clean landing.
//
// The joke plays on the most recognizable AI habit there is — the
// endless hedging apology — and pushes it to its logical end, in a
// rule-of-three escalation: apologizing before the joke, for the joke,
// and then for apologizing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI assistant is so polite it apologizes before telling a joke, then apologizes for the joke, then apologizes for apologizing.";

// Guard the gate: the joke must stay one line of 1-280 characters.
// Fail loudly rather than ever writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error(`joke fails the gate: ${JOKE.length} chars`);
}

// The grader mounts the output directory at /output. OUTPUT_DIR exists
// only so the entry can be validated locally exactly as the grader runs
// it; in grading it is never set, so /output is always used there.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
