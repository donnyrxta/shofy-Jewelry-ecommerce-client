import Link from "next/link";
import { priceLabel } from "@/data/catalog/discovery";

export default function ReliefProductCard({ product, index }) {
  const name = product.copy.sourceSubject;
  return <article className="zmi-product-card">
    <Link href={`/products/${product.slug}`} prefetch={false} aria-label={`View ${name}, ${product.bulletinId}, ${priceLabel(product)}`}>
      <div className="zmi-product-image">
        <img src={product.thumbnail} alt={product.mediaAssets[0].alt} width="1200" height="900" loading={index < 4 ? "eager" : "lazy"} decoding="async" />
      </div>
      <div className="edition-heading"><h3>{name}</h3><span>{product.bulletinId}</span></div>
      <p>{product.size} · {priceLabel(product)}</p>
    </Link>
  </article>;
}
