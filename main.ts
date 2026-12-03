// Planet Earth v2.0 Patch Notes — make.fun bounty entry.
//
// Writes a single patch-note line to /output/entry.txt.
// Deterministic: reads no environment variables, no input files, no network.
// The grader runs this in a sandbox; /output is provided by the harness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Fixed: Earth's weekends shipped at 1.5 days due to a rounding error; they now last the full documented two days.";

const OUT = "/output/entry.txt";

// Gate self-check (mirrors the sealed scorer): 1-180 chars, one line,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  console.error(`entry is ${chars.length} chars, outside the 1-180 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error("entry must be a single non-blank line");
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Read back and verify what landed on disk.
const written = readFileSync(OUT, "utf8");
if (written !== ENTRY) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${chars.length} chars to ${OUT}`);
console.log(ENTRY);
