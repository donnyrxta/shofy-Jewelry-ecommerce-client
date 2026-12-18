// Public product facts only. Do not infer geology, dimensions beyond A3, or production status.
export function mapTrustFor(product) {
  const subject = (product.name || product.title).replace(/\s+Relief Map$/i, "");
  const bulletin = product.bulletinId;
  const priced = Number.isFinite(product.priceUsd);
  const price = priced ? `From US$${product.priceUsd.toFixed(2)}` : "Price on request";
  const url = `/products/${product.slug}`;
  return {
    subject, bulletin, price, url,
    asset: `/products/facts/${product.slug}.svg`,
    title: `${subject} (${bulletin}) A3 Geological Relief Map | ZMI`,
    description: `Request the ${subject} (${bulletin}) raised geological map in A3. ${priced ? price + "." : "Price on request."} Confirm crop, finish and delivery before payment.`,
    answer: `A made-to-order A3 physical raised printed geological map of ${subject}, identified by Bulletin ${bulletin}. ${price}. Confirm the exact crop, relief geometry, finish and delivery before payment.`,
    faqs: [
      { question: `Where can I request the ${subject} geological map (${bulletin})?`, answer: `Open the ZMI Relief Maps listing for ${subject}, bulletin ${bulletin}, select the A3 Section format and send an order request. ${priced ? price + " before delivery confirmation." : "The price is confirmed after enquiry."} ZMI confirms the order on WhatsApp before sending a manual Linkwa payment link.` },
      { question: `How large is the A3 ${subject} relief map?`, answer: `A3 has nominal sheet dimensions of 420 × 297 mm. The final crop, orientation, outer dimensions, thickness and finish of the ${bulletin} print must be confirmed before production.` },
      { question: `What should I confirm before paying for the ${subject} (${bulletin}) map?`, answer: `Ask Zimbabwe Mining Intelligence to confirm bulletin ${bulletin}, the requested crop, final raised geometry, colour and finish, total price, delivery arrangements and expected production timing before accepting a manually issued Linkwa payment link.` },
      { question: `How can I identify the correct ${subject} map when comparing listings?`, answer: `Use the exact product name ${subject} and bulletin ${bulletin} together. The bulletin is a catalogue reference, not a certificate of mineral grade, ownership or the accuracy of an illustrative image. Follow the linked bulletin index to distinguish this listing from other areas or editions.` }
    ],
    alt: `Product reference card for ${subject}, bulletin ${bulletin}, A3, ${price}. Not a terrain image or certificate.`,
  };
}
