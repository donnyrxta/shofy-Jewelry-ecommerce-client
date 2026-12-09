export function formatOptionsForProduct(product) {
  return [
    {
      id: "plate",
      name: "The Plate",
      description: "A premium format requiring verified mounting, numbering and certificate records.",
      priceLabel: "US$1,950.95",
      actionLabel: "Ask about the Plate",
      orderable: false,
    },
    {
      id: "slab",
      name: "The Slab",
      description: "A larger relief format requiring verified object and production specifications.",
      priceLabel: "US$780.95",
      actionLabel: "Ask about the Slab",
      orderable: false,
    },
    {
      id: "section",
      name: "The Section",
      description: `A3 raised printed geological map of ${product.copy?.sourceSubject || product.area}, made to order with source-linked detail. Final relief geometry and finish are confirmed before production.`,
      priceLabel: Number.isFinite(product.priceUsd) ? `From US$${product.priceUsd.toFixed(2)}` : "Price confirmed after request",
      actionLabel: product.launchStatus === "flagship" ? "Add to order request" : "Request this area",
      orderable: true,
      recommended: true,
    },
  ];
}
