import assert from "node:assert/strict";
import test from "node:test";
import {
  getCatalogueProduct,
  getCatalogueProducts,
  getRelatedCatalogueProducts,
  resolveCatalogueRequest,
  searchCatalogue,
} from "../src/data/catalog/catalogue-adapter.js";

test("catalogue exposes multiple map products with Kwekwe as the only priced item", () => {
  const products = getCatalogueProducts();
  assert.ok(products.length >= 6);
  assert.equal(products.find((product) => product.slug === "kwekwe-gold-belt").price, 400);
  assert.equal(products.filter((product) => Number.isFinite(product.priceUsd)).length, 1);
  assert.equal(products.some((product) => /bulletin|report|chemical|palaeontology/i.test(product.title)), false);
});

test("catalogue lookup, search and related products use local data", () => {
  const kwekwe = getCatalogueProduct("b20-kwekwe");
  assert.equal(kwekwe.title, "Kwekwe Gold Belt");
  assert.equal(searchCatalogue("shamva")[0].title, "Shamva and Mazowe");
  assert.equal(getRelatedCatalogueProducts("b20-kwekwe").length, 4);
  assert.equal(resolveCatalogueRequest("catalogue/product/b20-kwekwe").title, "Kwekwe Gold Belt");
  assert.equal(resolveCatalogueRequest("catalogue/all").data.length, getCatalogueProducts().length);
  assert.equal(resolveCatalogueRequest("catalogue/collections").result.length > 0, true);
});
