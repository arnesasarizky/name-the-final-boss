import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hollow Choir — one original name for a video game's final boss.
// A choir is a multitude speaking with one voice; hollow says something
// vast and wrong is wearing it. Epic aloud, memorable, menacing at scale.
const NAME = "The Hollow Choir";

// The gate refuses anything outside 1–60 characters, so fail loudly
// here instead of writing an entry the judge never sees.
if (NAME.length < 1 || NAME.length > 60 || NAME.trim().length === 0) {
  throw new Error(`boss name must be 1-60 non-blank characters, got ${NAME.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
