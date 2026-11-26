// Monday, Reviewed in One Line — u-zeroxfive-monday-reviewed-in-one-line-e55de3c1
// Writes the entry (one line, no trailing newline) to /output/entry.txt,
// or to $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (local runs).
// Self-checks the gate before writing: 1–200 chars, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday's standup: Priya asked what I did this weekend, I said 'nothing', and Jira auto-logged it as a 40-hour ticket called Nothing.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`Gate fail: entry is ${chars} chars (must be 1-200, non-blank).`);
}
if (LINE.includes("\n")) {
  throw new Error("Gate fail: entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
