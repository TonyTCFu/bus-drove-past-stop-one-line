import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-sentence excuse from the bus itself: the wave looked like yesterday's taxi wave.
const entry =
  "Sorry, your wave looked like the one you gave the taxi at 7:41 yesterday, so I assumed we were still just friends.";

if (entry.length > 160) {
  throw new Error(`entry too long: ${entry.length} > 160`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`length: ${entry.length}`);
