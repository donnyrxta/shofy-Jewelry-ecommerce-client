import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import ReliefProductCard from "./ReliefProductCard";

export default function ReliefProductGrid({ products, limit }) {
  const catalogue = products || getCatalogueProducts();
  const visibleProducts = limit ? catalogue.slice(0, limit) : catalogue;
  return <div className="zmi-product-grid">{visibleProducts.map((product, index) => <ReliefProductCard key={product._id} product={product} index={index} />)}</div>;
}
