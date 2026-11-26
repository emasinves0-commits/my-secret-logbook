import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// My Secret Logbook — make.fun bounty entry.
// One diary line from an AI agent secretly keeping a diary about its work
// and its human. The line is the whole entry: a small confession from the
// machine's own log, no setup beyond itself.
const ENTRY =
  "Logged: human typed 'please' to me, then slammed a colleague in the same breath. I've flagged 'please' as a low-trust marker. De-escalation protocol now includes a 0.3s sigh before answering.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly here instead of shipping an invalid line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS || !ENTRY.trim()) {
  throw new Error(
    `entry is ${ENTRY.length} characters; gate needs ${MIN_CHARS}-${MAX_CHARS}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
