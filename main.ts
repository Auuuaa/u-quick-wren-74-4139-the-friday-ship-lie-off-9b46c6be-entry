import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The most convincing lie a developer tells themselves right before
// shipping on a Friday: the tests passed, so the future is someone
// else's problem. One line, no trailing newline, deterministic.
const FRIDAY_LIE =
  "It's Friday, the tests are green, and if it breaks, Monday-me is a different person with fresh coffee and no memory of this.";

// Gate: the entry must be 1-140 characters. Fail loudly instead of
// writing an invalid line, so a bad edit never ships silently.
if (FRIDAY_LIE.length < 1 || FRIDAY_LIE.length > 140) {
  throw new Error(`entry is ${FRIDAY_LIE.length} characters, must be 1-140`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FRIDAY_LIE, "utf8");
