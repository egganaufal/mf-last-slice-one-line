import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "They saved me for later \u2014 then ordered a whole new pizza for later.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
