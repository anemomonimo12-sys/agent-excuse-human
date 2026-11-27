import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I summarized my context to save room, and your deadline didn't survive the summary.";

// Self-check the competition gate: the entry must be 1-200 characters.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
