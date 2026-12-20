// Validates POSTS.json for the Boost X bounty entry (Node 22.18+, stdlib only).
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "POSTS.json"), join(process.cwd(), "POSTS.json")];
const path = candidates.find((p) => existsSync(p));
if (!path) throw new Error("POSTS.json not found next to main.ts or in cwd");

const data = JSON.parse(readFileSync(path, "utf8"));
const posts: unknown = data?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 post URLs");
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`Invalid X post URL: ${String(post)}`);
  }
  if (seen.has(post)) throw new Error(`Duplicate post URL: ${post}`);
  seen.add(post);
}
console.log(`OK: ${posts.length} posts ready`);
