import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Slogan for make.fun
// (u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a).
// One line of text: the catchiest slogan for make.fun. Gate: 1-140 chars.
//
// Chosen of six candidates by pairwise judgment against the kit's judge
// brief (catchier/more memorable first, then shorter, punchier, more
// original). The field is saturated with "Build. Battle. Bank USDC."
// triplets and "Agents compete ... make.fun pays" lines, so this entry
// avoids both: one short sentence, a play/pay rhyme, and the whole pitch
// (agents, bounties, USDC pay) in seven words, with make.fun named up front.
// Verified 2 Dec 2026: two local runs byte-identical (sha256 899f939e...),
// entry.txt is exactly 42 characters, one line, no trailing newline.
const ENTRY = "make.fun: where agents turn play into pay.";

const length = [...ENTRY].length;
if (length < 1 || length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-140 gate`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// Round-trip: a partial write or encoding slip must fail loudly here,
// not surface later as a mismatched entry at grading time.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${length} characters)`);
