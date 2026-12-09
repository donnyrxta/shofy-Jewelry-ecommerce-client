import assert from "node:assert/strict";
import test from "node:test";
import * as orderRequest from "../src/data/catalog/order-request.js";

const { buildOrderMessage, orderReference, validateOrder } = orderRequest;
const valid = { name: "Ada Mapmaker", whatsapp: "+263771234567", email: "ada@example.com", deliveryLocation: "Kwekwe, Zimbabwe", customArea: "", coordinates: "", notes: "Boardroom piece", manualPaymentAccepted: true, disclaimerAccepted: true };
const kwekwe = { title: "Kwekwe Gold Belt Relief Map", bulletinId: "B20", size: "A3", orderQuantity: 1, priceUsd: 400.95 };

test("order intake validates and builds a structured WhatsApp request", () => {
  assert.deepEqual(validateOrder(valid, [kwekwe]), {});
  const reference = orderReference(new Date(2026, 11, 5, 16, 30), () => 0);
  assert.match(reference, /^01G-20261205-1630-[A-Z0-9]{4}$/);
  const message = buildOrderMessage({ ...valid, reference, utm: "meta_kwekwe_v2", items: [kwekwe] });
  assert.match(message, /ZMI Relief Maps order request/);
  assert.match(message, /Attribution: meta_kwekwe_v2/);
  assert.match(message, /Kwekwe Gold Belt Relief Map · B20 · A3 · Quantity 1 · From US\$400\.95 each/);
  assert.match(message, /Linkwa payment link manually/);
});

test("unpriced request-area item is still a request and does not claim a price", () => {
  const message = buildOrderMessage({ ...valid, email: "", notes: "", reference: "01G-20261205-1630-K7Q9", items: [{ title: "Mutare", bulletinId: "B32", size: "A3", orderQuantity: 1 }] });
  assert.match(message, /Mutare · B32 · A3 · Quantity 1 · Price to confirm/);
  assert.equal(message.includes("From US$400.95"), false);
});

test("an empty basket requires a custom area and includes optional coordinates", () => {
  assert.equal(validateOrder(valid, []).customArea, "Enter the area or nearest town you want raised.");
  const input = { ...valid, customArea: "Battlefields", coordinates: "-18.3, 29.9" };
  assert.deepEqual(validateOrder(input, []), {});
  const message = buildOrderMessage({ ...input, reference: "01G-20261205-1630-K7Q9", items: [] });
  assert.match(message, /Custom area: Battlefields/);
  assert.match(message, /Coordinates: -18.3, 29.9/);
});

test("WhatsApp links stay below 2000 characters and disclose truncated notes", () => {
  assert.equal(typeof orderRequest.buildWhatsAppUrl, "function", "buildWhatsAppUrl must build a bounded order URL");
  const items = [kwekwe, { ...kwekwe, title: "Shamva and Mazowe", bulletinId: "B18" }, { ...kwekwe, title: "Great Dyke", bulletinId: "B47" }];
  const input = { ...valid, name: "A".repeat(80), email: `${"a".repeat(180)}@example.com`, deliveryLocation: "Kwekwe, Zimbabwe ".repeat(6), notes: "Detailed order note. ".repeat(25), items, reference: "01G-20261205-1630-K7Q9" };
  const url = orderRequest.buildWhatsAppUrl(input);
  assert.equal(url.startsWith("https://wa.me/27660085136?text="), true);
  assert.ok(url.length < 2000, `URL was ${url.length} characters`);
  assert.match(decodeURIComponent(url.split("?text=")[1]), /Notes truncated/i);
});
