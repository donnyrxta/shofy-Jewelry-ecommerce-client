const COPY_ANGLES = ["professional", "sensory", "provenance", "place", "presentation", "collection"];

function angleFor(product) {
  if (product.slug === "kwekwe-gold-belt") return 0;
  return [...`${product.bulletinId}-${product.slug}`].reduce((total, character) => total + character.charCodeAt(0), 0) % COPY_ANGLES.length;
}

function sourceSubjectFor(product) {
  return product.name?.replace(/\s+Relief Map$/i, "") || product.area || product.title;
}

function themeFor(product, subject) {
  const value = `${subject} ${product.collection || product.children || ""}`.toLowerCase();
  if (value.includes("coal")) return { audience: "Zimbabwe’s coalfields", focus: "coalfield" };
  if (value.includes("gold") || value.includes("banket")) return { audience: "Zimbabwe’s gold districts", focus: "gold-district" };
  if (value.includes("dyke") || value.includes("chrome") || value.includes("mineral") || value.includes("schist")) return { audience: "Zimbabwe’s mineral belts", focus: "mineral-belt" };
  if (value.includes("copper") || value.includes("mica")) return { audience: "Zimbabwe’s mining places", focus: "mining-district" };
  return { audience: "the mapped district", focus: "geological" };
}

