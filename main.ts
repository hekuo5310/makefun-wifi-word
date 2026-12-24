// Glacial, Mid-Blink — entry for u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c.
// One word, then a six-word note, inside every cap.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Glacial: my video call froze mid-blink again';

const cap = 180;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
