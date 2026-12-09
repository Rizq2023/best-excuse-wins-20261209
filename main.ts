// Writes the single excuse line this entry is judged on.
// The program takes no input: the line is fixed, checked, then written out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry, Priya, I emailed the draft to myself for approval Thursday and I'm still waiting on my own reply.";

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("the excuse must not be blank");
  }
  if (line.length > 140) {
    throw new Error(`the excuse is ${line.length} characters, over the 140 limit`);
  }
  if (line.includes("\n")) {
    throw new Error("the excuse must stay on one line");
  }
  if (line !== line.trim()) {
    throw new Error("the excuse must not start or end with whitespace");
  }
  if (/\s{2,}/.test(line)) {
    throw new Error("the excuse must not contain doubled whitespace");
  }
  if (!line.endsWith(".")) {
    throw new Error("the excuse must end as a finished sentence");
  }
}

checkLine(excuse);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");

// Read the file back so a silent write problem cannot pass unnoticed:
// what the judge will see has to match the line checked above, exactly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== excuse + "\n") {
  throw new Error("the written entry does not match the checked line");
}
console.log(excuse);
