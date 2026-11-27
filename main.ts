// Weirdest Job Title: Blind Judge Showdown
// Writes one weird job title (1-60 chars, single line) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Professional Mourner for Funerals of Total Strangers";

const chars = [...TITLE];
if (chars.length < 1 || chars.length > 60) {
  throw new Error(`title must be 1-60 characters, got ${chars.length}`);
}
if (TITLE.trim().length === 0 || /[\r\n]/.test(TITLE)) {
  throw new Error("title must be a single non-blank line");
}
// No control characters: the gate reads the file as plain UTF-8 text.
if (/[\u0000-\u001F\u007F]/.test(TITLE)) {
  throw new Error("title must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TITLE, "utf8");
console.log(`wrote ${chars.length}-char title to ${join(outDir, "entry.txt")}`);
