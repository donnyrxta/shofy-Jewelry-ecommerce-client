export function productCopyFor(product) {
  const place = product.area;
  const theme = product.children || "Geological relief";
  const source = product.bulletinId || "source reference under review";
  const frame = /gold/i.test(theme) ? `The ${place} gold ground, raised.` : /coal/i.test(theme) ? `The ${place} coalfield, raised.` : /dyke|chrome/i.test(theme) ? `The ${place} ground, made physical.` : `${place}, in raised relief.`;
  const whatItShows = /gold/i.test(theme)
    ? `This relief presents ${place} as physical gold-country context: the ground, the surface and the mapped area brought into one tactile object.`
    : /coal/i.test(theme)
      ? `This relief presents the ${place} coalfield as a raised map object for reading basin context, surface form and place in one view.`
      : `This relief presents ${place} as a physical geological map object. The final relief geometry and finish are confirmed before production.`;
  return {
    heroHeadline: frame,
    heroLede: `${product.displayTitle} turns ${place} into a made-to-order A3 raised-relief map object. Read the surface visually, then trace the relief by touch.`,
    shortDescription: `A made-to-order A3 raised-relief map object for ${place}, produced by Zimbabwe Mining Intelligence and confirmed before production.`,
    metaDescription: `Request ${product.displayTitle} as an A3 raised-relief geological map object by ZMI. Production and delivery details are confirmed before payment.`,
    altText: `${product.title} illustrative mockup of an A3 raised-relief geological map for ${place}, ${source}.`,
    metaLine: `${source} · ${product.province || "Zimbabwe"} · A3 · Printed to order`,
    whatItShows,
    whatYouReceive: `You receive an A3 raised-relief map object of ${place}, printed to order after confirmation.`,
    sourceNote: `This product is connected to catalogue source reference ${source}. The reference identifies the listed area and archive context; the product itself is a physical raised-relief map object.`,
    imageDisclosure: product.renderCaption,
    whatsappText: `Hello ZMI Relief Maps. I want to request the ${product.displayTitle}, A3, from US$400.95. Source reference: ${source}. Please confirm production and delivery details.`,
  };
}
