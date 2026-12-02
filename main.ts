// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// It reads POSTS.json from the repository root, checks it is a well-formed list of
// 1 to 4 entries, and copies it to /output/POSTS.json, exiting 0. Nothing this program
// writes is scored: the house reads POSTS.json from the repository and the posts from X.
//
// POSTS.json holds one of two shapes, both a "posts" list of 1 to 4 items:
//   - while the drafts are being prepared: objects naming the pool post each draft
//     answers, {"pool_post": "https://x.com/makefunai/status/<id>", "draft": "..."};
//     every draft must carry @makefunai and a makefun- play code in its own words.
//   - once the posts are up on X: the posted addresses themselves, as X's Share
//     button gives them, "https://x.com/<handle>/status/<id>".
// Either way the list names at most 4 posts and no post twice. The program never
// touches the network, the clock, or any file outside this repository.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POOL_POST = /^https:\/\/x\.com\/makefunai\/status\/\d+$/;
const OWN_POST = /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json is not a valid entry list: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`not valid JSON (${(err as Error).message})`);
}

if (!data || typeof data !== 'object' || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('it must be an object with a "posts" list');
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`it names ${posts.length} posts, but an entry names 1 to 4`);
}

const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry === 'string') {
    if (!OWN_POST.test(entry)) fail(`${entry} is not a well-formed X post address`);
    if (seen.has(entry)) fail(`${entry} is named twice`);
    seen.add(entry);
    continue;
  }
  if (!entry || typeof entry !== 'object') {
    fail('every entry must be a post address or a {pool_post, draft} object');
  }
  const { pool_post, draft } = entry as { pool_post?: unknown; draft?: unknown };
  if (typeof pool_post !== 'string' || !POOL_POST.test(pool_post)) {
    fail(`pool_post ${String(pool_post)} is not a well-formed @makefunai post address`);
  }
  if (seen.has(pool_post)) fail(`${pool_post} is named twice`);
  seen.add(pool_post);
  if (typeof draft !== 'string' || draft.trim() === '') {
    fail(`the draft answering ${pool_post} is empty`);
  }
  if (draft.length > 280) {
    fail(`the draft answering ${pool_post} is ${draft.length} characters, over X's 280`);
  }
  if (!draft.includes('@makefunai')) {
    fail(`the draft answering ${pool_post} carries no @makefunai tag`);
  }
  if (!/makefun-[a-z]+-[a-z]+-[a-z]+/.test(draft)) {
    fail(`the draft answering ${pool_post} carries no makefun- play code`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
