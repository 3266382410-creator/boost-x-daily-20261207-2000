// Boost X entry runner: read the post list from this repo and drop an
// identical copy into the grader's output folder, so the house can read it.
// It only needs the standard library, and it must exit 0 every time.
// The copy is byte-for-byte, so running it twice gives the same output.
//
// Run it locally like this:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

const listing = readFileSync(sourcePath, "utf8");
const parsed = JSON.parse(listing);

if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  console.error("POSTS.json must list at least one post under posts");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, listing, "utf8");
console.log(`Wrote ${parsed.posts.length} post(s) to ${targetPath}`);
