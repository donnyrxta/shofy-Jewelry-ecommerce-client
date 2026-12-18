import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { setTimeout as pause } from "node:timers/promises";
import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";
import { priceLabel } from "../src/data/catalog/pricing.js";

const { GITHUB_REPOSITORY, GITHUB_SHA, GITHUB_REF_NAME } = process.env;
assert.match(GITHUB_SHA || "", /^[a-f0-9]{40}$/);
const live = "https://shop.miningintelligence.co.zw";
const project = "https://zmi-relief-maps.pages.dev";
const production = GITHUB_REF_NAME === "zmi-relief-maps";
const products = getCatalogueProducts();
const build = html => html.match(/"buildId":"([A-Za-z0-9_-]+)"/)?.[1];
const urlPattern = /https:\/\/[a-f0-9]{8}\.zmi-relief-maps\.pages\.dev\b/;
const checksFor = ref => JSON.parse(execFileSync("gh", ["api", `repos/${GITHUB_REPOSITORY}/commits/${ref}/check-runs`], { encoding: "utf8" }))
  .check_runs.filter(check => check.name === "Cloudflare Pages");

async function read(url) {
  const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000), headers: { "Cache-Control":"no-cache" } });
  assert.equal(res.status, 200, url);
  return res.text();
}

let origin;
for (let attempt = 0; attempt < 40; attempt++) {
  const checks = checksFor(GITHUB_SHA).filter(c => c.head_sha === GITHUB_SHA);
  const pages = checks.find(c => !production || !c.output?.summary?.includes("Branch Preview URL:"));
  if (pages?.status === "completed") {
    assert.equal(pages.conclusion, "success");
    origin = pages.output.summary.match(urlPattern)?.[0];
    break;
  }
  await pause(5000);
}
assert.ok(origin, "No successful Pages deployment found for this commit");

const routes = [
  ["/", "Feel its depth."],
  ["/shop", "Explore the collection."],
  ["/products/kwekwe-gold-belt", "US$400.95"],
  ["/products/great-dyke", "US$400.95"],
  ["/corporate", "Request a corporate quote"],
  ["/sources/b20", "Kwekwe Gold Belt"],
  ["/sitemap.xml", "/products/kwekwe-gold-belt</loc>"],
];

async function verify(host) {
  let home;
  for (const [path, marker] of routes) {
    const html = await read(host + path);
    if (path === "/") home = html;
    assert.ok(html.includes(marker), "Wrong content at " + path);
    if (path !== "/sitemap.xml") {
      assert.ok(html.includes('rel="canonical" href="' + live + path + '"'), "Canonical mismatch at " + path);
      const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] || "";
      assert.ok(main.includes("From US$400.95"), "Missing starting price at " + path);
      assert.doesNotMatch(main, /Price on request/i);
      if (!path.startsWith("/sources/")) {
        assert.ok(main.includes("US$780.95") && main.includes("US$1,950.95"), "Incomplete format comparison at " + path);
      }
      if (path === "/shop") {
        for (const product of products) {
          const card = main.split('href="/products/' + product.slug + '"')[1]?.split("</a>")[0];
          assert.ok(card?.includes(priceLabel(product)), "Missing card price for " + product.slug);
        }
        console.log("Checked", products.length, "individual shop card prices at", host);
      }
    }
    console.log("Verified", host + path);
  }
  return build(home);
}

const candidate = await verify(origin);
assert.ok(candidate);
console.log("Candidate build", candidate);
if (production) {
  for (let i = 0; i < 18; i++) {
    try {
      if (build(await read(live + "/")) === candidate) break;
    } catch (error) { console.log("Waiting for the shop", error.message); }
    await pause(5000);
  }
  assert.equal(await verify(live), candidate, "Shop is serving a different build");
  console.log("Verified production build", candidate);
} else {
  // Identify the deployment actually serving the custom hostname before promotion.
  for (const host of [live, project]) {
    try { console.log("Current build", host, build(await read(host + "/"))); }
    catch (error) { console.log("Current build unavailable", host, error.message); }
  }
  for (const branch of ["main", "zmi-relief-maps"]) {
    try {
      const check = checksFor(branch).find(c => c.conclusion === "success");
      const deployed = check?.output.summary.match(urlPattern)?.[0];
      if (deployed) console.log("Branch build", branch, check.head_sha, build(await read(deployed + "/")));
    } catch (error) { console.log("Branch build unavailable", branch, error.message); }
  }
}
