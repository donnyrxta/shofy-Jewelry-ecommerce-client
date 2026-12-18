import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { searchCatalogue, getCatalogueProducts, getCatalogueProduct } from "../src/data/catalog/catalogue-adapter.js";
import { byCollection, collections, flagship, highlights, priceLabel, usd } from "../src/data/catalog/discovery.js";
import { COMMON_FAQS, faqSchema, productSchema } from "../src/data/catalog/seo-content.js";
import { buildOrderMessage, prepareWhatsAppOrder } from "../src/data/catalog/order-request.js";
import { attribution, messageWithCampaign } from "../src/data/catalog/attribution.js";
import { track, permitted } from "../src/data/catalog/tracking.js";
import { confirmedOutcome } from "./confirmed-outcome.mjs";

const products = getCatalogueProducts();

test("the four labelled catalogue destinations partition all public editions exactly once", () => {
  const groups = collections.map(c => byCollection(products, c.id));
  assert.deepEqual(groups.map(group => group.length), [27, 5, 7, 17]);
  assert.equal(new Set(groups.flat()).size, products.length);
  assert.deepEqual(highlights.map(p => p.bulletinId), ["B20", "B47", "B18"]);
  for (const product of products) {
    assert.equal(getCatalogueProduct(product.slug), product);
    assert.equal(getCatalogueProduct(product._id), product);
    assert.deepEqual(searchCatalogue(product.bulletinId), [product]);
    assert.deepEqual(searchCatalogue(product.area + " bulletin " + product.bulletinId), [product]);
  }
  assert.equal(searchCatalogue("Shamva").length, 2);
  assert.equal(searchCatalogue("B 4")[0].bulletinId, "B4");
  assert.equal(searchCatalogue("no such district").length, 0);
});

test("basket messages, subtotal labels and product schema respect real unit prices and quote-only status", () => {
  for (const p of [...products, { ...flagship, priceUsd: 123.45 }, { ...flagship, priceUsd: null }]) {
    const message = buildOrderMessage({ reference: "test", name: "Test", whatsapp: "1234567", deliveryLocation: "Harare", items: [{ ...p, orderQuantity: 2 }] });
    const schema = productSchema(p);
    assert.ok(message.includes(p.title) && message.includes(p.bulletinId));
    if (Number.isFinite(p.priceUsd)) {
      assert.ok(message.includes(priceLabel(p)));
      assert.equal(schema.offers.price, String(p.priceUsd));
      assert.ok(schema.description.includes(usd(p.priceUsd)));
    } else {
      assert.match(message, /Price to confirm/);
      assert.equal(schema.offers, undefined);
      assert.doesNotMatch(message + priceLabel(p) + JSON.stringify(schema), /400\.95|US\$\d/);
    }
    assert.equal(schema.url, "https://shop.miningintelligence.co.zw/products/" + p.slug);
    assert.equal(schema.aggregateRating, undefined);
    assert.equal(schema.offers?.availability, undefined);
  }
  assert.equal(usd(3 * 400.95), "US$1,202.85");
});

test("the ten public FAQs match the JSON-LD exactly", () => {
  assert.equal(COMMON_FAQS.length, 10);
  assert.deepEqual(faqSchema().mainEntity.map(q => ({ question: q.name, answer: q.acceptedAnswer.text })), COMMON_FAQS);
  assert.ok(COMMON_FAQS.some(q => q.answer.includes(flagship.priceUsd.toFixed(2))));
});

test("campaign attribution survives navigation, omits non-UTM data and replaces an older campaign", () => {
  const session = new Map();
  const store = { getItem: key => session.get(key), setItem: (key, value) => session.set(key, value) };
  const first = attribution("?utm_source=facebook&utm_campaign=gold%20belt&utm_medium=cpc&email=private&fbclid=private", store);
  assert.equal(first, "utm_source=facebook & utm_medium=cpc & utm_campaign=gold belt");
  assert.equal(attribution("?q=B20", store), first);
  assert.ok(messageWithCampaign("Map request", first).endsWith(first));
  assert.equal(attribution("?utm_source=partner", store), "utm_source=partner");
  assert.equal(messageWithCampaign("Map request", "direct"), "Map request");
  assert.doesNotMatch(attribution("?utm_campaign=one%0Atwo", store), /[\r\n]/);
});

test("intent cannot become a sale and no events leave the preview or an opted-out browser", () => {
  assert.equal(permitted(), false);
  const events = [];
  globalThis.window = { location: { hostname: "preview.invalid" }, fbq: (...args) => events.push(args) };
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { value: { getItem: () => "granted" }, configurable: true });
  try {
    track("PageView");
    window.location.hostname = "shop.miningintelligence.co.zw";
    for (const name of ["Lead", "Purchase", "qualified_enquiry", "confirmed_paid_order"]) track(name);
    assert.deepEqual(events, []);
    for (const name of ["PageView", "ViewContent", "Search", "AddToCart", "Contact"]) track(name, flagship);
    assert.equal(events.length, 5);
    localStorage.getItem = () => "denied";
    track("Contact");
    assert.equal(events.length, 5);
  } finally {
    delete globalThis.window;
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else delete globalThis.localStorage;
  }
  const record = { reference: "example", consent: true, evidenceId: "verified", amountUsd: 400.95 };
  assert.equal(confirmedOutcome({ ...record, status: "clicked" }), null);
  assert.equal(confirmedOutcome({ ...record, status: "qualified_enquiry" }).event_name, "Lead");
  assert.equal(confirmedOutcome({ ...record, status: "confirmed_paid_order", evidenceId: "" }), null);
  assert.equal(confirmedOutcome({ ...record, status: "confirmed_paid_order", consent: false }), null);
  assert.equal(confirmedOutcome({ ...record, status: "confirmed_paid_order" }).event_name, "Purchase");
});

test("all editorial studies exist in the supplied library and are separate from product evidence", () => {
  const source = readFileSync("src/components/relief/ReliefStudies.jsx", "utf8");
  for (const [, name] of source.matchAll(/^  "([\w-]+)": \[/gm)) {
    assert.ok(existsSync("public/products/media/" + name + ".webp"), name);
    for (const width of [192, 640]) assert.ok(existsSync(`public/products/media/responsive/${name}-${width}.webp`), name);
  }
  for (const p of products) assert.equal(p.mediaAssets.some(asset => asset.url.includes("/media/")), false);
});

test("oversized WhatsApp requests retain every selection in the manual copy", () => {
  const input = { reference: "preview", name: "Test", whatsapp: "1234567", deliveryLocation: "Harare", items: products.map(p => ({ ...p, orderQuantity: 2 })) };
  const result = prepareWhatsAppOrder(input);
  assert.ok(result.copyRequired);
  assert.equal(result.url, "https://wa.me/27660085136");
  assert.ok(input.items.every(item => result.message.includes(item.title + " · " + item.bulletinId)));
});
