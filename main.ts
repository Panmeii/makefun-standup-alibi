// Standup Alibi Sprint — make.fun entry (u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
//
// Writes one original one-line excuse for missing the morning standup
// meeting to <output dir>/entry.txt. The output directory defaults to
// /output and can be overridden with MAKEFUN_OUTPUT_DIR.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 180
// characters, not only white space — so before writing, this program
// verifies its own line against that gate and refuses to write an
// entry that would fail it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALIBI =
  "Sorry I missed standup \u2014 my neighbor's parrot learned to imitate my Slack ping, and I spent all morning replying to a bird.";

// Gate check, run on the exact text before it is written:
// one line, 1-180 characters, not only white space, and on-topic:
// the line must actually name the standup/meeting it excuses, so a
// well-formed but off-topic line can never pass as an alibi.
function verifyGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry is ${chars} characters, gate needs 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/\b(standup|stand-up|meeting|scrum)\b/i.test(text)) {
    throw new Error("entry must name the standup/meeting it excuses");
  }
}

verifyGate(ALIBI);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ALIBI, "utf8");

// Read it back and confirm the file on disk is exactly the verified line.
const written = readFileSync(outPath, "utf8");
if (written !== ALIBI) {
  throw new Error("entry.txt on disk does not match the verified line");
}
console.log(ALIBI);
