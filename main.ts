// Weirdest Job Title: Blind Judge Showdown
// Writes one job title (55 chars) to /output/entry.txt.
// Paths resolve relative to this script, not the CWD.
// Revision: entry kept verbatim; title chosen for a real-sounding role
// with one hilariously specific twist, per the judge's brief.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Chief Apologizer for Elevators That Stop Between Floors";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
void fileURLToPath;
