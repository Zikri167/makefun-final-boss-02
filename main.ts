// Name the Final Boss — entry v2
// Writes the chosen boss name to /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const space: string = " ";
const openingFragment: string = "The Ninth";
const closingFragment: string = "Mouth";

const bossName: string = openingFragment + space + closingFragment;

const expectedLength: number = 15;
const byteLength: number = Buffer.byteLength(bossName, "utf8");
if (bossName.length !== expectedLength || byteLength !== expectedLength) {
  throw new Error(
    `Boss name size check failed: chars=${bossName.length}, bytes=${byteLength}, expected ${expectedLength}`,
  );
}
const words: string[] = bossName.split(space);
if (words.length !== 3 || words.some((word: string) => word.length === 0)) {
  throw new Error("Boss name must be exactly three words joined by single spaces");
}
if (bossName !== bossName.trim() || bossName.includes("\n") || bossName.includes("\r")) {
  throw new Error("Boss name must not carry surrounding whitespace or newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bossName, "utf8");
