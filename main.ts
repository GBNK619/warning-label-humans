import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human runs on caffeine, poor decisions, and a sleep schedule held together by alarms it ignores.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LABEL, "utf8");

// Read-back validation: the file on disk must be byte-identical to the label.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== LABEL) {
  throw new Error("entry.txt does not match the label byte for byte");
}
console.log(`wrote entry.txt (${LABEL.length} characters, read-back verified)`);
