import assert from "node:assert/strict";
import test from "node:test";
import { channelOffers } from "../src/data/catalog/channel-offers.js";
import { getCatalogueProduct } from "../src/data/catalog/catalogue-adapter.js";

test("channel offers preserve the shared product identity while changing the door", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  const offers = channelOffers(product);
  assert.deepEqual(offers.map((offer) => offer.id), ["diaspora", "local", "corporate"]);
  assert.equal(offers[0].href, "/products/kwekwe-gold-belt");
  assert.match(offers[1].href, /^https:\/\/wa\.me\//);
  assert.equal(offers[2].href, "/corporate");
  for (const offer of offers) assert.match(`${offer.title} ${offer.detail}`, /Kwekwe|Bulletin|US\$400\.95/);
});

test("local WhatsApp channel quotes the selected edition at its A3 starting price", () => {
  const product = getCatalogueProduct("chegutu-b44");
  const local = channelOffers(product).find((offer) => offer.id === "local");
  assert.match(local.title, /Chegutu.*B44/);
  assert.match(local.detail, /A3 from US\$400\.95/);
  assert.match(decodeURIComponent(local.href), /B44.*US\$400\.95/);
});
