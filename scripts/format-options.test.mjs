import assert from "node:assert/strict";
import test from "node:test";
import { getCatalogueProduct } from "../src/data/catalog/catalogue-adapter.js";
import { formatOptionsForProduct } from "../src/data/catalog/format-options.js";

test("format selector exposes three options with only the verified current format orderable", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  const formats = formatOptionsForProduct(product);
  assert.deepEqual(formats.map(({ id }) => id), ["plate", "slab", "section"]);
  assert.equal(formats.filter((format) => format.orderable).length, 1);
  assert.equal(formats.find((format) => format.id === "section").priceLabel, "From US$400.95");
  assert.equal(formats.find((format) => format.id === "section").orderable, true);
  assert.equal(formats.find((format) => format.id === "plate").priceLabel, "US$1,950.95");
  assert.equal(formats.find((format) => format.id === "plate").orderable, false);
  assert.equal(formats.find((format) => format.id === "slab").priceLabel, "US$780.95");
  assert.equal(formats.find((format) => format.id === "slab").orderable, false);
});
