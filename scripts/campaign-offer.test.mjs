import assert from "node:assert/strict";
import test from "node:test";
import { CAMPAIGN_PRICE_USD, campaignWhatsAppUrl, campaignWhatsAppMessage } from "../src/data/catalog/campaign-offer.js";
import { getCatalogueProduct, getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";

test("Kwekwe campaign uses the standard A3 offer and a prepared WhatsApp route", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  assert.equal(product.priceUsd, 400.95);
  assert.equal(CAMPAIGN_PRICE_USD, 400.95);
  assert.match(campaignWhatsAppMessage(product), /Kwekwe Gold Belt/);
  assert.match(campaignWhatsAppMessage(product), /US\$400/);
  assert.match(campaignWhatsAppUrl(product), /^https:\/\/wa\.me\/27660085136\?text=/);
});

test("enquiry-priced map never inherits the flagship campaign price", () => {
  const product = { ...getCatalogueProduct("chegutu-b44"), priceUsd: null };
  assert.equal(product.priceUsd, null);
  const message = campaignWhatsAppMessage(product);
  assert.match(message, /Chegutu/);
  assert.match(message, /B44/);
  assert.match(message, /quote the price/i);
  assert.doesNotMatch(message, /400\.95/);
  assert.match(decodeURIComponent(campaignWhatsAppUrl(product)), /B44/);
});

test("all catalogue enquiry payloads preserve the actual title, bulletin and price status", () => {
  for (const product of getCatalogueProducts()) {
    const message = campaignWhatsAppMessage(product);
    assert.ok(message.includes(product.title), product.slug);
    assert.ok(message.includes(product.bulletinId), product.slug);
    if (Number.isFinite(product.priceUsd)) assert.ok(message.includes(product.priceUsd.toFixed(2)), product.slug);
    else assert.doesNotMatch(message, /US\$\d/, product.slug);
  }
});
