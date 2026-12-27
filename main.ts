import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "I made it 16 characters with 3 symbols to stop hackers; it worked, I have been locked out since Tuesday and my sticky note is missing.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line length ${line.length} outside 1-140`);
}
void repoDir;
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, line + "\n", "utf8");
chmodSync(outputFile, 0o644);
console.log(`wrote ${line.length} characters to entry.txt`);
