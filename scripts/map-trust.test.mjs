import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";
import { mapTrustFor } from "../src/data/catalog/map-trust.js";
import { productSchema } from "../src/data/catalog/seo-content.js";
test("every public map has distinct metadata, asset and answer-first facts", () => {
  const products = getCatalogueProducts();
  const titles = new Set(), descriptions = new Set(), assets = new Set(), skus = new Set();
  for (const product of products) {
    const facts = mapTrustFor(product);
    for (const [set, value] of [[titles, facts.title], [descriptions, facts.description], [assets, facts.asset], [skus, productSchema(product).sku]]) {
      assert.ok(!set.has(value), value); set.add(value);
    }
    assert.ok(facts.title.includes(product.bulletinId));
    assert.ok(facts.answer.includes(product.bulletinId));
    assert.equal(facts.faqs.length, 4);
    assert.equal(product.mediaAssets.length, 4);
    assert.equal(product.thumbnail, `/products/identity/${product.slug}/cover.svg`);
    for (const asset of product.mediaAssets.filter(item => item.kind !== "illustrative")) {
      const svg = readFileSync(new URL("../public" + asset.url, import.meta.url), "utf8");
      assert.ok(svg.includes(product.bulletinId));
    }
    const svg = readFileSync(new URL("../public" + facts.asset, import.meta.url), "utf8");
    assert.ok(svg.includes(product.bulletinId));
    assert.match(svg, /Not a geological certificate/);
    assert.equal(Boolean(productSchema(product).offers), Number.isFinite(product.priceUsd));
    if (!Number.isFinite(product.priceUsd)) assert.equal(facts.price, "Price on request");
  }
  assert.equal(assets.size, products.length);
});
