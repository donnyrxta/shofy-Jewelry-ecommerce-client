import { useMemo, useState } from "react";
import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";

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

  return <ReliefLayout><SEO pageTitle="Relief Maps" /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / The collection</p><h1>Geological relief maps of Zimbabwe.</h1><p className="zmi-section-lede">Nine printable map areas. One priced flagship, with the remaining areas available for production and price confirmation.</p></div>
    <div className="zmi-shop-toolbar"><p><strong>{visible.length}</strong> {visible.length === 1 ? "map area" : "map areas"}</p><div><label>Collection<select value={collection} onChange={(event) => setCollection(event.target.value)}>{collections.map((item) => <option key={item}>{item}</option>)}</select></label><label>Sort by<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="name">Area name</option><option value="priced">Priced first</option></select></label></div></div>
    <ReliefProductGrid products={visible} />
    <section className="zmi-shop-custom"><p className="zmi-eyebrow">Your own ground</p><h2>Need another map area?</h2><p>Send the nearest town, claim area or optional coordinates. We will confirm the source and production details before payment.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></section>
  </div></main></ReliefLayout>;
}
