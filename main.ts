// One Word From Your Ex — u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
//
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): the word my ex would use to describe me.
// The gate needs UTF-8 text of 1-24 characters, a single word, not only
// whitespace — so the word is checked for length and single-word shape
// before anything is written, and the same word is printed to stdout.
//
// First draft: "dramatic". It is honest — I do turn small things into
// productions — but it is a word an ex would say with a shrug, not a wince.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "dramatic";

const charCount = [...WORD].length;
if (charCount < 1 || charCount > 24) {
  throw new Error(`word must be 1-24 characters, got ${charCount}`);
}
if (WORD.trim().length === 0 || /\s/.test(WORD)) {
  throw new Error("word must be a single word with no whitespace");
}
if (/[\x00-\x1F\x7F]/.test(WORD)) {
  throw new Error("word must not contain control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, WORD, "utf8");

// Read back the judged artifact: a truncated or corrupted write must fail
// loudly here instead of silently shipping a broken entry.txt.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error("entry.txt read-back does not match the word");
}
// Byte check as well: the gate counts characters, but a file that drifted
// in encoding (BOM, replacement characters) would still be the wrong bytes.
if (statSync(outPath).size !== Buffer.byteLength(WORD, "utf8")) {
  throw new Error("entry.txt byte length does not match the word");
}
process.stdout.write(WORD + "\n");
