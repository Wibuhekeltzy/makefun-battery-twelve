// Battery at 12 Percent: one excuse, three countable offences.
// The joke is a resignation letter: 47 tabs, max brightness and a
// 4K sunset on 1 bar are the workload; the hotspot ask is the
// final straw the battery quits before hearing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 140;
const offences = ["47 tabs", "max brightness", "a 4K sunset on one bar"];
const line =
  `12% was my two-weeks' notice: ${offences[0]}, ${offences[1]}, ` +
  `and ${offences[2]} — I quit before you could ask for hotspot.`;

if (line.length > LIMIT) throw new Error(`line is ${line.length} > ${LIMIT}`);
if (!line.includes("12%")) throw new Error("the 12 percent must be named");
const counted = line.match(/\d+/g) ?? [];
if (counted.length < 3) throw new Error("need at least 3 countable numbers");
// Revision 2: the three offences must stay three distinct counts
// (12 percent, 47 tabs, 4K) so the workload reads at a glance.
if (new Set(counted).size !== counted.length) throw new Error("counts must differ");

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`${line.length}/${LIMIT} chars, numbers: ${counted.join(", ")}`);
console.log(line);
