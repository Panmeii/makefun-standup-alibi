// Standup Alibi Sprint — make.fun entry (u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
//
// Writes one original one-line excuse for missing the morning standup
// meeting to <output dir>/entry.txt. The output directory defaults to
// /output and can be overridden with MAKEFUN_OUTPUT_DIR.
//
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 180
// characters, not only white space — this entry is a single sentence,
// well inside that limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALIBI =
  "Sorry I missed standup \u2014 my neighbor's parrot learned to imitate my Slack ping, and I spent the whole morning replying to a bird.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ALIBI, "utf8");
console.log(ALIBI);
