// office-joke-open: writes one single-line office joke to /output/entry.txt.
// Node standard library only; runs as-is on Node 22.18+.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "My out-of-office reply answers email faster than I do, with better " +
  "boundaries and warmer sign-offs. As of Monday, it has my job.";

const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_PATH = "entry.txt";

// The gate accepts UTF-8 text of 1 to 200 characters, not only whitespace.
// Check the joke against it here so a bad edit fails loudly at build time
// instead of silently scoring zero.
function assertGateValid(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be blank");
  }
  if (text.length > 200) {
    throw new Error(`joke is ${text.length} chars; the cap is 200`);
  }
}

function writeEntry(): void {
  assertGateValid(JOKE);
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, JOKE, "utf8");
    console.log(`wrote ${JOKE.length} chars to ${OUTPUT_PATH}`);
  } catch {
    // /output is not writable in this environment; keep a local copy instead.
    writeFileSync(FALLBACK_PATH, JOKE, "utf8");
    console.log(`wrote ${JOKE.length} chars to ${FALLBACK_PATH} (fallback)`);
  }
}

writeEntry();