export function productCopyFor(product) {
  const source = product.bulletinId;
  const sourceSubject = sourceSubjectFor(product);
  const area = product.area || sourceSubject;
  const province = product.province || product.tags?.[1] || "Zimbabwe";
  const theme = themeFor(product, sourceSubject);
  const angleIndex = angleFor(product);
  const angle = COPY_ANGLES[angleIndex];
  const priced = Number.isFinite(product.priceUsd);
  const price = priced ? `US$${product.priceUsd.toFixed(2)}` : "Price on request";

  const headlines = [
    `${sourceSubject}, raised for people who read the ground.`,
    `See ${sourceSubject}. Then feel the map.`,
    `${source}: ${sourceSubject}, from reference to raised print.`,
    `${sourceSubject}, held in raised print.`,
    `${sourceSubject}: give the map a physical presence.`,
    `${sourceSubject}, made into a tactile map object.`,
  ];

  const ledes = [
    `Read ${sourceSubject} as more than a flat reference. This made-to-order A3 print turns source-linked map detail into a raised surface, with bulletin ${source} kept visible from enquiry to confirmation.`,
    `Trace the raised surface of ${sourceSubject} with your eyes and fingertips. Bulletin ${source} anchors this A3 print’s source reference; final relief geometry and finish are confirmed before production.`,
    `Bulletin ${source} identifies the ${sourceSubject} reference behind this tactile A3 edition. It is a raised printed geological map, not a paper poster or a digital terrain render.`,
    `Keep ${area} in the room as a physical map rather than another flat image. Bulletin ${source} identifies the source area; this made-to-order A3 print raises source-linked detail into a surface you can see and feel.`,
    `Give ${sourceSubject} a place in the office, boardroom or presentation room. This A3 raised printed geological map carries bulletin ${source} as its source reference and is printed to order after the crop, relief and finish are confirmed.`,
    `A source-linked map for collectors of Zimbabwe’s ground and mining places. Bulletin ${source} identifies ${sourceSubject}; the A3 raised print turns that reference into a tactile object made to order.`,
  ];

  const shortDescriptions = [
    `${sourceSubject} (${source}) as an A3 raised print for people who know ${theme.audience}.`,
    `Source-linked detail from ${source}, raised into a tactile A3 map of ${sourceSubject}.`,
    `${area}, translated from bulletin ${source} into a made-to-order physical map.`,
    `An A3 raised printed geological map of ${sourceSubject}, with ${source} kept beside the object.`,
  ];

  const detailCopy = [
    `${sourceSubject} becomes a physical reference for people who know ${theme.audience}. The ${source} listing keeps the source area beside the raised surface treatment; the final crop and relief geometry are confirmed before production.`,
    `The experience of ${sourceSubject} starts with the eye and continues through the fingertips. Raised surface detail gives the ${theme.focus} reference a physical presence, while ${source} keeps the listing tied to its catalogue source.`,
    `This listing connects three things: ${sourceSubject}, bulletin ${source}, and the A3 object made from that reference. The source remains visible while the final map crop, raised geometry and finish are confirmed with you.`,
    `${area} is the reason this object matters. The ${source} reference identifies the map; the raised print gives its source-linked detail a form that can occupy a desk, wall or collection rather than remain a flat image.`,
    `${sourceSubject} can anchor a conversation in a geology office, consultancy or boardroom. Bulletin ${source} identifies the listed reference, and the raised A3 treatment makes the map something people can gather around and inspect.`,
    `For a collection built around Zimbabwean places, ${sourceSubject} offers a specific subject rather than generic map décor. Bulletin ${source} identifies the reference; made-to-order production turns it into a tactile A3 object.`,
  ];

  const metaDescriptions = [
    `${sourceSubject} (${source}) as an A3 raised printed geological map. Source-linked detail in tactile relief, printed to order with geometry and finish confirmed before payment.`,
    `Shop a raised printed geological map of ${sourceSubject} (${source}) in A3. Tactile, source-linked detail, made to order with final geometry confirmed before production.`,
    `${source} ${sourceSubject}: an A3 raised printed geological map for an office or collection. Made to order with source-linked detail and confirmed relief geometry.`,
  ];

  const heroHeadline = headlines[angleIndex];
  const heroLede = ledes[angleIndex];
  const whatItShows = detailCopy[angleIndex];
  const metaDescription = metaDescriptions[angleIndex % metaDescriptions.length];
  const whatYouReceive = `One made-to-order A3 raised printed geological map of ${sourceSubject}. The order request retains bulletin ${source}, ${area}, ${province} and the ${product.children || product.collection} collection. Public imagery is illustrative; final crop, relief geometry, finish and delivery are confirmed before payment.`;

  const faqs = [
    {
      question: `What is the ${source} ${sourceSubject} raised map?`,
      answer: `It is a made-to-order A3 raised printed geological map of ${sourceSubject}. Bulletin ${source} identifies the catalogue source reference. It is a physical map object, not a geological report or professional opinion.`,
    },
    {
      question: `What detail does the ${area} raised map capture?`,
      answer: `The map presents source-linked surface detail and geological treatment in a raised A3 format. The ${source} reference and ${area} area identify the listing; the final crop and relief geometry are confirmed before production.`,
    },
    {
      question: `Is the ${sourceSubject} product image a finished-map photograph?`,
      answer: `No. The public image is a reusable illustrative mockup, not a photograph of a completed ${sourceSubject} print or a map-accurate terrain render. Final geometry, finish and colour are confirmed before production.`,
    },
    {
      question: `Can the ${source} map establish mineral grade or reserves?`,
      answer: product.disclaimer,
    },
    {
      question: `How do I order the ${sourceSubject} A3 print?`,
      answer: priced
        ? `The listed A3 price starts at ${price}. Send an order request; Zimbabwe Mining Intelligence confirms the map, production and delivery details on WhatsApp, then sends a manual Linkwa payment link. Nothing is charged on this site.`
        : `Send an order request for ${sourceSubject}. Zimbabwe Mining Intelligence confirms availability, price, production and delivery details on WhatsApp before sending a manual Linkwa payment link. Nothing is charged on this site.`,
    },
    {
      question: `Can I ask about another crop near ${area}?`,
      answer: `Yes. Send the nearest town, claim area or optional coordinates for a source and production check. A custom request is confirmed before any payment link is issued.`,
    },
  ];

  return {
    angle,
    sourceSubject,
    heroHeadline,
    heroLede,
    shortDescription: shortDescriptions[angleIndex % shortDescriptions.length],
    metaTitle: `${sourceSubject} Raised Geological Map (${source})${priced ? ` · From ${price}` : ""} | ZMI`,
    metaDescription,
    altText: `Illustrative mockup for the ${sourceSubject} ${source} A3 raised printed geological map; not a finished-print photograph.`,
    metaLine: `${area} · ${source} · A3 raised print`,
    detailHeading: heroHeadline,
    whatItShows,
    whatYouReceive,
    sourceNote: `Catalogue source: Bulletin ${source}, ${sourceSubject}. The reference identifies the listed map; no geological report or professional opinion is included.`,
    imageDisclosure: product.renderCaption,
    whatsappText: `Hello ZMI Relief Maps. I want to request ${sourceSubject} (${source}) as an A3 raised printed geological map${priced ? ` from ${price}` : ""}. Please confirm the final crop, relief geometry, finish, price and delivery details.`,
    faqs,
  };
}
