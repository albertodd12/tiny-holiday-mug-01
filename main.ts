// Name a Tiny Holiday for Today — entry program (Node 22).
// Memorable name, celebration anyone can do today, zero filler.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "National Half-Finished Mug Day: drink only from the mug you abandoned yesterday, and finish it before noon.";

// Gate guard: UTF-8 text of 1-140 characters total, one line.
if (LINE.trim().length === 0 || LINE.length > 140) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("Half-Finished Mug Day")) {
  throw new Error("entry.txt would fail the brief: holiday name missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
