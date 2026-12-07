import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogueProduct, getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";

test("flagship display name carries a distinct hook while preserving the place and bulletin metadata", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  assert.equal(product.title, "Kwekwe Gold Belt Relief Map");
  assert.equal(product.displayTitle, "The Kwekwe, Raised");
  assert.match(product.displaySubtitle, /Kwekwe/);
  assert.match(product.displaySubtitle, /B20/);
});

test("every public catalogue product has a display name and an unchanged machine title", () => {
  for (const product of getCatalogueProducts()) {
    assert.ok(product.displayTitle, product._id);
    assert.ok(product.displaySubtitle.includes(product.area), product._id);
    assert.ok(product.displaySubtitle.includes(product.bulletinId), product._id);
    assert.ok(product.title.endsWith("Relief Map"), product._id);
  }
});
