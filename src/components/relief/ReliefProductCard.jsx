import Link from "next/link";
import Image from "next/image";

export default function ReliefProductCard({ product }) {
  const requestOnly = !Number.isFinite(product.priceUsd);
  return <article className="zmi-product-card">
    <Link href={`/products/${product.slug}`} className="zmi-product-image" aria-label={`View ${product.title}, ${product.bulletinId}`}>
      <Image src={product.img} alt={product.mediaAssets[0].alt} width={1200} height={900} loading="lazy" sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw" />
      <span className="zmi-image-status">Listing identity</span>
    </Link>
    <div className="zmi-product-body">
      <p className="zmi-card-kicker">{product.bulletinId} · {product.children}</p>
      <h3><Link href={`/products/${product.slug}`}>{product.title} ({product.bulletinId})</Link></h3>
      <p className="zmi-card-meta">A3 · Made to order</p>
      <p className="zmi-card-description">{product.copy?.shortDescription}</p>
      <div className="zmi-card-bottom"><strong>{requestOnly ? "Request a quote" : `A3 · From US$${product.priceUsd.toFixed(2)}`}</strong><Link className="zmi-card-link" href={`/products/${product.slug}`} aria-label={`${requestOnly ? "Request" : "View"} ${product.title}, ${product.bulletinId}`}>{requestOnly ? "Request area" : "View relief"}<span aria-hidden="true"> ↗</span></Link></div>
    </div>
  </article>;
}
