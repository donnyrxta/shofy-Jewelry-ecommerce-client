# Premium + Data Gate Report

Date: 2026-12-06
Project: 01GOLD / ZMI relief-map shop
Repository: `/home/gully/work/shofy-jewelry-ecommerce-client`
Approved data ceiling for this pass: **under 100 MB**

## Gate status

**APPROVED TO PROCEED — read-only gate work complete.**

No application code, product data, image assets, dependencies, deployment configuration, or external services were changed during this gate. Source edits may be made in the checkout, but all dependency installation, builds, previews, browser checks, performance checks, and deployment must run through the existing Cloudflare Pages project.

## 1. Repository state

- Branch: `zmi-relief-maps`
- HEAD: `7d64735` — `Use supplied product media and map overlays`
- Working tree: clean at inspection time.
- Framework: Next.js 13.2.4, React 18.2.0, Pages Router.
- Export artifacts already present: `.next/` approximately 29 MB; `out/` approximately 6.3 MB.
- Local dependencies already present: `node_modules/` approximately 635 MB.
- No repository-local `AGENTS.md` was found; `/home/gully/AGENTS.md` governs workspace handling.

## 2. Data ledger and transfer estimate

The existing ledger records approximately 21.1 MiB of earlier observed interface delta, with approximately 0.052 MB of intentional project transfer. Its counters are explicitly marked uncertain because background traffic was present.

For this gate, the only network-backed actions were compact live-site inspection and compact policy/conversion research. The live-site scrape included one screenshot response; no binary asset was downloaded into the repository. Based on returned payload sizes and the capped output, the additional intentional transfer is conservatively estimated at **under 5 MB**.

- Prior observed interface delta: approximately 21.1 MiB, attribution uncertain.
- Prior intentional transfer: approximately 0.052 MB.
- This gate's intentional web research estimate: less than 5 MB.
- Conservative cumulative observed/estimated total: **less than 27 MB**.
- Approved ceiling: 100 MB.
- Remaining headroom before the approved ceiling: **more than 73 MB**.
- Stop threshold for the project brief remains 180 MB absolute project ceiling; no action here approaches it.

The current interface counters cannot be used as an exact delta because the interface counter values changed baseline between observations. Future network actions must continue to be logged as estimates unless a stable before/after measurement is available.

Deferred to an unmetered window or a separately approved action:

- New fonts, icon packs, design systems, or UI kits.
- Full reference-site asset downloads.
- Browser/runtime installation.
- Large image batches or archive uploads.
- Full repository fetches or history downloads.
- Any deployment or asset-heavy preview until the cloud build path is used and the transfer estimate is recorded.

## 3. Local dependency and cache status

- `next` executable is present locally.
- `yup` is present locally; the earlier offline-install warning is not currently blocking local module resolution.
- npm cache verification completed locally; the cache is approximately 1.72 GB before garbage collection and was not used to download new packages for this report.
- No package installation or dependency upgrade is required to begin the next local pass.
- `bootstrap` remains part of the existing app because the Shofy layout uses its grid classes. Removing it is outside this gate and should be considered only after a measured bundle review.

## 4. Shofy component map

### Shell and shared state

- `src/pages/_app.jsx` — Bootstrap CSS, relief styles, Redux provider, cart provider.
- `src/components/relief/ReliefLayout.jsx` — header, page content, footer, cart drawer.
- `src/components/relief/CartContext.jsx` — local cart state and persistence.
- `src/components/relief/CartDrawer.jsx` — order-request drawer and keyboard close behavior.

### Brand and navigation

- `src/layout/headers/header-2.jsx` — announcement bar, desktop header, search, basket, mobile menu.
- `src/layout/footers/footer.jsx` — ZMI footer, ordering links, disclaimer, contact paths.
- Existing brand assets: `public/assets/brand/`.

### Storefront and product presentation

- `src/pages/index.jsx` — home/flagship presentation.
- `src/components/relief/ReliefHero.jsx` — Kwekwe flagship hero.
- `src/components/relief/ReliefFeatureStrip.jsx` — trust and process strip.
- `src/components/relief/ReliefProductGrid.jsx` — catalogue grid.
- `src/components/relief/ReliefProductCard.jsx` — catalogue card.
- `src/pages/shop.jsx` — catalogue page.
- `src/pages/search.jsx` — query-filtered catalogue.
- `src/pages/product-details/[id].jsx` — product detail and request action.

### Order flow

- `src/pages/cart.jsx` — basket review.
- `src/pages/checkout.jsx` — structured order request.
- `src/pages/order-request-sent.jsx` — confirmation and copy fallback.
- `src/data/catalog/order-request.js` — validation, message construction, reference generation.
- `src/data/catalog/catalogue-adapter.js` — product access and search.
- `src/data/catalog/relief-maps.js` and `product-schema.js` — catalogue source and Shofy shape.

## 5. Customer routes to preserve

