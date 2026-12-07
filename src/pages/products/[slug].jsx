import ProductDetailsPage from "@/pages/product-details/[id]";
import { getCatalogueProduct, getCatalogueProducts, getRelatedCatalogueProducts } from "@/data/catalog/catalogue-adapter";

export default function ProductSlugPage(props) {
  return <ProductDetailsPage {...props} canonicalPath={`/products/${props.product.slug}`} />;
}

export function getStaticPaths() {
  return { paths: getCatalogueProducts().map((product) => ({ params: { slug: product.slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const product = getCatalogueProduct(params.slug);
  return { props: { product: product || null, related: product ? getRelatedCatalogueProducts(product._id) : [] } };
}
