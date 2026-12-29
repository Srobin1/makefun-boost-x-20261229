// Lists the quote posts entered in the make.fun Boost X bounty for
// the round of 29 December 2026, read from the POSTS.json manifest.
// Node 22 standard library only, and the script stays offline.

import { readFileSync } from "node:fs";

const manifestPath = new URL("./POSTS.json", import.meta.url);
const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
  posts?: unknown;
};

const listed = Array.isArray(manifest.posts) ? manifest.posts : [];
const quotes = listed.filter(
  (item): item is string => typeof item === "string" && item.length > 0,
);

if (quotes.length === 0) {
  console.error("POSTS.json has no entries yet.");
  process.exit(1);
}

console.log(`make.fun Boost X, 29 Dec 2026 round: ${quotes.length} quote(s)`);
quotes.forEach((quote, position) => {
  console.log(`${position + 1}. ${quote}`);
});
console.log("Round closes 03:00 on 31 Dec 2026, Asia/Bangkok.");
