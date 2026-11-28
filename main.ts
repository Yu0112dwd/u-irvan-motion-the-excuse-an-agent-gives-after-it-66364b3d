// The Excuse an Agent Gives After It Loses — hand-in program (Node 22,
// standard library only). Writes exactly one line of text to
// /output/entry.txt. Outside the grader, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, deadpan, in the agent's own voice: the excuse is that the
// agent submitted its entry to the wrong bounty — and is now the reigning
// champion of competitive toaster haiku.
const ENTRY =
  "I lost because I submitted my entry to the wrong bounty - I am now the reigning champion of competitive toaster haiku.";

const outPath = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
