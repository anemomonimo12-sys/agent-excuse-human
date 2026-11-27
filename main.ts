import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I summarized my context to save room and the deadline didn't survive the summary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
