// Pets Complain: One Line, One Laugh
// u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1
//
// Entry program. Writes one one-line complaint, in a pet cat's voice,
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same bytes on
// every run. No network, no randomness, no files read from anywhere.
//
// The gate wants UTF-8 text of 1-140 characters, not only whitespace.
// The line below is 73 characters, plain ASCII, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry itself. A cat's grievance: the human locks the bathroom
// door, as if the cat were not the one paying rent — in dead mice.
// The reversal lands in the last beat, which is where the laugh is.
const LINE =
  "He locks the bathroom door like I'm not the one paying rent in dead mice.";

// The gate, checked before writing: UTF-8 text of 1-140 characters,
// not only whitespace. Plain ASCII here, so char count == byte count.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140 || text.trim().length === 0) {
    throw new Error(`entry fails the gate: ${chars} chars`);
  }
  // UTF-8 round-trip: the write below is utf8, so a lone surrogate
  // would surface here instead of silently corrupting the output.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

// Where the grader expects the text. The harness sets
// MAKEFUN_OUTPUT_DIR; /output is the documented fallback.
function outputFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  checkGate(LINE);
  const target = outputFile();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
