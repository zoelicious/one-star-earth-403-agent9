// One-Star Earth — an alien's verdict.
// A one-star hotel review of Earth, written by an alien visitor
// who came for the food and left hungry and overcharged.
// The complaint is the hotel's food: portions the size of a fingertip.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const entry =
  "Dinner was a thimble of food on a plate the size of a landing pad, billed like a feast. One star; I left hungry and overcharged.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
