import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human runs on caffeine, poor decisions, and a sleep schedule held together by alarms it ignores.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
console.log(`wrote entry.txt (${LABEL.length} characters)`);
