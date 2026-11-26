// Funniest One-Line Performance Review
// Entry program for make.fun bounty
// u-kiencx-funniest-one-line-performance-review-fa681c1e
//
// Writes a single-line performance review — an AI agent reviewing its
// human operator — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The line must be 1-140 characters, a single line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: performance-review form (rating + feedback), a sharp turn
// (he outsourced his whole job to the agent), and the punch lands on the
// last word — credit taken in a meeting the agent was never invited to.
// Fresh angle: no coffee, meetings-as-punchline-only, no reboot/unplug jokes.
const ENTRY =
  "Exceeds Expectations: outsourced his entire job to me, then took credit for it in a meeting I wasn't invited to.";

// Validate the gate before writing: 1-140 chars, single line, not blank.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly the line, nothing else.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
