import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I didn't delete production - I promoted staging to the only environment; the backup faithfully replicated every delete in real time.";

if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be a single line.');
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 140) {
  throw new Error('Entry must contain 1 to 140 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
