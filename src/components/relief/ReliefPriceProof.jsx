export default function ReliefPriceProof({ product }) {
  return <section className="zmi-price-proof" aria-labelledby="price-proof-title">
    <div><p className="zmi-eyebrow">Before you pay</p><h2 id="price-proof-title">Know the full order details.</h2><p>{product.copy?.sourceSubject || product.area} stays tied to {product.bulletinId}. The A3 Section is the current order-request format. Plate and Slab are enquiry-only. We confirm the crop, relief, finish, full price and delivery before sending a manual Linkwa payment link.</p></div>
    <dl><div><dt>Area</dt><dd>{product.area}</dd></div><div><dt>Source</dt><dd>{product.bulletinId}</dd></div><div><dt>Format</dt><dd>A3</dd></div><div><dt>Payment</dt><dd>Manual confirmation</dd></div></dl>
  </section>;
}
