import { useMemo, useState } from "react";
import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { itemListSchema } from "@/data/catalog/seo-content";

export default function ShopPage() {
  const products = getCatalogueProducts();
  const [collection, setCollection] = useState("All collections");
  const [sort, setSort] = useState("featured");
  const collections = ["All collections", ...new Set(products.map((product) => product.children))];
  const visible = useMemo(() => {
    const filtered = collection === "All collections" ? [...products] : products.filter((product) => product.children === collection);
    if (sort === "name") filtered.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "priced") filtered.sort((a, b) => Number(Number.isFinite(b.priceUsd)) - Number(Number.isFinite(a.priceUsd)) || a.title.localeCompare(b.title));
    return filtered;
  }, [collection, sort, products]);

  return <ReliefLayout><SEO pageTitle="Shop Raised Printed Geological Maps of Zimbabwe | ZMI" description={`Browse ${products.length} Zimbabwean bulletin subjects as A3 raised printed geological maps. Gold districts, coalfields and mineral belts, printed to order with source-linked detail.`} canonicalPath="/shop" schemas={[itemListSchema(products)]} /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / The collection</p><h1>Find the ground you know. In raised print.</h1><p className="zmi-section-lede">Browse {products.length} source-referenced map subjects by gold belt, coalfield, mineral belt or district. Every listing explains the area, bulletin and tactile A3 format. Kwekwe B20 starts at US$400.95; other areas are priced after a production request.</p><p className="zmi-section-lede">These are raised printed geological maps with source-linked detail, not flat posters. Public imagery is an illustrative mockup, not a finished-print photograph; final crop, relief geometry, finish and delivery are confirmed before payment.</p></div>
    <div className="zmi-shop-toolbar"><p><strong>{visible.length}</strong> {visible.length === 1 ? "map area" : "map areas"}</p><div><label>Collection<select value={collection} onChange={(event) => setCollection(event.target.value)}>{collections.map((item) => <option key={item}>{item}</option>)}</select></label><label>Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="name">Area name</option><option value="priced">Priced first</option></select></label></div></div>
    <ReliefProductGrid products={visible} />
    <section className="zmi-shop-custom"><p className="zmi-eyebrow">Your own ground</p><h2>Need another district or map subject?</h2><p>Send the nearest town, claim area or optional coordinates. We will check the source and confirm what raised detail can be produced before payment.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></section>
  </div></main></ReliefLayout>;
}
