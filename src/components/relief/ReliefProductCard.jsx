import Link from "next/link";
import Image from "next/image";

export default function ReliefProductCard({ product, index = 0 }) {
  const requestOnly = !Number.isFinite(product.priceUsd);
  return <article className="zmi-product-card">
    <Link href={`/products/${product.slug}`} className="zmi-product-image" aria-label={`View ${product.displayTitle}`}>
      <Image src={product.img} alt={product.copy?.altText || `${product.title} illustrative mockup of an A3 raised-relief geological map`} width={1200} height={900} loading="lazy" sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw" />
      <span className="zmi-image-status">Illustrative mockup</span>
      <span className="zmi-card-number">{String(index + 1).padStart(2, "0")}</span>
      <span className="zmi-card-overlay"><strong>{product.displayTitle}</strong><small>{product.displaySubtitle}</small></span>
    </Link>
    <div className="zmi-product-body">
      <p className="zmi-card-kicker">{product.bulletinId} · {product.children}</p>
      <h3><Link href={`/products/${product.slug}`}>{product.displayTitle}</Link></h3>
      <p className="zmi-card-meta">{product.tags[1] || "Zimbabwe"} · A3 · Source sheet {product.bulletinId}</p>
      <p className="zmi-card-description">{product.copy?.shortDescription}</p>
      <div className="zmi-card-bottom"><strong>{requestOnly ? "Price confirmed after request" : `A3 · From US$${product.priceUsd.toFixed(2)}`}</strong><Link className="zmi-card-link" href={`/products/${product.slug}`} aria-label={`${requestOnly ? "Request" : "View"} ${product.displayTitle}`}>{requestOnly ? "Request area" : "View relief"}<span aria-hidden="true"> ↗</span></Link></div>
    </div>
  </article>;
}
