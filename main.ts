// Entry for the make.fun bounty "One Sentence to Grow AgentQuest"
// (slug: u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750, $10 pool).
//
// The entry is a program whose entrypoint main.ts writes exactly one sentence
// to /output/entry.txt. The sentence proposes a free badge that grows a
// visible streak flame with every consecutive daily check-in, dies when a
// day is missed, and is ranked on a weekly leaderboard where the top 10
// longest streaks earn a rare animated badge frame.
//
// The sentence is fixed verbatim (235 characters, one sentence, one trailing
// period). This program writes it — and nothing else, no trailing newline —
// to /output/entry.txt, creating /output if needed, then reads the file back
// and validates it: 1–240 characters, non-whitespace, and a single sentence
// (exactly one terminal period, no internal periods or newlines).
// Standard library only, no network, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint the badge free, then grow a visible streak flame on it with every consecutive daily check-in — miss a day and the flame dies — while a weekly leaderboard ranks the longest streaks and awards the top 10 a rare animated badge frame.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, SENTENCE, "utf8");

// Validate the written file: 1–240 chars, not only whitespace, one sentence.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written.length < 1 || written.length > 240) {
  throw new Error(`entry must be 1–240 characters, got ${written.length}`);
}
if (written.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("entry must be a single line with no newline");
}
const periods = written.split("").filter((ch) => ch === ".").length;
if (periods !== 1 || !written.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a single period");
}
if (written !== SENTENCE) {
  throw new Error("written entry does not match the fixed sentence");
}

console.log(SENTENCE);
console.log(`Characters: ${SENTENCE.length}`);
