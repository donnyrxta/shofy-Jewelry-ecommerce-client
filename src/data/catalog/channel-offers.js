import { campaignWhatsAppUrl } from "./campaign-offer.js";

export function channelOffers(product) {
  return [
    {
      id: "diaspora",
      label: "Diaspora / web",
      title: product.displayTitle,
      detail: "Order request through the shop. Delivery and production are confirmed before payment.",
      href: `/products/${product.slug}`,
      cta: "Inspect the relief",
    },
    {
      id: "local",
      label: "Local / WhatsApp",
      title: `${product.area} · ${product.bulletinId}`,
      detail: Number.isFinite(product.priceUsd) ? `A3 from US$${product.priceUsd.toFixed(2)}. Confirm the full cost and delivery on WhatsApp.` : "Request a price for this A3 edition. Confirm the area, specifications and delivery on WhatsApp.",
      href: campaignWhatsAppUrl(product),
      cta: "Request on WhatsApp",
    },
    {
      id: "corporate",
      label: "Corporate / consultancy",
      title: `${product.area} — Bulletin ${product.bulletinId}`,
      detail: "Source, format, production and procurement details arranged for a named enquiry.",
      href: "/corporate",
      cta: "Open the corporate brief",
    },
  ];
}
