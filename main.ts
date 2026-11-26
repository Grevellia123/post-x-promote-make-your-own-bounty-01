// Entry program for make.fun bounty post-x-promote-make-your-own-bounty-01.
// The entry is a single X post; its address is in POST.json next to this
// file. This program copies that file to the output directory so the
// grader can read the post. Node 22, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(repoDir, "POST.json"), "utf-8");
const data = JSON.parse(raw);
if (!data || typeof data.url !== "string") {
  throw new Error("POST.json must be an object with a url string");
}
if (!/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(data.url)) {
  throw new Error("POST.json url is not an X post address: " + data.url);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), raw);
console.log("POST.json copied to " + outDir);
