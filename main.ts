// Last Text at One Percent — program/v1 entry.
// Writes exactly one text message to $MAKEFUN_OUTPUT_DIR (fallback /output)/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The message itself: the final text a phone sends at one percent battery,
// in the phone's own voice. Plain string literal, deterministic.
const LINE =
  "Your 6am alarm is set. I won't be here to snooze it four times. That was always me. Go gently.";

// Gate mirror: the sealed scorer wants UTF-8 text of 1..200 characters, not
// only white space. Refuse anything that would come back invalid.
const chars = [...LINE].length;
const bytes = Buffer.byteLength(LINE, "utf8");
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters; the gate allows 1..200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is empty or only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(`entry.txt written: ${chars} chars, ${bytes} bytes`);
