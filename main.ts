import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pillow's alibi: it did not just delay Nina, it took her job's morning shift.
const line =
  "I rolled onto Nina's phone at 6:20, answered her boss with my corner, and bought us 40 minutes; she arrived late, I arrived employed. New boss.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
