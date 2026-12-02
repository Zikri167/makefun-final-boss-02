// Name the Final Boss — entry writer.
// Writes the chosen final boss name to /output/entry.txt.
// Node 22, standard library only, deterministic and offline.

import { mkdir, writeFile } from "node:fs/promises";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

// The name is assembled from its three words so the spacing and
// capitalisation stay exact: single spaces, no punctuation, no newline.
const NAME_PARTS = ["Throne", "of", "Teeth"] as const;

async function main(): Promise<void> {
  const bossName = NAME_PARTS.join(" ");
  if (bossName.length !== 15) {
    throw new Error(`unexpected name length: ${bossName.length}`);
  }
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_PATH, bossName, "utf8");
}

await main();
