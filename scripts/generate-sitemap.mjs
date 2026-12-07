import { writeFileSync } from "node:fs";
import { getCatalogueProducts } from "../src/data/catalog/catalogue-adapter.js";

const site = "https://shop.miningintelligence.co.zw";
const urls = [
  ["/", "1.0"],
  ["/shop", "0.9"],
  ["/contact", "0.7"],
  ["/corporate", "0.7"],
  ["/checkout", "0.6"],
  ...[...new Set(getCatalogueProducts().map((product) => product.bulletinId.toLowerCase()))].map((bulletin) => [`/sources/${bulletin}`, "0.7"]),
  ...getCatalogueProducts().map((product) => [`/products/${product.slug}`, "0.8"]),
];
const lastmod = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([path, priority]) => `  <url><loc>${site}${path}</loc><lastmod>${lastmod}</lastmod><priority>${priority}</priority></url>`).join("\n")}
</urlset>
`;
writeFileSync("public/sitemap.xml", xml);
console.log(`SITEMAP GENERATED — ${urls.length} URLs`);
