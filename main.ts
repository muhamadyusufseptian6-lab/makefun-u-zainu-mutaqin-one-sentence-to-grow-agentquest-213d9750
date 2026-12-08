// One Sentence to Grow AgentQuest.
// Writes a single growth idea for AgentQuest (more badge mints and more
// daily check-ins) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only. Deterministic: the same sentence on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "A Streak Freeze badge saves a 7-day streak after one missed check-in, so one slip mints a badge instead of ending the streak.";

// Self-check the kit gate before writing: 1-240 chars, not only whitespace.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || SENTENCE.trim().length === 0) {
  throw new Error(`entry violates the kit gate: ${SENTENCE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
