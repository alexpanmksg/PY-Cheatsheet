// Runs every cheatsheet example with your local python3 and compares what it
// prints with the `out` written in src/content/sections.js.
// Examples marked `check: false` (random, time, subprocess, input) are skipped.
// Each section runs in its own temporary folder, in order, so File I/O and
// Modules examples can use files made by the example before them.
//
//   npm run check:snippets
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { SECTIONS } from '../src/content/sections.js';

const python = process.platform === 'win32' ? 'python' : 'python3';
let failed = 0;
let checked = 0;

for (const section of SECTIONS) {
  const dir = mkdtempSync(join(tmpdir(), `cs-${section.id}-`));
  for (const ex of section.examples) {
    if (ex.check === false) continue;
    checked++;
    const run = spawnSync(python, ['-c', ex.code], { cwd: dir, encoding: 'utf8', input: ex.stdin ?? '' });
    const got = (run.stdout + run.stderr).replace(/\r\n/g, '\n').replace(/\n$/, '');
    const want = ex.out ?? '';
    if (got !== want) {
      failed++;
      console.log(`✗ ${section.num} ${section.label} / ${ex.title}\n--- expected\n${want}\n--- got\n${got}\n`);
    }
  }
  rmSync(dir, { recursive: true, force: true });
}

console.log(`${checked - failed} of ${checked} examples print what the cheatsheet says.`);
process.exit(failed ? 1 : 0);