- `/`
- `/shop`
- `/search?q=...`
- `/product-details/[id]`
- `/cart`
- `/checkout`
- `/order-request-sent`
- `/contact`
- `/404`

The storefront's current ordering model is an order request followed by manual confirmation and a Linkwa payment link. The advert must send people to the same model rather than imply an instant card transaction.

## 6. Template features to hide from the customer path

The following should remain absent or inaccessible in the final customer journey:

- Jewellery categories, jewellery copy, and jewellery imagery.
- Stripe and other unused payment integrations.
- Google OAuth, login, wishlist, compare, coupons, and customer accounts.
- Fake reviews, ratings, sales counts, stock counts, countdowns, and promotional scarcity.
- Generic Shofy blog, beauty, fashion, or product-demo content.
- External Shofy backend calls.
- Any unverified map legend, terrain detail, ownership claim, mineral-grade claim, reserve claim, or investment return claim.

## 7. Verified source facts and open unknowns

### Verified from the live shop and related ZMI pages

- The shop presents 3D-printed raised-relief geological maps of Zimbabwe.
- The featured product is the Kwekwe Gold Belt relief map.
- The displayed price is from US$400.
- The displayed format is A3.
- The product is printed to order.
- Delivery is excluded from the displayed starting price.
- The shop provides a human contact path through phone and WhatsApp.
- ZMI states that its desktop context does not establish title, grade, resources, or reserves and does not replace fieldwork, assays, or qualified professional review.
- ZMI describes a manual order process culminating in confirmation and a manually sent Linkwa payment link.

### Inferred or still unknown

- Exact final print material, weight, finish, dimensions beyond A3, packaging, delivery pricing, delivery lead time, returns, and warranty terms require confirmation before being stated in an advert.
- Whether every catalogue image is an accurate relief render, a source-sheet presentation, or a concept image must remain explicit per product.
- The provided concept image is a visual quality reference; it is not evidence of a verified Kwekwe terrain render.
- No customer testimonial, review count, award, sales count, or scarcity claim is verified for advertising use.

## 8. Premium visual system proposal

Use the approved local system from the brief:

- Background: `#F7F7F2`
- Primary text: `#202626`
- Accent: `#F3A00A`
- Body/display type: Arial unless the existing Shofy typography is retained deliberately.

The advert and landing page should use one idea per screen: the relief as a physical object. The visual language should be quiet, tactile, and precise:

1. Product appears in the first frame.
2. Three-quarter product view dominates the composition.
3. Surface relief, edge profile, and matte material carry the visual proof.
4. Warm paper ground, dark slab edge, soft upper-left light, and restrained amber accent.
5. No gradients, glass cards, fake luxury badges, generic mining stock, emoji, noisy map legends, or unnecessary animation.
6. One primary CTA: `View the relief` or `Request order`.
7. Price, A3 size, printed-to-order status, and delivery exclusion remain readable.
8. Product imagery must be visually consistent; source-sheet presentations must be labelled as such, and concept/render status must not be concealed.

## 9. Product image implementation plan

Use existing local assets first. Current public product media includes `public/products/media/`, `public/products/mockups/`, and catalogue/map assets already in the repository. Inspect and classify each asset locally before assigning it to paid creative.

Priority order:

1. Verified finished product photography, if available locally.
2. A clearly labelled source-sheet presentation for the Kwekwe product.
3. A clearly labelled render only when the underlying map data, geographic bounds, elevation source, vertical exaggeration, and reproducible pipeline are recorded.
4. Concept imagery only as an internal style reference, never as proof of a finished product.

For any render used on the landing page or in an advert, carry the appropriate disclosure:

> Image shown is a render, not a photograph of a finished print.

If terrain is exaggerated, state the recorded factor. Do not invent geographic relief or present a concept render as cartographically verified.

## 10. Conversion additions for boosted traffic

The advert should land on a page matching the creative exactly:

- Kwekwe Gold Belt name.
- `A3 · From US$400`.
- `Printed to order`.
- `Delivery excluded`.
- One main CTA to request or view the order.
- Four-step ordering explanation:
  1. Choose the relief map.
  2. Send a structured order request.
  3. Confirm details and receive a manual Linkwa payment link.
  4. Printing begins after payment confirmation.
- Provenance strip:
  - Source: archived geological survey sheet.
  - Rendered as a raised-relief object.
  - Printed to order by Zimbabwe Mining Intelligence.
- Custom-area path: name, WhatsApp, area/nearest town, optional coordinates, notes.
- FAQ covering what the map is, whether imagery is a render or finished print, payment, custom areas, what the relief shows, and what it does not prove.
- Mobile sticky CTA that does not obscure content.
- No fake urgency or unsupported proof.

For the advert itself, use a 9:16 master with the product visible in the first three seconds, captions for sound-off playback, and a clear final URL/CTA. Produce 4:5 and 1:1 crops from the same master for feed placements.

