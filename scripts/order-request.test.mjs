import assert from "node:assert/strict";
import test from "node:test";
import { buildOrderMessage, orderReference, validateOrder } from "../src/data/catalog/order-request.js";

test("order intake validates and builds a structured WhatsApp request", () => {
  const input = { name: "Ada Mapmaker", whatsapp: "+263771234567", email: "ada@example.com", deliveryLocation: "Kwekwe, Zimbabwe", notes: "Boardroom piece", manualPaymentAccepted: true, disclaimerAccepted: true };
  assert.deepEqual(validateOrder(input), {});
  const reference = orderReference(new Date(2026, 11, 5, 16, 30), () => 0);
  assert.match(reference, /^01G-20261205-1630-[A-Z0-9]{4}$/);
  const message = buildOrderMessage({ ...input, reference, utm: "meta_kwekwe_v2", items: [{ title: "Kwekwe Gold Belt", size: "A3", orderQuantity: 1, priceUsd: 400 }] });
  assert.match(message, /01GOLD order request/);
  assert.match(message, /Attribution: meta_kwekwe_v2/);
  assert.match(message, /Kwekwe Gold Belt · A3 · Quantity 1 · From US\$400/);
  assert.match(message, /Linkwa payment link manually/);
});

test("unpriced request-area item is still a request and does not claim a price", () => {
  const message = buildOrderMessage({ name: "Ada", whatsapp: "+263771234567", email: "", deliveryLocation: "Mutare, Zimbabwe", notes: "", manualPaymentAccepted: true, disclaimerAccepted: true, reference: "01G-20261205-1630-K7Q9", items: [{ title: "Mutare", size: "A3", orderQuantity: 1 }] });
  assert.match(message, /Mutare · A3 · Quantity 1 · Price to confirm/);
  assert.equal(message.includes("From US$400"), false);
});
