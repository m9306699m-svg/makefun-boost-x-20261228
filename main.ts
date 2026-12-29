// Entry program for the make.fun boost-x-daily bounty round
// boost-x-daily-20261228-2000.
//
// The entry itself is the set of public X posts listed in POSTS.json:
// each one quotes a different recent post from @makefunai, carries the
// play code, and the quoted make.fun post is liked from the same account.
// This program simply reads POSTS.json and prints the entry manifest so
// the submission is self-describing. Standard library only, no network.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

const posts: string[] = Array.isArray(data)
  ? data.filter((x): x is string => typeof x === "string")
  : Array.isArray((data as { posts?: unknown }).posts)
    ? ((data as { posts: unknown[] }).posts.filter(
        (x): x is string => typeof x === "string",
      ) as string[])
    : [];

console.log("make.fun boost-x-daily entry");
console.log(`posts: ${posts.length}`);
for (const url of posts) {
  console.log(`- ${url}`);
}
