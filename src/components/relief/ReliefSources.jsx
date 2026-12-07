import Link from "next/link";

export default function ReliefSources({ product }) {
  return <section className="zmi-sources" aria-labelledby="sources-title">
    <div><p className="zmi-eyebrow">Sources</p><h2 id="sources-title">Open the index. Keep the process exact.</h2><p>Each product record publishes the map area and catalogue bulletin reference used to identify the source-backed listing. Production geometry, finishing and delivery are confirmed before payment.</p></div>
    <dl><div><dt>Map area</dt><dd>{product.area}</dd></div><div><dt>Bulletin reference</dt><dd>{product.bulletinId}</dd></div><div><dt>Category</dt><dd>{product.children}</dd></div><div><dt>Current format</dt><dd>A3 · printed to order</dd></div></dl>
    <p className="zmi-sources-link"><Link href={`/sources/${product.bulletinId.toLowerCase()}`}>See products with this bulletin reference ↗</Link></p>
  </section>;
}
