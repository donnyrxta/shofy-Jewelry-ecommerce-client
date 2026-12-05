const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function validateOrder(input) {
  const errors = {};
  const digits = input.whatsapp.replace(/\D/g, "");
  if (input.name.trim().length < 2 || input.name.trim().length > 80) errors.name = "Enter your name.";
  if (digits.length < 7 || digits.length > 16 || !/^[+\d\s().-]+$/.test(input.whatsapp.trim())) errors.whatsapp = "Enter a WhatsApp number with 7 to 16 digits.";
  if (input.email.trim() && !/^\S+@\S+\.\S+$/.test(input.email.trim())) errors.email = "Enter a valid email or leave this blank.";
  if (input.deliveryLocation.trim().length < 2 || input.deliveryLocation.trim().length > 120) errors.deliveryLocation = "Enter your delivery city and country.";
  if (!input.manualPaymentAccepted) errors.manualPaymentAccepted = "Accept the manual payment process.";
  if (!input.disclaimerAccepted) errors.disclaimerAccepted = "Accept the technical disclaimer.";
  if (input.notes.trim().length > 500) errors.notes = "Keep notes to 500 characters or fewer.";
  return errors;
}

export function orderReference(date = new Date(), random = Math.random) {
  const pad = (n) => String(n).padStart(2, "0");
  let code = "";
  for (let i = 0; i < 4; i += 1) code += alphabet[Math.floor(random() * alphabet.length)];
  return `01G-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}-${code}`;
}

export function buildOrderMessage({ reference, items, name, whatsapp, email, deliveryLocation, notes, utm = "direct" }) {
  const lines = [
    "01GOLD order request",
    "",
    `Order ref: ${reference}`,
    `Attribution: ${utm}`,
    ...items.map((item) => `${item.title} · ${item.size || "A3"} · Quantity ${item.orderQuantity}${Number.isFinite(item.priceUsd) ? " · From US$400" : " · Price to confirm"}`),
    "",
    `Name: ${name.trim()}`,
    `WhatsApp: ${whatsapp.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : "",
    `Delivery location: ${deliveryLocation.trim()}`,
    notes.trim() ? `Notes: ${notes.trim()}` : "",
    "",
    "I understand this is an order request, not an automatic payment. Zimbabwe Mining Intelligence will confirm the order details and send a Linkwa payment link manually.",
    "",
    "I understand this service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.",
  ];
  return lines.filter(Boolean).join("\n");
}
