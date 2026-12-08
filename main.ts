import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan one-line excuse for breaking production, written as plain
// text to /output/entry.txt. The entry must stay a single line, so any line
// break in the text is collapsed to a space and surrounding whitespace is
// trimmed before writing.
const ENTRY =
  "The deploy failed because the cache invalidation job invalidated the cache invalidation job, and I have logged this as working as intended.";

const oneLine = ENTRY.replace(/[\r\n]+/g, " ").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", oneLine, "utf8");
