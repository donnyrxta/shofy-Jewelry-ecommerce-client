function sourceSubjectFor(product) {
  return product.name?.replace(/\s+Relief Map$/i, "") || product.area || product.title;
}

function presentationFor(product, subject) {
  const group = (product.collection || product.children || "").toLowerCase();
  if (group.includes("coal")) return { angle: "coalfield", use: "Bring the named coalfield into discussions alongside your geological records." };
  if (group.includes("gold")) return { angle: "gold-belt", use: "Bring the named gold-district reference to the table when discussing familiar ground." };
  if (group.includes("dyke") || group.includes("chrome") || group.includes("mineral")) return { angle: "mineral-belt", use: "Give a named mineral-belt reference a physical presence in your office or presentation room." };
  return { angle: "district", use: `Give ${subject} a physical presence for discussion, display or a personal collection.` };
}

export function productCopyFor(product) {
  const source = product.bulletinId;
  const sourceSubject = sourceSubjectFor(product);
  const area = product.area || sourceSubject;
  const { angle, use } = presentationFor(product, sourceSubject);
  const priced = Number.isFinite(product.priceUsd);
  const price = priced ? `US$${product.priceUsd.toFixed(2)}` : "Price on request";
  const heroHeadline = `Bring ${sourceSubject} off the page.`;
  const heroLede = `Make ${sourceSubject} a tangible map of the ground that matters to you. ${use}`;
  const shortDescription = `${sourceSubject} · ${source}. A tactile, source-referenced A3 edition for discussion or display.`;
  const whatItShows = `Bulletin ${source} identifies the historical geological reference for ${sourceSubject}. The raised print is intended to provide a physical way to engage with that named map area. ${use} Confirm the crop and relief geometry before production; the map is not a survey, assessment or claim-boundary verification.`;
  const whatYouReceive = `One made-to-order A3 raised printed geological map of ${sourceSubject}, associated with bulletin ${source}. Confirm the proposed map crop, actual outer dimensions, relief geometry, colour and finish, total cost and delivery before paying. A3 is the nominal sheet format.`;
  const faqs = [
    { question: `What is the ${source} ${sourceSubject} raised map?`, answer: `It is a made-to-order A3 physical raised printed geological map of ${sourceSubject}. Bulletin ${source} identifies the catalogue source reference. It is a physical map object, not a geological report or professional opinion.` },
    { question: `What detail does the ${area} raised map capture?`, answer: `The physical map is intended to present the named area's source-referenced geological artwork in raised relief. Confirm the exact ${source} sheet, crop and relief geometry for your order before payment.` },
    { question: `Is the ${sourceSubject} product image a finished-map photograph?`, answer: `No. The catalogue uses listing identity graphics and shared illustrative format mockups, not photographs of completed ${sourceSubject} prints or map-accurate terrain renders. Confirm the geometry and finish before production.` },
    { question: `Can the ${source} map establish mineral grade or reserves?`, answer: product.disclaimer },
    { question: `How do I order the ${sourceSubject} A3 print?`, answer: priced ? `The listed A3 price starts at ${price}. ZMI confirms the area, specifications, total price and delivery on WhatsApp before manually issuing a Linkwa payment link. Nothing is charged on this site.` : `Request a quotation for ${sourceSubject} and bulletin ${source}. ZMI confirms price, specifications and delivery on WhatsApp before manually issuing a Linkwa payment link. Nothing is charged on this site.` },
    { question: `Can I ask about another crop near ${area}?`, answer: `Yes. Send the nearest town, claim area or optional coordinates for a source and production check. A custom request is confirmed before any payment link is issued.` },
  ];

  return {
    angle, sourceSubject, heroHeadline, heroLede, shortDescription,
    metaTitle: `${sourceSubject} Raised Geological Map (${source}) | ZMI`,
    metaDescription: `Request the ${sourceSubject} (${source}) A3 raised geological map. ${priced ? "From " + price + "." : "Price on request."} Confirm crop, relief, finish and delivery before payment.`,
    altText: `Illustrative format preview for ${sourceSubject}, ${source}; not a map-accurate render or finished-print photograph.`,
    metaLine: `${area} · ${source} · A3 raised print`,
    detailHeading: heroHeadline, whatItShows, whatYouReceive,
    sourceNote: `Catalogue reference: Bulletin ${source}, ${sourceSubject}. No geological report or professional opinion is included.`,
    imageDisclosure: product.renderCaption,
    whatsappText: `Hello ZMI Relief Maps. I want to request ${sourceSubject} (${source}) as an A3 raised printed geological map${priced ? " from " + price : ""}. Please confirm the crop, relief geometry, finish, total price and delivery.`,
    faqs,
  };
}
