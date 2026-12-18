import { FormatGuide } from "@/components/relief/ReliefFormatSelector";
import Link from "next/link";
import { useRouter } from "next/router";
import SEO from "@/components/seo";
import FeaturedEditions from "@/components/relief/FeaturedEditions";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefSearch from "@/components/relief/ReliefSearch";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { Study } from "@/components/relief/ReliefStudies";
import { getCatalogueProducts, searchCatalogue } from "@/data/catalog/catalogue-adapter";
import { A3_START_USD, usd } from "@/data/catalog/pricing";
import { byCollection, collections, highlights } from "@/data/catalog/discovery";
import { itemListSchema } from "@/data/catalog/seo-content";

const products = getCatalogueProducts();

export default function ShopPage({ search = false }) {
  const router = useRouter();
  const { q, collection, sort } = router.query;
  const query = typeof q === "string" ? q.trim().slice(0, 80) : "";
  const selected = collections.find(group => group.id === collection);
  const sortedBy = ["name", "bulletin"].includes(sort) ? sort : "featured";
  const visible = [...byCollection(searchCatalogue(query), selected?.id)];
  if (sortedBy === "name") visible.sort((a, b) => a.title.localeCompare(b.title, "en"));
  if (sortedBy === "bulletin") visible.sort((a,b) => Number(a.bulletinId.slice(1)) - Number(b.bulletinId.slice(1)));

  const featured = !query && !search && !selected && sortedBy === "featured";
  const results = featured ? visible.filter(product => !highlights.includes(product)) : visible;

  function filter(key, value) {
    const params = { ...router.query, [key]: value };
    if (!value) delete params[key];
    router.replace({ pathname: router.pathname, query: params }, undefined, { shallow: true, scroll: false });
  }

  return <ReliefLayout>
    <SEO pageTitle={search ? "Search Zimbabwe Geological Maps | ZMI" : "Shop Zimbabwe’s A3 Raised Geological Maps | ZMI"} description={`Find a physical made-to-order A3 relief map by area or bulletin. Explore ${products.length} Zimbabwean geological editions from ${usd(A3_START_USD)} each, excluding delivery.`} canonicalPath={search ? "/search" : "/shop"} noIndex={search} schemas={search ? [] : [itemListSchema(products)]} />
    <main className="zmi-page"><div className="container">
      <div className="shop-intro">
        <div><p className="zmi-eyebrow">{products.length} editions · A3 · Made to order</p>
          <h1>{search ? "Search the maps." : "Explore the collection."}</h1>
          <p className="lede">A3 raised-relief maps from <strong>{usd(A3_START_USD)}</strong> each, excluding delivery. <a href="#formats">Compare formats</a></p>
          <ReliefSearch id="catalogue-search-page" action={search ? "/search" : "/shop"} query={query} collection={selected?.id} sort={sortedBy} />
        </div>
        <figure><Study name="catalogue-13" eager sizes="(max-width: 760px) 192px, 36vw" /><figcaption>Relief format illustration</figcaption></figure>
      </div>
      <div className="zmi-shop-toolbar" id="editions">
        <div aria-live="polite"><strong>{visible.length}</strong> {visible.length === 1 ? "edition" : "editions"}{query && <> for “{query}”</>}
          {(query || selected) && <Link className="zmi-text-link" href="/shop" scroll={false}>Clear filters</Link>}
        </div>
        <label>Collection<select value={selected?.id || ""} onChange={e => filter("collection", e.target.value)}>
          <option value="">All collections</option>{collections.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select></label>
        <label>Sort by<select value={sortedBy} onChange={e => filter("sort", e.target.value)}>
          <option value="featured">Featured</option><option value="name">Area name</option><option value="bulletin">Bulletin</option>
        </select></label>
      </div>
      {featured && <><p className="image-note shop-illustrations">Featured images illustrate the format.</p><FeaturedEditions shop /></>}
      {results.length ? <ReliefProductGrid products={results} /> : <div className="zmi-empty-state"><h2>No matching editions.</h2><p>Try a wider search or clear the collection filter.</p></div>}
      <FormatGuide shop />
      <section className="custom-panel">
        <div><h2>Looking for another area?</h2><p>Tell us the nearest town. We’ll check the available source artwork and physical format.</p></div>
        <Link className="zmi-button zmi-button-primary" href="/checkout">Request Your Area</Link>
      </section>
    </div></main>
  </ReliefLayout>;
}
