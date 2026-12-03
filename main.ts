// One-Star Earth — "window" (3/3)
// An alien visitor rates Earth one star out of five.
// The complaint: the window does not open, which is described as a
// feature, and the feature is called fresh air.
// The verdict is deadpan: no shouting, no exclamation, just one star.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here);
const rawOut = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
const outDir = resolve(rawOut);
const entry =
  "The window does not open, which is described as a feature, and the feature is called fresh air. One star; the air in here is older than the building.";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
