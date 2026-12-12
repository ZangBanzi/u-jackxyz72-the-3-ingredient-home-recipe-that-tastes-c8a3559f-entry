// The 3-Ingredient Home Recipe That Tastes Expensive — make.fun entry.
// Node 22, standard library only, no network and no input.
//
// The program writes exactly one line to entry.txt inside the output
// directory: $MAKEFUN_OUTPUT_DIR when set, --output <dir> when given,
// otherwise /output. Nothing else goes into the file, because the
// sealed gate reads that file as the whole entry and checks that it
// is UTF-8 text of 1 to 160 characters, not only white space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe. Exactly three ingredients are named — eggs, butter and
// Parmesan — and the expensive part is technique, not shopping:
// browning the butter until it smells like hazelnuts, folding the
// cheese in off the heat so it melts without splitting, and serving
// on a warm plate so the soft curds stay custardy. The closing turn
// names the transformation the eater actually tastes.
const LINE =
  'Soft-scramble eggs in butter browned until it smells like ' +
  'hazelnuts, fold in shaved Parmesan off the heat, serve on a ' +
  'warm plate: custard, not breakfast.';

// Length guard, checked before anything is written: the gate accepts
// 1 to 160 characters on one line, so fail loudly here rather than
// produce an entry the checker would reject as invalid. The newline
// test keeps a future edit from quietly turning this into two lines.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes('\n')) {
  throw new Error(
    `entry line is ${LINE.length} characters, outside the 1..160 one-line limit`,
  );
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line with one trailing newline, and echo it to
// stdout so a human running the program by hand sees exactly what
// was entered — no extra decoration in either place.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
