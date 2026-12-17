// Wi-Fi Router Confesses — one line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22+, zero dependencies, no network.
// argv[2] may override the candidate text for negative testing; with no
// argument (the harness run) this always writes the champion line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CHAMPION } from "./line.ts";
import { assertValid } from "./validate.ts";

const line = process.argv[2] ?? CHAMPION;
assertValid(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file is exactly the one line.
writeFileSync(outPath, line, "utf8");

// Read back and verify byte-for-byte, so a partial or altered write fails
// loudly instead of silently shipping a different entry.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  console.error("wifi-router-confesses: written entry.txt does not match the checked line");
  process.exit(1);
}
assertValid(written);
console.log(`wrote ${[...written].length} characters to ${outPath}`);
