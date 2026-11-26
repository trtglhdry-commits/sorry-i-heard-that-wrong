// Sorry, I Heard That Wrong — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the single-line apology to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Gate (RULES.txt): UTF-8 text, 1 to 140 characters, not only whitespace, one line,
// no trailing newline. The line is a fixed, deterministic string: the same bytes
// are written on every run, in every sandbox.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I heard 'set a timer for 10 minutes' as 'text your boss I'm quitting', because the microwave beeped over the word 'ten'.";

function main(): void {
  // Enforce the gate in code: 1-140 chars, single line, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry length ${LINE.length} is outside the 1-140 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
