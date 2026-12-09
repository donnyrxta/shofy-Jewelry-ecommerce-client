import Link from "next/link";

export default function ReliefSources({ product }) {
  return <section className="zmi-sources" aria-labelledby="sources-title">
    <div><p className="zmi-eyebrow">Source and raised detail</p><h2 id="sources-title">{product.copy?.sourceSubject || product.area}, tied to {product.bulletinId}.</h2><p>The bulletin and area identify this raised printed geological map. The final crop, tactile relief geometry, finish and delivery are confirmed before payment; the source reference stays attached to the order request.</p></div>
    <dl><div><dt>Map area</dt><dd>{product.area}</dd></div><div><dt>Bulletin reference</dt><dd>{product.bulletinId}</dd></div><div><dt>Category</dt><dd>{product.children}</dd></div><div><dt>Current format</dt><dd>A3 raised printed geological map · made to order</dd></div></dl>
    <p className="zmi-sources-link"><Link href={`/sources/${product.bulletinId.toLowerCase()}`}>See products with this bulletin reference ↗</Link></p>
  </section>;
}
