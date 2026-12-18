import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Thank you for your email; I am out of office, asleep on the warm laptop you needed, and will review your request after my nap, unless I wake up and choose violence instead.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
