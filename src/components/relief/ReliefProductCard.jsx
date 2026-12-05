import Link from "next/link";
import Image from "next/image";

export default function ReliefProductCard({ product }) {
  const requestOnly = !Number.isFinite(product.priceUsd);
  return <article className="zmi-product-card">
    <Link href={`/product-details/${product._id}`} className="zmi-product-image">
      <Image src={product.img} alt={`${product.title} geological map`} width={1200} height={800} />
    </Link>
    <div className="zmi-product-body">
      <p className="zmi-card-kicker">{product.children}</p>
      <h3><Link href={`/product-details/${product._id}`}>{product.title}</Link></h3>
      <p className="zmi-card-meta">A3 · {requestOnly ? "Request this area" : "From US$400"}</p>
      <Link className="zmi-card-link" href={`/product-details/${product._id}`}>{requestOnly ? "REQUEST THIS AREA ↗" : "VIEW THE RELIEF ↗"}</Link>
    </div>
  </article>;
}
