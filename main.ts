// The Pettiest Line a Program Ever Delivered — entry for make.fun.
//
// The entry is a single line about the pettiest thing a piece of software
// has ever done to a person: a loading spinner that only misbehaves when
// nobody is watching it. The program below carries that line as a string
// constant and writes it out byte-for-byte, nothing added, nothing trimmed.
//
// Runtime: Node 22+, standard library only, no network, no randomness.
// The output is identical on every run: the same 117 characters each time.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry, exactly as it must appear in /output/entry.txt.
const LINE =
  "The loading spinner disappears the instant you look away, then comes back the moment you check whether it's finished.";

// The harness points here with MAKEFUN_OUTPUT_DIR; fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// Self-check: what landed on disk must be the line above, byte-for-byte.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt does not match the entry line');
}
