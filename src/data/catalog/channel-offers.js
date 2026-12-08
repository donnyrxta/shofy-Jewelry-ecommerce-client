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
      title: `Payable Ground — ${product.area}`,
      detail: "USD-only pricing. The Kwekwe A3 relief is US$400.95; WhatsApp confirms the area and collection route.",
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
