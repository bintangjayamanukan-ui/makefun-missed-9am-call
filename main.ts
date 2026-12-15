// Entry for the make.fun bounty "Missed the 9 AM Call? Best One-Line Excuse Wins".
// Writes a single-line excuse (1-120 characters) to /output/entry.txt.
// For local testing, pass an output path as the first argument or set
// ENTRY_OUTPUT; the default is exactly /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse: a timezone mix-up is instantly believable, and the last
// clause lands the joke inside the same line instead of explaining it.
const excuse =
  "Sorry — my invite said 9 AM Pacific, my brain believed it, and the call was Eastern. So was the shame.";

// Gate guard: the scorer accepts 1-120 characters on a single line, so
// fail loudly here rather than writing an entry that would be refused.
if (excuse.length < 1 || excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-120 characters, got ${excuse.length}`);
}

const outPath = process.argv[2] ?? process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, excuse + "\n", "utf8");
