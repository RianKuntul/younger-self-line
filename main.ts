// One Line to Your Younger Self.
// A single line the writer would send back to his younger self:
// no explanation, no second sentence, one breath.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: a sharper, more specific memory — the hidden report card.
// The turn: the grades were never the problem; the lie was.
const ENTRY =
  "You were right to hide the report card, kid — but the grades never mattered; the lie is what followed you home.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
