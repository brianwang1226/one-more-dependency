// Just One More Dependency — entry for make.fun
// Writes one line to entry.txt. Gate: 1-200 chars.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: one tiny helper, then the counted transitive crowd it brings.
// The kicker flips who maintains whom, in six words.
const ENTRY =
  "Just one more dependency: it tells me if 3 is odd, imports 47 packages to do it, and one of them now maintains me.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["one more dependency", "47 packages", "maintains me"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
