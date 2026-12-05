import { useGetAllProductsQuery } from "@/redux/features/productApi";
import ReliefProductCard from "./ReliefProductCard";

export default function ReliefProductGrid({ limit }) {
  const { data, isLoading, isError } = useGetAllProductsQuery();
  const products = data?.data ?? [];
  if (isLoading) return <div className="container zmi-state">Loading relief maps…</div>;
  if (isError) return <div className="container zmi-state">The relief catalogue could not be loaded.</div>;
  return <div className="container"><div className="zmi-product-grid">{(limit ? products.slice(0, limit) : products).map((product) => <ReliefProductCard key={product._id} product={product} />)}</div></div>;
}
