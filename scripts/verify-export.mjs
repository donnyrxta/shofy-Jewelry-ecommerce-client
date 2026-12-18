import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";

const out = path.resolve(process.cwd(), "out");
const routes = ["index.html", "shop.html", "cart.html", "checkout.html", "contact.html", "corporate.html", "search.html", "order-request-sent.html", "404.html"];
for (const bulletin of [...new Set(getCatalogueProducts().map((product) => product.bulletinId.toLowerCase()))]) routes.push(`sources/${bulletin}.html`);
for (const product of getCatalogueProducts()) {
  routes.push(`product-details/${product._id}.html`);
  routes.push(`products/${product.slug}.html`);
}
for (const route of routes) assert.equal(existsSync(path.join(out, route)), true, `missing exported route: ${route}`);
const publicImages = new Set();
const titles = new Set(), descriptions = new Set();
const sitemap = readFileSync(path.join(out, "sitemap.xml"), "utf8");
assert.doesNotMatch(sitemap, /checkout|order-request-sent|\/cart<|\/search<|product-details/);
for (const route of routes) {
  const markup = readFileSync(path.join(out, route), "utf8");
  for (const [, src] of markup.matchAll(/<img[^>]*?\ssrc="(\/[^"]+)"/g)) {
    assert.ok(existsSync(path.join(out, src)), route + " missing " + src);
  }
  assert.doesNotMatch(markup, /www.facebook.com\/tr\?|fbq\('init'/);
}
for (const product of getCatalogueProducts()) {
  const factPath = `products/facts/${product.slug}.svg`;
  assert.ok(existsSync(path.join(out, factPath)), `missing reference card: ${factPath}`);
  const fact = readFileSync(path.join(out, factPath), "utf8");
  assert.ok(fact.includes(product.bulletinId), `wrong bulletin in ${factPath}`);
  assert.match(fact, /Not a geological certificate/);
  const html = readFileSync(path.join(out, `products/${product.slug}.html`), "utf8");
  assert.ok(html.includes(`/${factPath}`), `card not linked on ${product.slug}`);
  assert.match(html, /First-time buyer guide/);
  assert.match(html, /og:image:alt/);
  assert.ok(html.includes(product.thumbnail), `thumbnail not linked on ${product.slug}`);
  assert.match(html, /data-map-gallery/);
  const canonical = "https://shop.miningintelligence.co.zw/products/" + product.slug;
  assert.ok(html.includes('rel="canonical" href="' + canonical + '"'));
  assert.ok(sitemap.includes("<loc>" + canonical + "</loc>"));
  assert.ok(html.includes("/sources/" + product.bulletinId.toLowerCase()));
  assert.match(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || "", new RegExp(product.bulletinId));
  titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
  descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)?.[1]);
  const json = html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/)?.[1];
  const graph = JSON.parse(json)["@graph"];
  const schema = graph.find(node => node["@type"] === "Product");
  assert.equal(schema.url, canonical);
  assert.ok(graph.some(node => node["@type"] === "BreadcrumbList"));
  assert.equal(graph.find(node => node["@type"] === "FAQPage").mainEntity.length, (html.match(/<summary>/g) || []).length);
  assert.equal(schema.offers.price, "400.95");
  assert.equal(schema.offers.priceCurrency, "USD");
  assert.equal(schema.offers.availability, undefined);
  const label = "From US$400.95";
  assert.ok(fact.includes(label), factPath);
  assert.ok(readFileSync(path.join(out, product.thumbnail), "utf8").includes(label));
  for (const route of [`products/${product.slug}.html`, `product-details/${product._id}.html`]) {
    const main = readFileSync(path.join(out, route), "utf8").match(/<main[\s\S]*?<\/main>/)[0];
    for (const price of [label, "US$780.95", "US$1,950.95"]) assert.ok(main.includes(price), route + " missing " + price);
    assert.equal((main.match(/type="radio"/g) || []).length, 3);
    assert.doesNotMatch(main, /Price on request|Price confirmed after request|Ask for a quote on WhatsApp/i);
  }
  const source = readFileSync(path.join(out, `sources/${product.bulletinId.toLowerCase()}.html`), "utf8");
  assert.ok(source.includes(label), product.slug);
  assert.ok(html.includes("https://shop.miningintelligence.co.zw/products/" + product.slug));
  for (const image of product.imageURLs) {
    assert.match(image.url, /^\/products\/(identity\/[^/]+\/(cover|format)\.svg|facts\/[^/]+\.svg|mockups\/(hard-rock|coal|mineral)-1200\.webp)$/);
    assert.equal(/sheet-1200|source|render\.webp/i.test(image.url), false, `source image exposed: ${image.url}`);
    const file = path.join(process.cwd(), "public", image.url);
    assert.equal(existsSync(file), true, `missing product image: ${image.url}`);
    assert.equal(existsSync(path.join(out, image.url)), true, `image absent from export: ${image.url}`);
    assert.ok(statSync(file).size < 500_000, `product image is too large: ${image.url}`);
    publicImages.add(image.url);
  }
  assert.equal("sourceAssets" in product, false, `${product.title} leaked archive source metadata`);
}
assert.equal(new Set(getCatalogueProducts().map(product => product.thumbnail)).size, getCatalogueProducts().length);
assert.ok(publicImages.size >= getCatalogueProducts().length * 3, "missing unique identity, size or reference assets");
assert.equal(existsSync(path.join(out, "products/maps")), false, "private per-map/source image directory leaked into export");
for (const set of [titles, descriptions]) {
  assert.equal(set.size, getCatalogueProducts().length);
  assert.ok(!set.has(undefined));
}
const home = readFileSync(path.join(out, "index.html"), "utf8");
assert.match(home, /raised printed geological maps of Zimbabwe/i);
assert.match(home, /Know your/i);
assert.match(home, /Feel its depth/i);
assert.match(home, /Explore the Collection/);
assert.match(home, /Format illustration/);
assert.ok(home.includes("/products/media/zmi-hero.webp"));
assert.match(home, /ZMI_primary_stacked\.svg/);
assert.match(home, /FAQPage/);
assert.match(home, /sitemap/);
assert.doesNotMatch(home, /\/products\/maps\/kwekwe-gold-belt\/render\.webp/);
assert.doesNotMatch(home, /\/demo\//i);
console.log(`EXPORT CHECKS PASSED — ${routes.length} routes, ${getCatalogueProducts().length} products`);
