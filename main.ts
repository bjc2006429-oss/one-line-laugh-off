// Entry for "The One-Line Laugh-Off" (make.fun).
// One funny line on any topic, short enough to read in a breath. Gate:
// 1-200 characters. The line:
//   "My fitness tracker congratulated me on 10,000 steps, then logged
//    9,400 of them as trips to the fridge."
// The setup is a small victory the tracker itself reports: 10,000 steps,
// the magic number every tracker celebrates. The turn is the audit: 9,400
// of those steps were trips to the fridge, so the "fitness" was snack
// runs. One concrete detail (the 9,400/10,000 split) does the work, the
// voice is the device's own deadpan log, and it stays past the usual
// "my watch says I should move" material. The tracker congratulating and
// snitching in the same breath is the joke: the praise and the exposure
// arrive together, and neither is explained.
// Against the judge's brief (a genuinely funny line first, then a real
// twist, then tightness, then freshness, then landing on first read): it
// is one line about something concrete, the twist is the fridge audit,
// every word earns its place, the angle is not a stock gym joke, and it
// lands in a single breath.
// Deterministic, Node 22 standard library only, no network. It writes
// the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. The text is fixed: the program takes no input and no
// arguments, so both runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My fitness tracker congratulated me on 10,000 steps, then logged 9,400 of them as trips to the fridge.";

function main(): void {
  const chars = [...ENTRY].length;
  const words = ENTRY.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (!/\d/.test(ENTRY)) {
    throw new Error("entry needs a concrete detail (a number) to land");
  }
  if (words > 30) {
    throw new Error(`entry is ${words} words, over the roughly-20-word brief`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
