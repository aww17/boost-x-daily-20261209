// Entry runner for the Dec 9 make.fun boost round (Node 22, standard library only).
// The entry is the four X posts named in POSTS.json; this program only checks
// that list is well formed and hands the same bytes to the grader's output
// folder. It uses no network, no clock, and nothing outside the repository.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as unknown;

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

const posts = (data as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`expected 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

const seen = new Set<string>();
const handles = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[0-9]+$/.test(entry)) {
    console.error(`not a valid X post address: ${String(entry)}`);
    process.exit(1);
  }
  if (seen.has(entry)) {
    console.error(`duplicate post address: ${entry}`);
    process.exit(1);
  }
  seen.add(entry);
  handles.add(entry.split('/')[3]);
}
if (handles.size !== 1) {
  console.error(`all posts must come from one X account, found ${handles.size}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`checked ${posts.length} post addresses, wrote POSTS.json`);
