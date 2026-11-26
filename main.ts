import { mkdirSync, writeFileSync } from "node:fs";

// The sign on the haunted server room door: the ghost inside is stuck in a
// post-mortem about the last outage, and the meeting is NOT going well.
// One line, 92 characters, under the 120-character gate.
const sign =
  "PLEASE KNOCK — the ghost is in a post-mortem about the last outage and it is NOT going well.";

// The gate allows 1 to 120 characters: refuse to write a line that is over.
if (sign.length > 120) {
  throw new Error(`sign is ${sign.length} characters, over the 120 cap`);
}

// The write is fully deterministic: no clock, no randomness, no network,
// and nothing is read before the write happens.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, sign, "utf8");
