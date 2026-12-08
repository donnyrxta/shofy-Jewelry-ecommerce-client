export const SITE_URL = "https://shop.miningintelligence.co.zw";
export const ORGANIZATION_ID = "https://miningintelligence.co.zw/#organization";
export const SITE_ID = `${SITE_URL}/#website`;

export const COMMON_FAQS = [
  {
    question: "What are ZMI Relief Maps?",
    answer: "ZMI Relief Maps are made-to-order raised-relief geological map objects from Zimbabwe Mining Intelligence. Each listing starts with an approved map area and a source-sheet reference; the final relief geometry and finish are confirmed before production.",
  },
  {
    question: "How do I order a ZMI Relief Map?",
    answer: "Choose a map area and send an order request through the shop. Zimbabwe Mining Intelligence confirms the map, production and delivery details on WhatsApp, then sends a Linkwa payment link manually. Nothing is charged automatically on this website.",
  },
  {
    question: "How much does the Kwekwe Gold Belt relief map cost?",
    answer: "The Kwekwe Gold Belt relief map is available in A3 format from US$400.95. Delivery is confirmed separately before payment.",
  },
  {
    question: "Is the product image a photograph of a finished print?",
    answer: "No. The current catalogue uses reusable illustrative mockups to show the intended physical format and finish direction. They are not photographs of completed prints or map-accurate terrain renders.",
  },
  {
    question: "Does a ZMI Relief Map establish title, grade, resources or reserves?",
    answer: "No. A ZMI Relief Map is a physical map object. It does not establish title, grade, resources or reserves, and it does not replace fieldwork, assays or qualified professional review.",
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
      contactOption: "https://schema.org/Human",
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
    name: product.title,
    brand: { "@type": "Brand", name: "ZMI Relief Maps" },
    manufacturer: { "@id": ORGANIZATION_ID },
    description: `${product.title} is a made-to-order A3 raised-relief geological map object. The public image is an illustrative mockup; final relief geometry and finish are confirmed before production.`,
    category: "Geological relief map",
    image: [absoluteUrl(product.img)],
    sku: `${product.bulletinId}-A3`,
    material: "Raised-relief map object",
    size: "A3",
    url: absoluteUrl(path),
  };
  if (Number.isFinite(product.priceUsd)) {
    schema.offers = {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: "USD",
      price: String(product.priceUsd),
      availability: "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
    };
  }
  return schema;
}

export function itemListSchema(products) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Approved Zimbabwe geological relief maps",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/products/${product.slug}`),
    })),
  };
}
