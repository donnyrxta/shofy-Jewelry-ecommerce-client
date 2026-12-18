import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  getCatalogueProduct,
  getCatalogueProducts,
  getRelatedCatalogueProducts,
  resolveCatalogueRequest,
  searchCatalogue,
} from "../src/data/catalog/catalogue-adapter.js";

test("catalogue lists only printable maps, with Kwekwe first and an explicit price for every A3 edition", () => {
  const products = getCatalogueProducts();
  assert.equal(products.length, 56);
  assert.equal(products[0].slug, "kwekwe-gold-belt");
  assert.equal(products[0].price, 400.95);
  assert.equal(products.filter((product) => product.priceUsd === 400.95 && product.price === product.priceUsd).length, 56);
  assert.equal(products.some((product) => /bulletin|report|chemical|palaeontology/i.test(product.title)), false);
  for (const product of products) {
    assert.equal(product.productType, "relief-map");
    assert.deepEqual(product.availableSizes, ["A3"]);
    assert.deepEqual(product.reviews, []);
    assert.match(product.bulletinId, /^B\d+$/);
    assert.equal("sourceAssets" in product, false);
  }
});

test("catalogue lookup, search and related products use local data", () => {
  const kwekwe = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  assert.equal(kwekwe.title, "Kwekwe Gold Belt Relief Map");
  assert.equal(searchCatalogue("shamva")[0].title, "Shamva and Mazowe Relief Map");
  assert.ok(searchCatalogue("Matabeleland").length >= 3);
  assert.equal(new Set(getCatalogueProducts().map((product) => product.bulletinId)).size, 56);
  assert.equal(getRelatedCatalogueProducts("kwekwe-gold-belt-relief-map").length, 4);
  assert.equal(resolveCatalogueRequest("catalogue/product/kwekwe-gold-belt-relief-map").title, "Kwekwe Gold Belt Relief Map");
  assert.equal(resolveCatalogueRequest("catalogue/all").data.length, getCatalogueProducts().length);
  assert.equal(resolveCatalogueRequest("catalogue/collections").result.length > 0, true);
});

test("every public product image exists locally and source sheets never enter the public image path", () => {
  for (const product of getCatalogueProducts()) {
    for (const image of product.imageURLs) {
      assert.match(image.url, /^\/products\/(identity|facts|mockups)\//);
      assert.equal(existsSync(path.join(process.cwd(), "public", image.url)), true, `${product.title} is missing ${image.url}`);
    }
  }
  const kwekwe = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  assert.match(kwekwe.img, /^\/products\/identity\/kwekwe-gold-belt\/cover\.svg$/);
  assert.equal(kwekwe.imageURLs.some((image) => /sheet|render|source/i.test(image.url)), false);
  assert.match(kwekwe.renderCaption, /illustrative product mockup/i);
});

test("public catalogue imagery is mockup-only and never publishes source-sheet derivatives", () => {
  for (const product of getCatalogueProducts()) {
    assert.equal(product.imageKind, "illustrative-mockup");
    assert.equal(product.img, `/products/identity/${product.slug}/cover.svg`);
    assert.equal(product.mediaAssets.filter(asset => asset.kind === "illustrative").length, 1);
    assert.equal(product.imageURLs.some((image) => /sheet-1200|source|render/i.test(image.url)), false);
    assert.equal("sourceAssets" in product, false);
    assert.match(product.renderCaption, /illustrative product mockup/i);
  }
});
