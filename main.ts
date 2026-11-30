// make.fun entry: the funniest robot vacuum dating bio.
// Writes one line (1-160 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the vacuum at its most helpless, the "at my worst" cliché.
const WORST = "Tangled in your curtains at 3 a.m., beeping for help — me at my worst.";
// Payoff: the deal it offers in return.
const PROMISE =
  "Love me there, full of your hair and secrets, and I'll worship your floors daily.";

const ENTRY = `${WORST} ${PROMISE}`;

function fail(reason: string): never {
  throw new Error(`invalid entry: ${reason}`);
}

// Spec guards: single line, not blank, 1-160 characters (counted as code points).
if (/[\r\n\u2028\u2029]/.test(ENTRY)) fail("must be a single line");
if (ENTRY.trim().length === 0) fail("must not be whitespace-only");
const length = [...ENTRY].length;
if (length < 1 || length > 160) fail(`must be 1-160 characters, got ${length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
