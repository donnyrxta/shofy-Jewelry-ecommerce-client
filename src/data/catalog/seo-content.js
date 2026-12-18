import { A3_START_USD, SLAB_GUIDE_USD, PLATE_GUIDE_USD, usd } from "./pricing.js";

export const SITE_URL = "https://shop.miningintelligence.co.zw";
export const ORGANIZATION_ID = "https://miningintelligence.co.zw/#organization";
export const SITE_ID = `${SITE_URL}/#website`;

export const COMMON_FAQS = [
  ["What is a raised-relief map?", "It is a physical geological map with raised surface detail you can see and feel. Each edition represents a named part of Zimbabwe and is made to order for presentation or display."],
  ["How big is the A3 edition?", "The nominal sheet measures 420 × 297 mm. Confirm orientation, the finished outer dimensions, relief height and any mounting requirements before payment."],
  ["What does a bulletin number identify?", "The number links an area to its geological source reference. A place can appear in more than one edition. Open the bulletin link on the product page to check the reference."],
  ["Are these photographs of my map?", "No. Catalogue covers identify editions. The other images illustrate format, texture or display ideas. They do not show verified local terrain or a finished ZMI print. Ask to see the proposed crop and relief before ordering."],
  ["Can I request my own area?", "Yes. Send the nearest town or area and, if useful, coordinates. ZMI will check the source artwork and let you know what can be produced."],
  ["What does a map cost?", `Every catalogue edition starts at ${usd(A3_START_USD)} for the A3 Section. The larger Slab has a guide price of ${usd(SLAB_GUIDE_USD)} and the Plate has a guide price of ${usd(PLATE_GUIDE_USD)}. Ask ZMI to check feasibility and quote these two formats or a custom area. Delivery is separate. We confirm the total before payment.`],
  ["When will my map be made?", "Each map is made to order. ZMI confirms the approved artwork, crop, physical relief, finish and expected production time with you before payment."],
  ["How is delivery arranged?", "Include your delivery city and country in the request. ZMI will confirm available delivery options, cost and timing for your destination."],
  ["How do I pay?", "Send your request on WhatsApp. After agreeing on the map, total and delivery, ZMI sends a manual Linkwa payment link. Adding a map to the basket or opening WhatsApp does not charge you."],
  ["Can I use the map to verify a mining claim?", "No. It cannot establish ownership, claim boundaries, mineral grade, resources, reserves or investment returns. It does not replace fieldwork, assays or a qualified geological opinion."],
].map(([question, answer]) => ({ question, answer }));

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Zimbabwe Mining Intelligence",
    url: "https://miningintelligence.co.zw/",
    logo: absoluteUrl("/assets/brand/ZMI_primary_stacked.svg"),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+27 66 008 5136",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: "ZMI Relief Maps",
    url: `${SITE_URL}/`,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs = COMMON_FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function productSchema(product) {
  const path = `/products/${product.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(path)}#product`,
    name: `${product.title} (${product.bulletinId})`,
    brand: { "@type": "Brand", name: "ZMI Relief Maps" },
    manufacturer: { "@id": ORGANIZATION_ID },
    description: `${product.title} (${product.bulletinId}) is a made-to-order A3 raised printed geological map. ${Number.isFinite(product.priceUsd) ? `From US$${product.priceUsd.toFixed(2)}.` : "Price on request."} Final crop, geometry, finish and delivery are confirmed before payment.`,
    category: product.children || "Raised printed geological map",
    image: product.mediaAssets.filter((item) => item.kind === "illustrative").map((item) => absoluteUrl(item.url)),
    sku: `${product._id}-A3`,
    size: "A3",
    url: absoluteUrl(path),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Source bulletin", value: product.bulletinId },
      { "@type": "PropertyValue", name: "Map area", value: product.area },
      { "@type": "PropertyValue", name: "Source subject", value: product.copy?.sourceSubject || product.title },
      { "@type": "PropertyValue", name: "Image status", value: "Listing identity and shared format illustration; no verified terrain render or finished-print photograph" },
    ],
  };
  if (Number.isFinite(product.priceUsd)) {
    schema.offers = {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: "USD",
      price: String(product.priceUsd),
      seller: { "@id": ORGANIZATION_ID },
      itemCondition: "https://schema.org/NewCondition",
    };
  }
  return schema;
}

export function itemListSchema(products) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Zimbabwe raised printed geological maps",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/products/${product.slug}`),
    })),
  };
}
