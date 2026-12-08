# Gates: ZMI premium storefront completion

OWNS: src/**, scripts/**, public/products/maps/**, docs/**, next.config.js, package.json, GATES.md

Scope: ship a truthful, responsive, premium ZMI relief-map storefront on the existing Shofy/Next.js static-export stack.

- [ ] G1: catalogue, naming, format and order-request regression tests pass
  CHECK: node --test scripts/catalogue-adapter.test.mjs scripts/order-request.test.mjs scripts/naming-layer.test.mjs scripts/format-options.test.mjs scripts/channel-offers.test.mjs scripts/campaign-offer.test.mjs scripts/product-copy.test.mjs
  EXPECT: # fail 0
  EVIDENCE: pending

- [ ] G2: the production static export contains every customer route and no broken local catalogue image
  CHECK: npm run build && npx --no-install next export && node scripts/verify-export.mjs
  EXPECT: EXPORT CHECKS PASSED
  EVIDENCE: pending

- [ ] G3: desktop and mobile browser checks pass for layout, search, cart and ordering
  CHECK: node scripts/browser-regression.mjs
  EXPECT: BROWSER REGRESSION PASSED
  EVIDENCE: pending

- [ ] G4: final visual review covers home, shop, product, cart, checkout and order-sent screens
  EVIDENCE: pending

- [ ] G5: channel, source and Tier 0 catalogue contracts pass
  CHECK: node --test scripts/channel-offers.test.mjs
  EXPECT: # fail 0
  EVIDENCE: pending

- [ ] G6: corporate and source routes are included in the generated export manifest
  CHECK: node scripts/verify-export.mjs
  EXPECT: EXPORT CHECKS PASSED
  EVIDENCE: pending
