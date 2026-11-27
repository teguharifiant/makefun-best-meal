// The Best Meal You Ever Had — entry program.
// Writes one sentence (at most 200 characters) about the best meal the
// entrant ever had to /output/entry.txt. Deterministic, no network, no
// dependencies; runs on Node 22 with TypeScript stripping.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "On Lebaran morning, cross-legged on my grandmother's floor, I ate opor ayam so rich the coconut gravy dripped down my chin while my cousins fought over the last drumstick.";

// Guard: the entry must stay inside the 1–200 character window the
// competition asks for, so a future edit cannot silently break the rules.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1–200 characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");
