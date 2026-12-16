export const SITE_URL = "https://shop.miningintelligence.co.zw";
export const ORGANIZATION_ID = "https://miningintelligence.co.zw/#organization";
export const SITE_ID = `${SITE_URL}/#website`;

export const COMMON_FAQS = [
  {
    question: "What are ZMI raised printed geological maps?",
    answer: "They are made-to-order A3 physical maps with raised, tactile surface detail. Each listing names its Zimbabwean map area and bulletin source reference; final crop, relief geometry and finish are confirmed before production.",
  },
  {
    question: "What map detail can I see and feel?",
    answer: "The raised print gives source-linked surface detail and geological treatment a physical form you can inspect by sight and touch. The catalogue image is only a format mockup; the final map crop and relief geometry are confirmed for your order.",
  },
  {
    question: "How do I order a ZMI Relief Map?",
    answer: "Choose an area and send an order request. Zimbabwe Mining Intelligence confirms the map, price, production and delivery details on WhatsApp, then sends a Linkwa payment link manually. Nothing is charged automatically on this website.",
  },
  {
    question: "How much does the Kwekwe Gold Belt raised map cost?",
    answer: "The B20 Kwekwe Gold Belt raised printed geological map is available in A3 from US$400.95. Delivery is confirmed separately before payment. Other catalogue areas are priced after a production request.",
  },
  {
    question: "Is the product image a photograph of a finished print?",
    answer: "No. Current catalogue images are reusable illustrative mockups showing physical format and finish direction. They are not photographs of completed prints or map-accurate terrain renders.",
  },
  {
    question: "Can I request a map of my own area?",
    answer: "Yes. Send the nearest town, claim area or optional coordinates for a source and production check. ZMI confirms what can be produced, the price and delivery details before issuing a payment link.",
  },
  {
    question: "Does a raised geological map establish title, grade, resources or reserves?",
    answer: "No. It is a physical map object, not a geological report or professional opinion. It does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.",
  },
];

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
    description: `${product.title} (${product.bulletinId}) is a made-to-order A3 raised printed geological map. ${Number.isFinite(product.priceUsd) ? `From US${product.priceUsd.toFixed(2)}.` : "Price on request."} Final crop, geometry, finish and delivery are confirmed before payment.`,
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
