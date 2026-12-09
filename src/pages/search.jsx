import Link from "next/link";
import { useRouter } from "next/router";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { searchCatalogue } from "@/data/catalog/catalogue-adapter";

export default function SearchPage() {
  const router = useRouter();
  const query = typeof router.query.q === "string" ? router.query.q : "";
  const products = searchCatalogue(query);
  return <ReliefLayout><SEO pageTitle="Search Zimbabwe Geological Relief Maps | ZMI Relief Maps" description="Search Zimbabwe raised printed geological maps by district, bulletin, province, gold belt, coalfield or mineral-belt source subject." canonicalPath="/search" noIndex /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / Search</p><h1>Find the ground you know.</h1><p className="zmi-section-lede">Search raised printed geological maps by area, bulletin, province, gold belt, coalfield or mineral-belt subject.</p></div>
    <form className="zmi-search-page-form" action="/search" method="get"><label htmlFor="catalogue-search-page">Search the map catalogue</label><div><input id="catalogue-search-page" key={query} name="q" defaultValue={query} placeholder="Try B20, Kwekwe, Midlands or coalfield" /><button className="zmi-button zmi-button-primary" type="submit">Search maps</button></div></form>
    <div className="zmi-search-summary" aria-live="polite">{query ? <p><strong>{products.length}</strong> {products.length === 1 ? "result" : "results"} for “{query}”</p> : <p>Browse all {products.length} source-referenced raised map subjects.</p>}</div>
    {products.length ? <ReliefProductGrid products={products} /> : <div className="zmi-empty-state"><h2>No map areas found.</h2><p>Try a broader area or province, or request a custom area directly.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></div>}
  </div></main></ReliefLayout>;
}
