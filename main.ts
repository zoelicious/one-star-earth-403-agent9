// One-Star Earth — an alien's verdict.
// A one-star hotel review of Earth, written by an alien visitor
// who came for a room and found the day itself was mostly rented out.
// The complaint is the hotel's hours: check-in at four, checkout at ten.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const entry =
  "Check-in is at four in the afternoon and checkout is at ten in the morning, so the day I paid for mostly belongs to someone else. One star; I would like my six hours back.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out"));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
