import { startingSubtotal, usd } from "./pricing.js";
const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const WHATSAPP_NUMBER = "27660085136";
const MAX_URL_LENGTH = 2000;

export function validateOrder(input, items = []) {
  const errors = {};
  const digits = (input.whatsapp || "").replace(/\D/g, "");
  if ((input.name || "").trim().length < 2 || input.name.trim().length > 80) errors.name = "Enter your name using 2 to 80 characters.";
  if (digits.length < 7 || digits.length > 16 || !/^[+\d\s().-]+$/.test((input.whatsapp || "").trim())) errors.whatsapp = "Enter a WhatsApp number with 7 to 16 digits.";
  if ((input.email || "").trim() && (input.email.trim().length > 254 || !/^\S+@\S+\.\S+$/.test(input.email.trim()))) errors.email = "Enter a valid email or leave this blank.";
  if ((input.deliveryLocation || "").trim().length < 2 || input.deliveryLocation.trim().length > 120) errors.deliveryLocation = "Enter your delivery city and country.";
  if (!items.length && !(input.customArea || "").trim()) errors.customArea = "Enter the area or nearest town you want raised.";
  if ((input.customArea || "").trim().length > 120) errors.customArea = "Keep the area to 120 characters or fewer.";
  if ((input.coordinates || "").trim().length > 120) errors.coordinates = "Keep the coordinates to 120 characters or fewer.";
  if (!input.manualPaymentAccepted) errors.manualPaymentAccepted = "Accept the manual payment process.";
  if (!input.disclaimerAccepted) errors.disclaimerAccepted = "Accept the technical disclaimer.";
  if ((input.notes || "").trim().length > 500) errors.notes = "Keep notes to 500 characters or fewer.";
  return errors;
}

export function orderReference(date = new Date(), random = Math.random) {
  const pad = (n) => String(n).padStart(2, "0");
  let code = "";
  for (let i = 0; i < 4; i += 1) code += alphabet[Math.floor(random() * alphabet.length)];
  return `01G-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}-${code}`;
}

export function buildOrderMessage({ reference, items = [], name, whatsapp, email = "", deliveryLocation, customArea = "", coordinates = "", notes = "", notesTruncated = false, utm = "direct" }) {
  const lines = [
    "ZMI Relief Maps order request",
    "",
    `Order ref: ${reference}`,
    `Attribution: ${utm}`,
    ...items.map((item) => `${item.title || item.displayTitle} · ${item.bulletinId || "Map source"} · ${item.size || "A3"} · Quantity ${item.orderQuantity}${Number.isFinite(item.priceUsd) ? ` · From US$${item.priceUsd.toFixed(2)} each` : " · Price to confirm"}${item.selectedFormatName ? ` · ${item.selectedFormatName}` : ""}`),
    items.length && items.every(item => Number.isFinite(item.priceUsd)) ? `Starting subtotal: ${usd(startingSubtotal(items))} (maps only, delivery and custom work excluded)` : "",
    customArea.trim() ? `Custom area: ${customArea.trim()}` : "",
    coordinates.trim() ? `Coordinates: ${coordinates.trim()}` : "",
    "",
    `Name: ${name.trim()}`,
    `WhatsApp: ${whatsapp.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : "",
    `Delivery location: ${deliveryLocation.trim()}`,
    notes.trim() ? `Notes: ${notes.trim()}` : "",
    notesTruncated ? "Notes truncated to keep the WhatsApp link under 2000 characters." : "",
    "",
    "I understand this is an order request, not an automatic payment. Zimbabwe Mining Intelligence will confirm the order details and send a Linkwa payment link manually.",
    "",
    "I understand this service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.",
  ];
  return lines.filter((line, index) => line || lines[index - 1]).join("\n");
}

function fitRequest(input) {
  const prefix = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
  const fullMessage = buildOrderMessage(input);
  const fullUrl = `${prefix}${encodeURIComponent(fullMessage)}`;
  if (fullUrl.length < MAX_URL_LENGTH || !(input.notes || "").trim()) return fullUrl;

  const notes = Array.from(input.notes.trim());
  let low = 0;
  let high = notes.length;
  let best = "";
  while (low <= high) {
    const length = Math.floor((low + high) / 2);
    const message = buildOrderMessage({ ...input, notes: notes.slice(0, length).join(""), notesTruncated: true });
    const url = `${prefix}${encodeURIComponent(message)}`;
    if (url.length < MAX_URL_LENGTH) {
      best = url;
      low = length + 1;
    } else {
      high = length - 1;
    }
  }
  if (best) return best;
  return `${prefix}${encodeURIComponent(buildOrderMessage({ ...input, notes: "", notesTruncated: true }))}`;
}

// Never drop basket lines if even the required fields exceed a deep link.
// The customer can still copy the complete request into the same conversation.
export function prepareWhatsAppOrder(input) {
  const url = fitRequest(input);
  const full = buildOrderMessage(input);
  const prepared = decodeURIComponent(url.split("?text=")[1]);
  if (url.length >= MAX_URL_LENGTH) {
    return { url: `https://wa.me/${WHATSAPP_NUMBER}`, message: full, copyRequired: true };
  }
  return { url, message: full, copyRequired: false, shortened: full !== prepared };
}

export function buildWhatsAppUrl(input) {
  return prepareWhatsAppOrder(input).url;
}
