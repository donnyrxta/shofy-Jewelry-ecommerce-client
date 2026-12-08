export const CAMPAIGN_PRICE_USD = 400.95;
export const WHATSAPP_NUMBER = "27660085136";

export function campaignWhatsAppMessage(product) {
  return `Hello ZMI Relief Maps. I want to request the ${product.title} A3 relief from US$${CAMPAIGN_PRICE_USD}. Please confirm the production and delivery details.`;
}

export function campaignWhatsAppUrl(product) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(campaignWhatsAppMessage(product))}`;
}
