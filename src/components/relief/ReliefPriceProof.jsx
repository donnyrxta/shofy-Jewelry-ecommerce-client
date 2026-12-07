export default function ReliefPriceProof({ product }) {
  return <section className="zmi-price-proof" aria-labelledby="price-proof-title">
    <div><p className="zmi-eyebrow">Why the price is specific</p><h2 id="price-proof-title">A source, a sheet, a physical object.</h2><p>The displayed Section price is for the current A3 order-request format; the Plate and Slab figures are shown as enquiry anchors until their physical specifications are confirmed. The map area, bulletin reference, production details and delivery are confirmed directly before a manual Linkwa payment link is sent.</p></div>
    <dl><div><dt>Area</dt><dd>{product.area}</dd></div><div><dt>Source</dt><dd>{product.bulletinId}</dd></div><div><dt>Format</dt><dd>A3</dd></div><div><dt>Payment</dt><dd>Manual confirmation</dd></div></dl>
  </section>;
}
