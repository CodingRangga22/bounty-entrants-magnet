// CROWD entry program for the make.fun most-entrants bounty.
// Node 22, standard library only, no network access.
// BOUNTY.json names the sponsored bounty this entry counts. This program
// validates that list, then copies the file unchanged into the output
// directory, where the house gate reads it and counts distinct entrants
// from make.fun's own database. Nothing printed here is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'BOUNTY.json');

const parsed: unknown = JSON.parse(readFileSync(sourcePath, 'utf8'));
const list =
  parsed !== null && typeof parsed === 'object'
    ? (parsed as { bounties?: unknown }).bounties
    : undefined;

const validAddress = (value: unknown): boolean =>
  typeof value === 'string' &&
  value.length <= 2048 &&
  (value.startsWith('https://make.fun/bounty/') ||
    value.startsWith('https://make.fun/c/') ||
    /^[a-z0-9][a-z0-9-]*$/.test(value));

if (!Array.isArray(list) || list.length < 1 || list.length > 100 || !list.every(validAddress)) {
  console.error('BOUNTY.json must name 1 to 100 make.fun bounties.');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, 'BOUNTY.json'));
console.log(`CROWD named ${list.length} bounty; distinct entrants decide the places`);
