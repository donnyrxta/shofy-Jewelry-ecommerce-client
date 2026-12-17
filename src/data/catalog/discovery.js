import { getCatalogueProducts } from "./catalogue-adapter.js";

// Keep the original catalogue taxonomy intact. These are visitor-facing labels.
export const collections = [
  { id: "gold-belts", label: "Gold Belts", category: "Gold Belts", photo: "catalogue-11" },
  { id: "coalfields", label: "Coalfields", category: "Coalfields", photo: "catalogue-07" },
  { id: "mineral-belts", label: "Mineral Belts", category: "Great Dyke and Chrome", photo: "concept-macro" },
  { id: "geological-districts", label: "Geological Districts", category: "Relief Maps", photo: "catalogue-12" },
];

export function byCollection(products, id) {
  const group = collections.find(item => item.id === id);
  return group ? products.filter(product => product.children === group.category) : products;
}

export const flagship = getCatalogueProducts().find(product => product.launchStatus === "flagship");
export const highlights = ["B20", "B47", "B18"].map(bulletin =>
  getCatalogueProducts().find(product => product.bulletinId === bulletin)
).filter(Boolean);

export function priceLabel(product) {
  return Number.isFinite(product.priceUsd) ? `From US$${product.priceUsd.toFixed(2)}` : "Price on request";
}

export function usd(amount) {
  return "US$" + amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
