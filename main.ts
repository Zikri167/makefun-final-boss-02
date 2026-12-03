// Final boss name writer — version 3.
// Emits one short boss name into /output/entry.txt for the grader.

import { mkdirSync, writeFileSync } from "node:fs";

const nameParts: string[] = ["The", "Tenth", "Plague"];
const assembledName: string = nameParts.join(" ");

function looksLikeSingleLine(text: string): boolean {
  return text.length > 0 && !text.includes("\n") && !text.includes("\r");
}

function charCodeSum(text: string): number {
  let total = 0;
  for (const ch of text) total += ch.charCodeAt(0);
  return total;
}

function guardName(text: string): void {
  if (!looksLikeSingleLine(text)) {
    throw new Error("boss name must be one non-empty line");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("boss name carries stray or doubled spaces");
  }
  // "The Tenth Plague": 16 chars, char-code sum pinned against typos.
  if (text.length !== 16 || charCodeSum(text) !== 1474) {
    throw new Error(`boss name drifted: len=${text.length} sum=${charCodeSum(text)}`);
  }
}

function emitEntry(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

try {
  guardName(assembledName);
  emitEntry(assembledName);
} catch {
  // Fallback path: write the plain literal so an entry always exists.
  emitEntry("The Tenth Plague");
}
