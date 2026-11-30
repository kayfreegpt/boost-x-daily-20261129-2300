// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry is the posts themselves: up to four posts of our own on X, each one
// quoting or directly replying to a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account (@Musetestqdza), each carrying
// make.fun or @makefunai and one play code in its own words. This program only
// reads POSTS.json, checks it holds 1 to 4 real X post addresses, and writes it
// to the output directory, where the house reads it. Nothing this program
// writes is scored; the reposts, quotes and likes the posts draw on X are.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_ADDRESS = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const entry = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(entry.posts) || entry.posts.length < 1 || entry.posts.length > 4) {
  console.error('POSTS.json must hold 1 to 4 post addresses.');
  process.exit(1);
}
for (const address of entry.posts) {
  if (typeof address !== 'string' || !POST_ADDRESS.test(address)) {
    console.error(`Not a valid X post address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), JSON.stringify(entry, null, 2) + '\n');
console.log(`Wrote ${entry.posts.length} post address(es) to ${join(OUTPUT_DIR, 'POSTS.json')}.`);
