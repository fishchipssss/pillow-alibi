// The Pillow's Alibi: One Funny Line — make.fun bounty entry.
// Writes the pillow's own excuse for making its owner late to
// entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Put the pillow on the stand properly: "Your Honor" plus the drool
// grudge gives it a tired, put-upon voice instead of a generic excuse.
const entry =
  "Your Honor, he drooled on me for six years — all I did was finally hug back, and suddenly I'm the reason he's late?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
