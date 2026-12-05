# Backend replacement map

| Original | Replacement | Status |
|---|---|---|
| `GET /api/product/all` | Local relief-map catalogue adapter | Planned |
| `GET /api/product/{type}` | Local collection filter | Planned |
| `GET /api/product/offer` | Empty response; offers unsupported | Planned |
| `GET /api/product/popular` | Flagship-first deterministic ordering | Planned |
| `GET /api/product/top-rated` | Empty response; ratings unsupported | Planned |
| `GET /api/product/single-product/{id}` | Local product lookup by stable ID/slug | Planned |
| `GET /api/product/related-product/{id}` | Local verified catalogue relationships | Planned |
| Category endpoints | Local collections | Planned |
| Brand endpoint | Local producer metadata or empty response | Planned |
| Review endpoint | Disabled; reviews unsupported | Planned |
| Coupon endpoint | Disabled; coupons unsupported | Planned |
| Auth endpoints | Hidden; anonymous order intake | Planned |
| Stripe payment intent | Removed from customer path | Planned |
| Shofy order endpoints | Replaced by structured WhatsApp order request | Planned |
| Google OAuth | Removed from customer path | Planned |
