# Shofy component map

Baseline: `aa01b20e99ce80411b19fa8c34970d3b2e6046e1`.

## Keep and adapt

- `src/layout/headers/*`: desktop/mobile header and navigation
- `src/layout/wrapper.jsx`: shared shell and modal/cart mounting
- `src/components/hero-banner/home-hero-slider.jsx`: homepage hero structure
- `src/components/features/*`: feature strip structure
- `src/components/products/*`: card/grid composition, with jewellery/fashion-specific content removed
- `src/components/shop/*`: shop grid, filters and sorting where local fields support them
- `src/components/product-details/*`: gallery, detail hierarchy, quantity and related-map presentation
- `src/components/cart-wishlist/cart-area.jsx`, `cart-item.jsx`, `src/components/common/cart-mini-sidebar.jsx`: order-request basket foundation
- `src/components/common/error-msg.jsx` and `src/components/loader/*`: loading and error states
- `src/layout/footers/*`: footer structure, with template contact/content replaced
- `src/styles/index.scss`: responsive layout system, after token/content cleanup

## Adapt or replace

- `src/redux/api/apiSlice.js`: local catalogue base/query layer; no Shofy backend calls
- `src/redux/features/productApi.js`: local relief-map resolver behind existing hook names
- `src/redux/features/categoryApi.js`: local collections only
- `src/redux/features/brandApi.js`: local producer/category metadata or empty response
- `src/hooks/use-checkout-submit.js`: replace Stripe checkout with structured order intake
- `src/pages/checkout.jsx`: order-details form, no payment capture
- `src/components/checkout/*`: retain useful form/order layout, remove Stripe/coupon/auth assumptions
- `src/components/forms/*`: retain validation patterns; remove account/review/blog forms from customer path
- `src/components/seo.jsx`: real 01GOLD metadata and indexability
- `src/layout/headers/header-com/*`: remove demo category/menu content and unsupported destinations

## Hide from customer path

- Wishlist and compare
- Coupons and countdowns
- Reviews and ratings
- Login, registration and profile/account pages
- Blog and template social feeds
- Fashion, beauty, electronics and jewellery-specific homepage sections
- External Shofy backend, Stripe and Google OAuth

## Delete only after replacement is verified

- No source deletion is required in the first adapter checkpoint. Unsupported code can remain unreachable until route and build validation prove the replacement path.
