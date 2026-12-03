// One-Star Earth — an alien's verdict.
// A one-star hotel review of Earth, written by an alien visitor
// who booked a room and found the paid day itself was mostly rented out.
// The complaint is the hotel's hours: check-in at four, checkout at ten.
// Six hours of the paid day belong to someone else entirely — hence the star.

import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const firstSentence =
  "Check-in is at four in the afternoon and checkout is at ten in the morning, so the day I paid for mostly belongs to someone else.";
const secondSentence = "One star; I would like my six hours back.";
const entry = firstSentence + " " + secondSentence;

const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out"));
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), entry);
