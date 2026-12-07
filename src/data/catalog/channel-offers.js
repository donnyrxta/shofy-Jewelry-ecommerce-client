const WHATSAPP_NUMBER = "27660085136";

export function channelOffers(product) {
  const localMessage = encodeURIComponent(`Hello ZMI Relief Maps. I want to ask about ${product.displayTitle} for ${product.area}, Bulletin ${product.bulletinId}.`);
  return [
    {
      id: "diaspora",
      label: "Diaspora / web",
      title: product.displayTitle,
      detail: "Order request through the shop. Delivery and production are confirmed before payment.",
      href: `/products/${product.slug}`,
      cta: "View the relief",
    },
    {
      id: "local",
      label: "Local / WhatsApp",
      title: `Payable Ground — ${product.area}`,
      detail: "USD-only pricing. Relief formats begin at US$395; use WhatsApp to confirm the area and collection route.",
      href: `https://wa.me/${WHATSAPP_NUMBER}?text=${localMessage}`,
      cta: "Ask on WhatsApp",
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
