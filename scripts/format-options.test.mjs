import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogueProduct } from "../src/data/catalog/catalogue-adapter.js";
import { formatOptionsForProduct } from "../src/data/catalog/format-options.js";

test("format selector exposes three options with only the verified current format orderable", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  const formats = formatOptionsForProduct(product);
  assert.deepEqual(formats.map(({ id }) => id), ["section", "slab", "plate"]);
  assert.equal(formats.filter((format) => format.orderable).length, 1);
  assert.equal(formats.find((format) => format.id === "section").priceLabel, "From US$400.95");
  assert.equal(formats.find((format) => format.id === "section").orderable, true);
  assert.equal(formats.find((format) => format.id === "plate").priceLabel, "US$1,950.95");
  assert.equal(formats.find((format) => format.id === "plate").orderable, false);
  assert.equal(formats.find((format) => format.id === "slab").priceLabel, "US$780.95");
  assert.equal(formats.find((format) => format.id === "slab").orderable, false);
});

import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";
import { formatEnquiry } from "../src/data/catalog/format-options.js";
import { restoreBasket } from "../src/data/catalog/basket.js";
import { startingSubtotal } from "../src/data/catalog/pricing.js";

test("each map shows three prices with separate enquiry routes for premium formats", () => {
  for (const product of getCatalogueProducts()) {
    const [section, slab, plate] = formatOptionsForProduct(product);
    assert.equal(section.recommended && section.orderable, true);
    assert.equal(section.priceLabel, "From US$400.95");
    for (const guide of [slab, plate]) {
      assert.equal(guide.orderable, false);
      const message = formatEnquiry(guide, product);
      for (const value of [guide.name, guide.priceLabel, product.title, product.bulletinId]) assert.ok(message.includes(value));
      assert.doesNotMatch(message, /400\.95/);
    }
  }
});

test("old quote-only baskets and saved unit prices rehydrate against the current catalogue", () => {
  const input = [
    { _id:"b44-chegutu", priceUsd:null, orderQuantity:2 },
    { slug:"great-dyke", priceUsd:1, orderQuantity:1 },
    { slug:"great-dyke", selectedFormat:"plate", orderQuantity:1 },
    { _id:"unlisted", priceUsd:1, orderQuantity:10 },
    null,
  ];
  const basket = restoreBasket(input);
  assert.equal(basket.length, 2);
  assert.ok(basket.every(p => p.priceUsd === 400.95 && p.selectedFormat === "section"));
  assert.equal(startingSubtotal(basket), 1202.85);
  assert.deepEqual(restoreBasket({}), []);
});

test("individual overrides and unpriced custom work do not silently use the A3 minimum", () => {
  assert.equal(formatOptionsForProduct({ priceUsd: 625 })[0].priceLabel, "From US$625.00");
  assert.equal(formatOptionsForProduct({ priceUsd: null })[0].orderable, false);
});
