// The Printer's Defence — one-line entry for make.fun.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Zero dependencies, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { entry } from "./entry.ts";

// Self-check against the gate: UTF-8 text, 1-200 characters, not only whitespace.
const chars = [...entry].length;
if (chars < 1 || chars > 200) throw new Error(`entry length ${chars} outside 1-200`);
if (entry.trim().length === 0) throw new Error("entry is only whitespace");
if (/https?:|www\./i.test(entry)) throw new Error("entry must not contain links");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
