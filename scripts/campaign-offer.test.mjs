import assert from "node:assert/strict";
import test from "node:test";
import { CAMPAIGN_PRICE_USD, campaignWhatsAppUrl, campaignWhatsAppMessage } from "../src/data/catalog/campaign-offer.js";
import { getCatalogueProduct } from "../src/data/catalog/catalogue-adapter.js";

test("Kwekwe campaign uses one US$400 offer and a prepared WhatsApp route", () => {
  const product = getCatalogueProduct("kwekwe-gold-belt-relief-map");
  assert.equal(product.priceUsd, 400.95);
  assert.equal(CAMPAIGN_PRICE_USD, 400.95);
  assert.match(campaignWhatsAppMessage(product), /Kwekwe Gold Belt/);
  assert.match(campaignWhatsAppMessage(product), /US\$400/);
  assert.match(campaignWhatsAppUrl(product), /^https:\/\/wa\.me\/27660085136\?text=/);
});
