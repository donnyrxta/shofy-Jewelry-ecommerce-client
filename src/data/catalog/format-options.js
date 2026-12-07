export function formatOptionsForProduct(product) {
  const sectionLabel = Number.isFinite(product.priceUsd) ? `From US$${product.priceUsd}` : "Price confirmed after request";
  return [
    {
      id: "plate",
      name: "The Plate",
      description: "A future premium format requiring verified mounting, numbering and certificate records.",
      priceLabel: "Enquire",
      actionLabel: "Ask about the Plate",
      orderable: false,
    },
    {
      id: "slab",
      name: "The Slab",
      description: "A future larger-format offer requiring verified object and production specifications.",
      priceLabel: "Enquire",
      actionLabel: "Ask about the Slab",
      orderable: false,
    },
    {
      id: "section",
      name: "The Section",
      description: "The current A3 made-to-order relief format listed for this area.",
      priceLabel: sectionLabel,
      actionLabel: product.launchStatus === "flagship" ? "Add to order request" : "Request this area",
      orderable: true,
      recommended: true,
    },
  ];
}
