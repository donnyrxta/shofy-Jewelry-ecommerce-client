import { mediaAssetsForRecord } from "./media.js";
import { displayNameForRecord } from "./display-names.js";
import { productCopyFor } from "./product-copy.js";

export const TECHNICAL_DISCLAIMER =
  "This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.";

export function toShofyProduct(record) {
  const assets = mediaAssetsForRecord(record);
  const image = assets[0].url;
  const display = displayNameForRecord(record);
  const copy = productCopyFor({ ...record, displayTitle: display.displayTitle, displaySubtitle: display.displaySubtitle });
  return {
    _id: record.id,
    id: record.id,
    slug: record.slug,
    title: record.name,
    name: record.name,
    displayTitle: display.displayTitle,
    displaySubtitle: display.displaySubtitle,
    price: record.priceUsd ?? 0,
    priceUsd: record.priceUsd ?? null,
    discount: 0,
    quantity: 10,
    status: record.status === "deferred" ? "deferred" : "made-to-order",
    productType: "relief-map",
    parent: "Relief Maps",
    children: record.collection,
    brand: { name: "ZMI Relief Maps" },
    bulletinId: record.bulletinId,
    area: record.area,
    province: record.province,
    category: { name: "Relief Maps" },
    tags: [record.area, record.province].filter(Boolean),
    img: image,
    thumbnail: image,
    mediaAssets: assets,
    imageURLs: assets.map(({ url, alt, kind, label }) => ({
      img: url,
      url, alt, kind, label,
      color: { name: "Geological surface", clrCode: "#7e8069" },
    })),
    description: copy.shortDescription,
    copy,
    reviews: [],
    createdAt: record.createdAt ?? null,
    availableSizes: record.sizes,
    size: record.sizes[0] ?? "A3",
    paymentMode: "manual_linkwa",
    launchStatus: record.launchStatus,
    imageKind: record.imageKind,
    renderCaption: record.renderCaption,
    disclaimer: TECHNICAL_DISCLAIMER,
  };
}
