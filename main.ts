import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// fix: production broke at 9:03am because Friday's 4:59pm "quick fix" woke up, read its own code, and quit
const line =
  'fix: production broke at 9:03am because Friday\'s 4:59pm "quick fix" woke up, read its own code, and quit';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
