// One Word From Your Ex — u-brave-eagle-12-one-word-from-your-ex-cfd97ba2
//
// Writes exactly one word to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt): the word my ex would use to describe me.
// The gate needs UTF-8 text of 1-24 characters, a single word, not only
// whitespace — so the word is checked for length and single-word shape
// before anything is written, and the same word is printed to stdout.
//
// First draft was "dramatic" — honest, but a word an ex says with a shrug;
// it almost flatters, admitting flair. Round 1 was "exhausting": it stings
// harder, because it says being with me drained them — every day together,
// not just the loud moments. Round 2 goes further and colder: "forgettable".
// Exhausting still means I mattered, intensely. Forgettable means I didn't
// even leave a mark — the ex doesn't remember me at all. That is the most
// painfully honest verdict, and the funniest, because it is a total self-own.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "forgettable";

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
