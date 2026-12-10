// Letter to Your Future Self: One Crypto Lesson — one short letter,
// written exactly once. Gate: /output/entry.txt must be UTF-8 text
// of 1 to 500 characters, not only whitespace. No dependencies:
// only Node's built-in fs/path modules, so the program runs in the
// sealed sandbox with no install step and no network.
//
// The letter's lesson is an executable micro-test, not a prohibition:
// buy a dollar's worth, sell it, and check the money is back before
// adding more. The memory earns that procedure — Leo's $300
// school-trip deposit sat in a token that could be bought but not
// sold, the chart kept climbing, every sale failed, and the network
// kept its fee. The closing confesses what the writer told Leo.
// The letter is 480 characters, inside the 500-character gate.

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Dear future me,",
  "Keep doing the $1 test: buy a dollar's worth, sell it, and check the money is back in your wallet before adding more. Remember May 6, 11:47 p.m.? Leo's $300 school-trip deposit sat in a token I could buy but couldn't sell. The chart kept climbing. His permission slip lay under my mouse. I kept refreshing, as if the balance could pay for his seat. On my last try, the sale failed again. The network kept its fee.",
  "Love,",
  "The dad who told Leo the trip cost too much.",
].join("\n");

function fail(message: string): never {
  console.error(`future-self-letter: ${message}`);
  process.exit(1);
}

function validate(text: string): void {
  // Count Unicode code points, not UTF-16 units, so the 500 cap is
  // checked the same way a UTF-8 gate reading characters would.
  const length = [...text].length;
  if (length < 1 || length > 500) {
    fail(`entry must be 1-500 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    fail("entry must not be only whitespace");
  }
  // The letter form is part of the brief: it must open by addressing
  // the future self and close with its sign-off, never a fragment.
  if (!text.startsWith("Dear future me,")) {
    fail("entry must open by addressing the future self");
  }
  if (!text.endsWith("The dad who told Leo the trip cost too much.")) {
    fail("entry must end with its closing sign-off");
  }
}

function outputDir(): string {
  // The harness mounts the artifact directory and names it through
  // MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const destination = join(dir, "entry.txt");
  // Write to a sibling temp file first, then rename over the target:
  // a crash mid-write can never leave a truncated entry.txt behind.
  const temporary = join(dir, `.entry.txt.tmp-${process.pid}`);
  writeFileSync(temporary, ENTRY, "utf8");
  // The grader may read outputs as a different user than the one that
  // ran this program, so make the file world-readable BEFORE the
  // rename publishes it (temp files can default to mode 0600).
  chmodSync(temporary, 0o644);
  renameSync(temporary, destination);
  // Read back and verify byte-for-byte what the judge will see.
  const written = readFileSync(destination, "utf8");
  if (written !== ENTRY) {
    fail("read-back verification failed: entry.txt differs from ENTRY");
  }
  validate(written);
  console.log(`wrote ${[...written].length} characters to ${destination}`);
}

main();
