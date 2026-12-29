// Entry program for the Boost X daily round of 29 December 2026.
// Reads POSTS.json beside this file and copies it into the output
// directory so the house can read the list of entry posts.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const manifestPath = join(botDir, "POSTS.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
if (!Array.isArray(manifest.posts) || manifest.posts.length === 0) {
  throw new Error("POSTS.json must hold a non-empty posts list");
}
for (const post of manifest.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`unexpected post address: ${post}`);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(manifestPath, join(outDir, "POSTS.json"));
console.log(`wrote ${manifest.posts.length} post(s) to ${join(outDir, "POSTS.json")}`);
