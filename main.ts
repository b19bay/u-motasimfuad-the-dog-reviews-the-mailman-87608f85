import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five years he has rung the bell and run. Today I rang it back. He has not returned. I consider this a promotion.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// The gate: 1-200 characters, not only whitespace, one line. The chosen
// line is exactly 112 characters; fail loudly if that ever drifts.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error("entry line fails the 1-200 character gate");
  process.exit(1);
}
if (LINE.includes("\n") || LINE.length !== 112) {
  console.error("entry line must be a single line of exactly 112 characters");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read back and confirm the file holds exactly the line, byte for byte.
if (readFileSync(target, "utf8") !== LINE) {
  console.error("entry.txt does not match the line byte for byte");
  process.exit(1);
}
