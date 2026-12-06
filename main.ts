import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The classic Friday deploy lie: it's late, it's "low-risk", and the
// rollback plan is pure hope. One line, no trailing newline, same
// output on every run.
const SHIP_LIE =
  "It's Friday at 4:59 PM, the deploy is 'low-risk', and the rollback plan is just me hoping nobody checks Slack until Monday.";

// The competition only accepts a single line of 1-140 characters, so
// reject anything outside that window instead of writing a bad entry.
if (SHIP_LIE.length < 1 || SHIP_LIE.length > 140) {
  throw new Error(
    `entry is ${SHIP_LIE.length} characters, must be 1-140`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SHIP_LIE, "utf8");
