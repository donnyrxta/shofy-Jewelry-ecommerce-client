export const TECHNICAL_DISCLAIMER =
  "This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.";

export function toShofyProduct(record) {
  const images = record.images?.length ? record.images : [`/products/maps/${record.slug}/sheet-1200.webp`];
  const image = images[0];
  return {
    _id: record.id,
    id: record.id,
    slug: record.slug,
    title: record.name,
    name: record.name,
    price: record.priceUsd ?? 0,
    priceUsd: record.priceUsd ?? null,
    discount: 0,
    quantity: 10,
    status: record.status === "deferred" ? "deferred" : "made-to-order",
    productType: "relief-map",
    parent: "Relief Maps",
    children: record.collection,
    brand: { name: "ZMI Relief Maps" },
    bulletinId: record.bulletinId ?? record.sourceAssets[0]?.path.match(/(B\d+)/i)?.[1]?.toUpperCase() ?? "Map source",
    category: { name: "Relief Maps" },
    tags: [record.area, record.province].filter(Boolean),
    img: image,
    imageURLs: images.map((url) => ({
      img: url,
      url,
      color: { name: "Geological surface", clrCode: "#7e8069" },
    })),
    description: record.description,
    reviews: [],
    createdAt: record.createdAt ?? null,
    availableSizes: record.sizes,
    size: record.sizes[0] ?? "A3",
    paymentMode: "manual_linkwa",
    launchStatus: record.launchStatus,
    imageKind: record.imageKind,
    renderCaption: record.renderCaption,
    sourceAssets: record.sourceAssets,
    sourceAssetCount: record.sourceAssets.length,
    disclaimer: TECHNICAL_DISCLAIMER,
  };
}
