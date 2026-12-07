import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";

const out = path.resolve(process.cwd(), "out");
const routes = ["index.html", "shop.html", "cart.html", "checkout.html", "contact.html", "search.html", "order-request-sent.html", "404.html"];
for (const product of getCatalogueProducts()) routes.push(`product-details/${product._id}.html`);
for (const route of routes) assert.equal(existsSync(path.join(out, route)), true, `missing exported route: ${route}`);
for (const product of getCatalogueProducts()) {
  for (const image of product.imageURLs) {
    const file = path.join(process.cwd(), "public", image.url);
    assert.equal(existsSync(file), true, `missing product image: ${image.url}`);
    assert.equal(existsSync(path.join(out, image.url)), true, `image absent from export: ${image.url}`);
    assert.ok(statSync(file).size < 500_000, `product image is too large: ${image.url}`);
  }
}
const home = readFileSync(path.join(out, "index.html"), "utf8");
assert.match(home, /ZMI Relief Maps/);
assert.match(home, /ZMI_primary_stacked\.svg/);
assert.doesNotMatch(home, /\/products\/maps\/kwekwe-gold-belt\/render\.webp/);
assert.doesNotMatch(home, /\/demo\//i);
console.log(`EXPORT CHECKS PASSED — ${routes.length} routes, ${getCatalogueProducts().length} products`);
