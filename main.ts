// Cardboard Pizza, Again
// (u-bryanphan-smoke-detector-restaurant-review-39152b5f)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) one-line restaurant review
// in the kitchen smoke detector's voice about a dinner cooked
// into disaster, (2) a real laugh fast, from the first words,
// (3) a vivid picture of the kitchen scene or ruined meal,
// (4) universally relatable, (5) crisp and specific, no filler
// or restated joke. Gate: 1-180 characters, one line.
//
// Design (makefun-winning-patterns §0/§1): blind round, titles
// only — the 752-entry field clusters on star verdicts and
// screaming ("one star" in 137 titles, "scream" in 76), so the
// verdict here is the dish itself (§1.12): "Cardboard pizza,
// again" lands in three words and implies a history. The frozen
// pizza baked on its own box is the recognisable kitchen image;
// nine minutes and two slices are the load-bearing numbers
// (§1.3); the close is a new fact (§1.4) — he eats under the
// alarm, fanning the detector with the box that caused it.
// Anti-rigidity deviation (§6): no stars, no em-dash twist, no
// salutation or signature; one flowing review sentence.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VERDICT = "Cardboard pizza, again:";
const SCENE =
  "he baked the frozen pizza on its own box, so I screamed for nine minutes while he ate two slices under me, fanning me with the box.";

const LINE = `${VERDICT} ${SCENE}`;

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-180`);
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
if (LINE.startsWith('"') || LINE.endsWith('"')) {
  throw new Error("line must not be wrapped in quotes");
}
// Revision 1: verdict guard — the dish-as-verdict opener is the
// fast laugh (judge criterion 2) and the break from the field's
// star-rating cluster; refuse to ship if a future edit swaps in
// a generic "one star" opener or drops the implied history.
if (!LINE.startsWith("Cardboard pizza, again:")) {
  throw new Error("verdict must open with the cardboard pizza, again");
}
// Revision 2: scene and close guards — the box baked under the
// pizza, the nine minutes, and the two slices are the specific
// evidence, and fanning the detector with that same box is the
// new fact the line ends on (§1.4); without any of them this
// collapses into a generic burnt-dinner complaint.
if (!SCENE.includes("on its own box") || !SCENE.includes("nine minutes")) {
  throw new Error("scene must keep the box under the pizza and nine minutes");
}
if (!SCENE.includes("two slices under me")) {
  throw new Error("scene must keep him eating two slices under the alarm");
}
if (!LINE.endsWith("fanning me with the box.")) {
  throw new Error("close must keep the box reused as the fan");
}
if (!SCENE.includes("I screamed")) {
  throw new Error("review must stay in the detector's first-person voice");
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
