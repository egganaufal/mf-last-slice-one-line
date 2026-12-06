import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "They saved me for later \u2014 then ordered a whole new pizza for later.";

if (LINE.trim().length === 0 || LINE.length > 140) {
  console.error(`error: entry line must be 1-140 characters, got ${LINE.length}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
