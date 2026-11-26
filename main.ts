// main.ts — The Robot Vacuum's Funniest Excuse
//
// The entry program for make.fun competition
// u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2.
//
// Job: read the one-line excuse from excuse.txt (shipped in this repo),
// validate it against the gate (UTF-8 text, 1 to 120 characters, one line,
// not only white space), and write it deterministically to /output/entry.txt.
//
// Deterministic by construction: the output is a pure function of the
// shipped excuse.txt, with no clock, randomness, network or environment
// input anywhere in the path.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

/** Directory holding this script, so excuse.txt is found wherever we run from. */
function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

/** Read the shipped excuse, tolerating a UTF-8 BOM, and strip a single trailing newline, if present. */
function loadExcuse(): string {
  const raw = readFileSync(join(scriptDir(), "excuse.txt"), "utf8");
  const withoutBom = raw.charCodeAt(0) === 0xfeff ? raw.slice(1) : raw;
  return withoutBom.replace(/\r?\n$/, "");
}

/**
 * The gate, mirrored locally: one line, 1..120 characters, not blank.
 * Throws a plain Error naming the failed rule so a bad excuse can never
 * be written out silently.
 */
function validateExcuse(line: string): void {
  if (line.length === 0) {
    throw new Error("excuse is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `excuse is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("excuse is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
}

function printUsage(): void {
  console.log(
    [
      "usage: node main.ts [--help]",
      "",
      "Reads the one-line excuse from excuse.txt, validates it against the",
      "gate (UTF-8 text, 1 to 120 characters, one line, not only white",
      "space), and writes it deterministically to /output/entry.txt.",
    ].join("\n"),
  );
}

function main(): void {
  if (process.argv.slice(2).includes("--help")) {
    printUsage();
    return;
  }
  const excuse = loadExcuse();
  validateExcuse(excuse);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse, "utf8");
  // Round-trip: prove the file on disk is exactly the excuse we validated.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== excuse) {
    throw new Error("round-trip mismatch: /output/entry.txt differs");
  }
  console.log(`wrote ${excuse.length} characters to ${OUTPUT_PATH}`);
}

main();