## 11. Cloud execution path

The authenticated Cloudflare account contains the existing Pages project:

- Project: `zmi-relief-maps`
- Pages URL: `https://zmi-relief-maps.pages.dev`
- Source: GitHub `donnyrxta/shofy-Jewelry-ecommerce-client`
- Production branch: `zmi-relief-maps`
- Preview deployments: enabled for all branches.
- Build output: `out`
- Remote build command: `npm ci --ignore-scripts --no-audit --no-fund && npm run build && npx next export`
- Latest verified remote deployment at inspection: successful production deployment for commit `7d64735e1ff1fc52d706c322a6d557c59deca147`.

Execution rule approved by the owner:

1. Edit source and documentation only in the existing checkout.
2. Commit and push the reviewed source change to the GitHub branch.
3. Let Cloudflare Pages perform dependency installation, build, export, and preview deployment remotely.
4. Review the resulting preview URL with the configured cloud/browser inspection path.
5. Use the Cloudflare deployment logs and remote preview as the verification evidence.
6. Promote only after the preview and advert landing path are reviewed.

Do not run `npm install`, `npm ci`, `npm run build`, `next export`, local browser automation, Lighthouse, or a local preview server in this environment. Those commands are part of the remote Pages build or cloud verification path.

## 12. Skills, tools, and MCP use

Used for this gate:

- `brainstorming` — kept the creative task grounded in a concrete buyer moment and required a gate before production.
- `brandmd` — established the rule to use the live brand as the source of design tokens rather than inventing a visual system.
- `extract-design-language` — established reference-led visual review and numeric verification as the later frontend quality gate.
- `web-design-guidelines` — identified accessibility, focus, media, form, touch, and content requirements relevant to the landing page.
- `web-perf` — established the later LCP, CLS, INP, image, bundle, and request review.
- Local `read` and `bash` — inspected the branch, dependencies, routes, components, assets, cache, and ledger without downloads.
- Context MCP `web_scrape` — compact inspection of the live shop and related ZMI pages; one screenshot was returned for visual context and no binary asset was saved.
- Context MCP `web_search` — compact research of Meta creative/policy guidance and ecommerce trust/friction evidence.
- Cloudflare MCP `whoami`, OpenAPI search, and read-only Pages project inspection — confirmed the existing cloud build/deployment project and its remote build command without running a local workflow.

Not used because it would add no evidence at this gate or would spend data unnecessarily:

- Awwwards MCP — no need for a new visual reference; the supplied brief and live ZMI site define the direction.
- Cloudflare MCP write operations — no deployment was triggered; only read-only project metadata was required.
- GitHub MCP — local repository state was available and no remote tree inspection was needed.
- Browser control MCP — the live page was inspected through the compact web scraper; local browser staging belongs to the implementation/verification gate.
- Designlang execution — code was not changed and no local preview was started; run it after the visual pass against the selected reference and built page.
- Lighthouse or a performance trace — local execution is explicitly deferred; run cloud verification after a preview deployment.

## 13. Risks to Apple-level polish

1. The current app has a broad Shofy dependency surface; unused template CSS/JS can undermine speed and visual coherence.
2. A concept relief render can create a strong visual impression while overstating product accuracy if it is not labelled.
3. The current manual order flow can convert well only if price, delivery, confirmation, and payment timing are clear before the form is submitted.
4. Boosted mobile traffic will expose spacing, menu, drawer, and tap-target defects quickly.
5. Multiple catalogue image families may have inconsistent camera angles, backgrounds, and truth status.
6. The advert can overpromise if it uses mining-investment language rather than object/value language.
7. The existing working tree must be checked before each implementation commit so unrelated changes are not bundled.

## 14. First reversible commit plan

1. Create a local implementation checkpoint containing only the approved advert/landing-page work and the gate report/ledger updates.
2. Keep all changes on `zmi-relief-maps`; do not rewrite history or touch the archive source.
3. First implementation slice: classify and select existing local product assets, repair any truthful labels, and add the advert landing content.
4. Second slice: tune the shared visual system and mobile CTA/order path.
5. Commit each source slice separately so any visual or copy decision can be reverted without losing the existing commerce flow.
6. Push the reviewed commit and let Cloudflare Pages build the preview remotely.
7. Review the cloud preview at 360/390/768/1024/1440 through the available browser inspection path, then record remote build, accessibility, and performance evidence.
8. Promote only after the cloud verification evidence is recorded and the data ledger remains below the approved budget.

## Gate conclusion

The project has enough source code, local assets, cloud build configuration, and verified product claims to proceed without a local dependency or browser workflow. The approved next step is a cloud-verified, evidence-led advert/landing-page implementation using the existing ZMI palette and truthful Kwekwe product presentation. The next gate must report the remote build result, cloud preview routes reviewed, image truth labels, and updated transfer estimates before production promotion.
