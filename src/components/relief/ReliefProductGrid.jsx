import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import ReliefProductCard from "./ReliefProductCard";

export default function ReliefProductGrid({ limit }) {
  const products = getCatalogueProducts();
  const visibleProducts = limit ? products.slice(0, limit) : products;
  return <div className="container"><div className="zmi-product-grid">{visibleProducts.map((product) => <ReliefProductCard key={product._id} product={product} />)}</div></div>;
}
