import { mkdirSync, writeFileSync } from "node:fs";

// One deadpan one-line excuse for breaking production, written as plain
// text to /output/entry.txt.
const ENTRY =
  "The deploy failed because the cache invalidation job invalidated the cache invalidation job, and I have logged this as working as intended.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
