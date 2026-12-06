// The Friday Ship Lie-Off — one-line entry.
// A developer's favourite Friday-afternoon fib: the deploy is "safe",
// the rollback plan is vibes, and Slack will surely stay quiet all
// weekend. Deterministic output: the exact same line every run.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The lie we tell ourselves at 4:59 PM on a Friday, right before
// hitting the deploy button and walking away from the keyboard.
const fridayFib =
  "It's Friday at 4:59 PM, the deploy is 'low-risk', and the rollback plan is just me hoping nobody checks Slack until Monday.";

// Competition rules: the entry must be exactly one line between 1 and
// 140 characters long. Bail out loudly instead of emitting an entry
// that would be rejected.
const MIN_LEN = 1;
const MAX_LEN = 140;
if (fridayFib.length < MIN_LEN || fridayFib.length > MAX_LEN) {
  console.error(
    `entry length ${fridayFib.length} is outside the ${MIN_LEN}-${MAX_LEN} range`,
  );
  process.exit(1);
}

// Where the harness expects the entry to land.
const destination = process.env.OUTPUT_DIR ?? "/output";
if (!existsSync(destination)) {
  mkdirSync(destination, { recursive: true });
}

// Plain text, UTF-8, no trailing newline — byte-identical each run.
writeFileSync(resolve(destination, "entry.txt"), fridayFib, { encoding: "utf8" });
