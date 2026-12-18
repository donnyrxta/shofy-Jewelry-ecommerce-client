import { getCatalogueProduct } from "./catalogue-adapter.js";

// A saved selection identifies a map and quantity. Never trust a historical
// browser price, title or format when rebuilding a live order request.
export function restoreBasket(saved) {
  if (!Array.isArray(saved)) return [];
  const items = new Map();
  for (const line of saved) {
    if (!line || (line.selectedFormat && line.selectedFormat !== "section")) continue;
    const product = getCatalogueProduct(line._id || line.slug);
    const units = Number(line.orderQuantity);
    if (!product || !Number.isInteger(units) || units < 1) continue;
    const previous = items.get(product._id)?.orderQuantity || 0;
    items.set(product._id, {
      ...product,
      selectedFormat: "section",
      selectedFormatName: "The Section",
      orderQuantity: Math.min(10, previous + units),
    });
  }
  return [...items.values()];
}
