import { flagship } from "./discovery.js";

export const CAMPAIGN_PRICE_USD = flagship.priceUsd;
export const WHATSAPP_NUMBER = "27660085136";

export function campaignWhatsAppMessage(product) {
  const price = Number.isFinite(product.priceUsd) ? ` from US$${product.priceUsd.toFixed(2)}` : " (please quote the price)";
  return `Hello ZMI Relief Maps. I want to request ${product.title}, bulletin ${product.bulletinId}, in A3${price}. Please confirm the crop, production specifications, total price and delivery details.`;
}

export function campaignWhatsAppUrl(product) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(campaignWhatsAppMessage(product))}`;
}
