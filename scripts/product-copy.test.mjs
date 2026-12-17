import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogueProduct, getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";
import { productCopyFor } from "../src/data/catalog/product-copy.js";

test("Kwekwe copy is record-specific, source-cited, and uses the campaign price", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  const copy = productCopyFor(product);
  assert.match(copy.heroHeadline, /Kwekwe/);
  assert.match(copy.heroLede, /Kwekwe/);
  assert.match(copy.metaLine, /B20/);
  assert.match(copy.whatsappText, /US\$400/);
  assert.match(copy.imageDisclosure, /illustrative product mockup/i);
});

test("record-driven copy differs by theme while every product keeps area and bulletin", () => {
  const products = getCatalogueProducts();
  const copyById = products.map((product) => [product, productCopyFor(product)]);
  assert.ok(new Set(copyById.map(([, copy]) => copy.whatItShows)).size > 1);
  for (const [product, copy] of copyById) {
    assert.ok(copy.heroHeadline.includes(product.area), product._id);
    assert.ok(copy.metaLine.includes(product.bulletinId), product._id);
    assert.ok(copy.sourceNote.includes(product.bulletinId), product._id);
  }
});

test("every edition keeps its source and explains the physical map without unverified claims", () => {
  for (const product of getCatalogueProducts()) {
    const copy = productCopyFor(product);
    assert.match(copy.whatYouReceive, /A3/);
    assert.ok(copy.whatYouReceive.includes(product.bulletinId), product.slug);
    assert.match(copy.whatYouReceive, /before paying/);
    assert.doesNotMatch(copy.heroLede, /guaranteed|reserves|proven gold|certified/i);
  }
});
