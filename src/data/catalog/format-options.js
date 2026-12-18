import { A3_START_USD, SLAB_GUIDE_USD, PLATE_GUIDE_USD, priceLabel, usd } from "./pricing.js";

export function formatOptionsForProduct(product = { priceUsd: A3_START_USD }) {
  return [
    {
      id: "section",
      name: "The Section",
      detail: "A3 raised relief",
      description: "A made-to-order physical map on a nominal 420 × 297 mm sheet, for a desk, wall or collection.",
      priceLabel: priceLabel(product),
      actionLabel: "Request on WhatsApp",
      orderable: Number.isFinite(product.priceUsd),
      recommended: true,
    },
    {
      id: "slab",
      name: "The Slab",
      detail: "Larger relief",
      description: "For a larger display, ask about the available dimensions, relief depth and finish.",
      priceLabel: usd(SLAB_GUIDE_USD),
      actionLabel: "Enquire about the Slab",
      orderable: false,
    },
    {
      id: "plate",
      name: "The Plate",
      detail: "Mounted display",
      description: "For a presentation piece, discuss a custom mount and how the map will be displayed.",
      priceLabel: usd(PLATE_GUIDE_USD),
      actionLabel: "Enquire about the Plate",
      orderable: false,
    },
  ];
}

export function formatEnquiry(format, product) {
  const subject = product ? ` for ${product.title}, bulletin ${product.bulletinId}` : "";
  return `Hello ZMI. I’m interested in ${format.name}${subject} (guide price ${format.priceLabel}). Please confirm whether it can be made, the specifications, final price and delivery.`;
}
