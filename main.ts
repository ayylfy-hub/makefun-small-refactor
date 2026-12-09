// Entry: Small Refactor, 214 Files, One Line
// A commit message that admits the blast radius.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verb = "refactor:";
const change = "renamed one variable;";
const fallout = "213 files attended for emotional support";
const entry = `${verb} ${change} ${fallout}`;

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars)`);
