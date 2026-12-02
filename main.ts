// Last Words at One Percent — entry program (program/v1).
//
// Writes exactly one line — the last words of a phone battery at 1% —
// to /output/entry.txt. No dependencies, no network, deterministic.
//
// The line: the battery stayed alive all night for the owner's 7 a.m.
// alarm and dies at 6:58 — two minutes short, with "Good luck" as its
// last petty word. Specific, painfully true, and short enough that a
// battery could plausibly have said it.
//
// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace. This program validates the line before writing
// and verifies the file byte-for-byte afterwards, then exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "I stayed alive all night for your 7 a.m. alarm. It's 6:58. Good luck.";
const OUT = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry invalid: ${message}`);
}

// Gate validation on code points, so astral characters count once.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) fail(`must be 1-200 characters, got ${chars}`);
if (!LINE.trim()) fail("must not be only whitespace");
if (/[\r\n]/.test(LINE)) fail("must be a single line");
if (LINE !== LINE.trim()) fail("must not start or end with whitespace");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Two independent read-backs: exact bytes, then exact decoded text.
const writtenBytes = readFileSync(OUT);
const expectedBytes = Buffer.from(LINE, "utf8");
if (!writtenBytes.equals(expectedBytes)) {
  fail(
    `byte mismatch: file holds ${writtenBytes.length} bytes, expected ${expectedBytes.length}`,
  );
}
const writtenText = writtenBytes.toString("utf8");
if (writtenText !== LINE) fail("text mismatch on read-back");

console.log(`wrote ${chars} chars (${expectedBytes.length} bytes) to ${OUT}`);
console.log(LINE);
