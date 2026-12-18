import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { setTimeout as pause } from "node:timers/promises";

// Only inspect the public, immutable Pages preview that belongs to this SHA.
const { GITHUB_REPOSITORY, GITHUB_SHA } = process.env;
assert.match(GITHUB_SHA || "", /^[a-f0-9]{40}$/);
let origin;
for (let attempt = 0; attempt < 24; attempt++) {
  const checks = JSON.parse(execFileSync("gh", ["api", `repos/${GITHUB_REPOSITORY}/commits/${GITHUB_SHA}/check-runs`], { encoding: "utf8" }));
  const pages = checks.check_runs.find(check => check.name === "Cloudflare Pages" && check.head_sha === GITHUB_SHA);
  if (pages?.status === "completed") {
    assert.equal(pages.conclusion, "success");
    origin = pages.output.summary.match(/https:\/\/[a-f0-9]{8}\.zmi-relief-maps\.pages\.dev\b/)?.[0];
    break;
  }
  await pause(5000);
}
assert.ok(origin, "No successful Cloudflare preview URL found for this commit");
const routes = [
  ["/", "Feel its depth."],
  ["/shop", "Explore the collection."],
  ["/products/kwekwe-gold-belt", "US$400.95"],
  ["/products/great-dyke", "Price on request"],
  ["/corporate", "Request a corporate quote"],
  ["/sources/b20", "Kwekwe Gold Belt"],
  ["/sitemap.xml", "/products/kwekwe-gold-belt</loc>"],
];
for (const [path, marker] of routes) {
  const response = await fetch(origin + path, { redirect: "error", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, path);
  const body = await response.text();
  assert.ok(body.includes(marker), "Wrong content at " + path);
  if (path !== "/sitemap.xml") {
    assert.ok(body.includes('rel="canonical" href="https://shop.miningintelligence.co.zw' + path + '"'), "Canonical mismatch at " + path);
  }
  console.log("Verified", origin + path);
}
