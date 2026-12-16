# Map trust assets and search visibility
This change adds a factual, downloadable SVG reference card for every current public catalogue listing. These are information graphics, not product photography, certified documents or geological renderings. Cards contain the public catalogue subject, bulletin, collection, A3 format, price status and order caveat. The new shared buyer guide is visible on the homepage and both existing product routes. Per-product titles and descriptions, visible answers, additional FAQ entries, image alt metadata and unique SKU improve clarity. Existing prices, order links, source records and illustrative photo library are unchanged.

## Release checks
- Run `node --test scripts/map-trust.test.mjs` plus the existing gates in GATES.md.
- Run `npm run build && npx --no-install next export && node scripts/verify-export.mjs`.
- Inspect the homepage and product pages on mobile and desktop; compare source and duplicate-area listings, confirm card downloads and keyboard focus.
- Do not submit enquiry-only listings as purchasable merchant offers. No invented reviews, ratings, stock, certificates, shipping commitments, or geological claims.
- After production deployment verify rendered HTML, canonical URLs, sitemap, structured data and Pinterest verification; monitor Search Console.

## Remaining real-world evidence
Obtain source-derived terrain/colour renders cleared for public release, real photographs of finished prints, scale/detail shots, packaging, production proof and confirmed fulfilment/return policies. Keep generated lifestyle imagery separate and labelled. Review existing catalogue province assignments with the source custodian before using them in new copy; new cards omit those assignments. SVG cards are not intended as Open Graph raster images. Search ranking and AI citations are not guaranteed.
