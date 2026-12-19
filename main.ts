// Your Wi-Fi Router Finally Confesses — make.fun entry.
// The router admits the timing is deliberate: it drops exactly when the
// boss says "one last question", the moment everyone secretly wants the
// call to end. The confession reframes a glitch as solidarity — even
// routers need boundaries. One line, one sentence, kept short.
// Written to /output/entry.txt (or $ENTRY_OUT locally).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I don't die randomly—I wait until your boss says 'one last question,' because even routers need boundaries.";

const MAX_CHARS = 160;
const REQUIRED = ["boss", "routers"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/[.!?]$/.test(text.trim())) throw new Error("entry must end a sentence");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

function checkConfessionShape(text: string): void {
  const beats = ["don't die randomly", "one last question", "even routers need boundaries"];
  let cursor = -1;
  for (const beat of beats) {
    const at = text.indexOf(beat);
    if (at < 0) throw new Error(`missing confession beat "${beat}"`);
    if (at <= cursor) throw new Error(`confession beat "${beat}" is out of order`);
    cursor = at;
  }
  if (!text.endsWith("boundaries.")) throw new Error("the boundaries punchline must close the line");
}

validate(ENTRY);
checkConfessionShape(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
