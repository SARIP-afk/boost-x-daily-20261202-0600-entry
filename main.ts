// Entry for make.fun's boost-x-daily-20261202-0600 bounty (Node 22, standard library
// only): it copies POSTS.json from the repository root to /output/POSTS.json and
// exits 0, which is all the program has to do. The entry is the posts themselves:
// four posts of our own on X (@xSyarif12), each quoting a different one of
// make.fun's newest posts on x.com/makefunai, each carrying make.fun / @makefunai
// and our play code makefun-helium-steeple-egret in its own words, with the
// @makefunai post each one answers liked from the same account. The house reads
// POSTS.json from the repository, and the posts' reposts, quotes and likes from X.
// Nothing this program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
