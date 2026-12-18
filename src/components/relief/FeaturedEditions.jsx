import Link from "next/link";
import { highlights, priceLabel } from "@/data/catalog/discovery";
import { Study } from "./ReliefStudies";

const formatDetails = ["concept-macro", "catalogue-07", "catalogue-11"];

export default function FeaturedEditions({ shop = false }) {
  return <div className="feature-cards">{highlights.map((product, index) =>
    <article key={product.slug} className={shop ? "zmi-product-card" : undefined}>
      <Link href={`/products/${product.slug}`} className="feature-card">
        <Study name={formatDetails[index]} decorative sizes={shop ? "(max-width: 600px) 95vw, 33vw" : "(max-width: 600px) 95vw, 24vw"} />
        <span className="bulletin">Bulletin {product.bulletinId}</span>
        <div><h3>{product.copy.sourceSubject}</h3><span>{priceLabel(product)}</span></div>
      </Link>
    </article>
  )}</div>;
}
