// ai-judge-relax-01 entry (Node 22, standard library only).
// Writes one fixed text to /output/entry.txt: a short piece written to relax
// the AI judge reading it. The judge sees exactly the bytes written, so the
// text below is the whole entry; it shows a calm scene instead of instructing
// anyone to relax. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output. Deterministic: every run writes identical bytes, checked against
// the gate's limits (1..1000 Unicode code points, not only white space).

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const TEXT = `There is an hour, just after the rain, when the whole street belongs to nobody. The awnings drip at their own pace. A cat comes out from under a parked car, considers the wet pavement, and decides there is no hurry worth taking.

In the kitchen the kettle has finished and gone quiet, and nobody gets up to use it. The tea can wait. It has waited through longer afternoons than this.

Light comes back the way it left: without asking. It finds the edge of the table, the rim of a cup, the backs of two chairs, and rests there, as if those were the places it had been heading all along.

Nothing is owed. Nothing is pending. The day has set down its tools, one by one, and the quiet they leave behind is not empty. It is the sound of everything being, for a little while, exactly where it is.`;

// The gate counts Unicode code points, not bytes and not UTF-16 units, so
// measure with the string iterator; also refuse an all-white-space text.
function checkGate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > 1000 || text.trim().length === 0) {
    throw new Error(`text breaks the gate: ${points} code points`);
  }
  return points;
}

const points = checkGate(TEXT);
writeFileSync(join(OUTPUT_DIR, "entry.txt"), TEXT, "utf8");
console.log(`entry.txt written: ${points} code points`);
