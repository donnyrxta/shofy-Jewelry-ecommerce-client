import Link from "next/link";
import Image from "next/image";

export default function ReliefProductCard({ product, index = 0 }) {
  const requestOnly = !Number.isFinite(product.priceUsd);
  return <article className="zmi-product-card">
    <Link href={`/product-details/${product._id}`} className="zmi-product-image" aria-label={`View ${product.title}`}>
      <Image src={product.img} alt={`${product.title} illustrative raised-relief mockup`} width={1200} height={900} loading="lazy" sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw" />
      <span className="zmi-card-number">{String(index + 1).padStart(2, "0")}</span>
      <span className="zmi-card-overlay"><strong>{product.title}</strong><small>{product.bulletinId} · {product.province || "Zimbabwe"}</small></span>
    </Link>
    <div className="zmi-product-body">
      <p className="zmi-card-kicker">{product.bulletinId} · {product.children}</p>
      <h3><Link href={`/product-details/${product._id}`}>{product.title}</Link></h3>
      <p className="zmi-card-meta">{product.tags[1] || "Zimbabwe"} · A3 · Mockup preview</p>
      <div className="zmi-card-bottom"><strong>{requestOnly ? "Price on request" : "From US$400"}</strong><Link className="zmi-card-link" href={`/product-details/${product._id}`} aria-label={`${requestOnly ? "Request" : "View"} ${product.title}`}>{requestOnly ? "Request area" : "View relief"}<span aria-hidden="true"> ↗</span></Link></div>
    </div>
  </article>;
}
