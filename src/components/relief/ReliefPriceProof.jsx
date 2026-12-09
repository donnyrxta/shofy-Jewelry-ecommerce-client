export default function ReliefPriceProof({ product }) {
  return <section className="zmi-price-proof" aria-labelledby="price-proof-title">
    <div><p className="zmi-eyebrow">What the request confirms</p><h2 id="price-proof-title">A source, a raised print, a clear next step.</h2><p>{product.copy?.sourceSubject || product.area} stays tied to {product.bulletinId}. The Section price is for the current A3 order-request format; Plate and Slab figures are enquiry anchors until their specifications are confirmed. Final crop, relief geometry, finish and delivery are checked before a manual Linkwa payment link is sent.</p></div>
    <dl><div><dt>Area</dt><dd>{product.area}</dd></div><div><dt>Source</dt><dd>{product.bulletinId}</dd></div><div><dt>Format</dt><dd>A3</dd></div><div><dt>Payment</dt><dd>Manual confirmation</dd></div></dl>
  </section>;
}
