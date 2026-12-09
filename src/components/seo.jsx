import Head from "next/head";
import { absoluteUrl, organizationSchema, websiteSchema } from "@/data/catalog/seo-content";

export default function SEO({
  pageTitle = "Raised Printed Geological Maps of Zimbabwe | ZMI",
  description = "ZMI raised printed geological maps turn Zimbabwean bulletin subjects into tactile A3 prints with source-linked detail. Kwekwe Gold Belt B20 starts at US$400.95.",
  canonicalPath = "/",
  image = "/products/mockups/hard-rock-1200.webp",
  schemas = [],
  noIndex = false,
}) {
  const canonical = absoluteUrl(canonicalPath);
  const imageUrl = absoluteUrl(image);
  const graph = { "@context": "https://schema.org", "@graph": [organizationSchema(), websiteSchema(), ...schemas].map(({ "@context": _context, ...schema }) => schema) };
  return <Head>
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
    <meta name="robots" content={noIndex ? "noindex, follow" : "index, follow"} />
    <meta name="theme-color" content="#F7F7F2" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <link rel="canonical" href={canonical} />
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <link rel="icon" href="/assets/brand/ZMI_favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="ZMI Relief Maps" />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={imageUrl} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={pageTitle} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={imageUrl} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  </Head>;
}
