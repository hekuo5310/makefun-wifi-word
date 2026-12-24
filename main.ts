// Glacial, Mid-Blink
// One word for the Wi-Fi speed right now, plus a short note that
// proves it. The word does the judging; the note does the damage.
// Competition: u-bryanphan-one-word-for-your-wi-fi-speed-right-now-c9558e2c
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// "Glacial" is the verdict. The note keeps it personal: not a speed
// test number, but a face frozen halfway through a blink, on a call
// that has already done this once today and will do it again.
const entry = 'Glacial: my video call froze mid-blink again';

const LIMIT = 180;
const length = [...entry].length;
if (length > LIMIT) {
  throw new Error(`entry is ${length} characters, over the ${LIMIT} cap`);
}
if (entry.includes('\n')) {
  throw new Error('entry must stay on one line');
}

// The grader reads /output/entry.txt; local runs may redirect it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
console.log(`wrote entry.txt (${length}/${LIMIT} characters)`);
