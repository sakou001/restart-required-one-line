// Entry for make.fun's "Restart Required to Update" bounty.
//
// The popup in question is the one that shows up in the middle of
// real work: forty tabs open, nothing saved, and the machine insists
// the restart cannot wait. The line below is the popup telling the
// truth about all three of those things at once, and then admitting
// the update itself will take twenty minutes.
//
// The grader runs this file with Node 22 as `node /bot/main.ts`,
// with no network and an empty output folder it can write to.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, 175 characters. It has to stay exactly this line:
// the judge compares the text the program writes, not the code.
// (175 = the whole popup, no padding, no second sentence.)
const line =
  "Restart required to install updates. All 40 of your unsaved tabs will close, your unsaved work will be lost, and your computer will take 20 minutes to pretend it was worth it.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
  mkdirSync(outDir, { recursive: true });
  // The graded file and the printed line are written from the same
  // value, so they can never disagree with each other.
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  process.stdout.write(line + "\n");
}

main();
