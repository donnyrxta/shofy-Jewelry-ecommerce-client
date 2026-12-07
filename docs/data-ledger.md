# Data ledger

Network ceiling: 200 MB. Warning threshold: 150 MB. Hard stop: 180 MB.

Interface baseline before implementation actions (wlp2s0):

- RX: 707,005,061 bytes
- TX: 517,366,480 bytes

Prior observed session delta from Gate 1: approximately 21.1 MiB of interface traffic, with uncertain ambient/background attribution. Intentional project transfer recorded before this implementation: approximately 0.052 MB.

| Timestamp | Action | Purpose | Estimated | Measured download | Measured upload | Running total | Reusable output | Avoidable? |
|---|---|---|---:|---:|---:|---:|---|---|
| Gate 1 | Local audit and cached dry-run | Establish repository, cache and compatibility facts | 0 MB intentional | 0 MB intentional | 0 MB intentional | ~0.052 MB intentional; ~21.1 MiB observed interface delta | Local audit notes and cache | No |
| 2026-12-05 | Shofy reference HTML fetch | Confirm named reference remains reachable | <1 MB | measured in prior session; no asset fetch | negligible | included in observed session delta | `/tmp/shofy-reference.html` | No |
| 2026-12-05 | `npm ci --offline --ignore-scripts --no-audit --no-fund` | Establish local install without network | 0 MB | ~0.001 MB counter delta | ~0.002 MB counter delta | unchanged for intentional transfer | `/tmp/shofy-npm-ci.log` | No |

The offline install previously stopped with `ENOTCACHED` for `yup@1.1.1`; no online fallback occurred at that time. A later local inspection found `yup` present in `node_modules`, so no package download is currently required.

## Gate 2 — 2026-12-06

- Local repository, dependency/cache, route, component, and asset inspection: 0 MB intentional transfer.
- Compact live-site inspection of `https://shop.miningintelligence.co.zw/` and related ZMI pages, including one screenshot response: estimated under 3 MB; no binary asset saved to the repository.
- Compact policy and conversion research through Context MCP: estimated under 1 MB.
- Total additional intentional transfer estimate: under 5 MB.
- Conservative cumulative observed/estimated total: under 27 MB, below the approved 100 MB ceiling.
- Exact interface-counter delta unavailable because the wireless interface counters changed baseline between observations; future actions remain estimates unless a stable before/after counter is available.
- Reusable output: `docs/premium-data-gate-report.md` and the existing local checkout/assets.
- No package install, browser download, deployment, or archive upload occurred.
- Read-only Cloudflare MCP account/project discovery: estimated under 0.1 MB; confirmed Pages project `zmi-relief-maps`, GitHub source branch `zmi-relief-maps`, remote build command, and latest successful deployment metadata.
- Cloud-first rule confirmed by owner: no local `npm install`, `npm ci`, build, export, browser automation, Lighthouse, or local preview server. Remote Pages build and cloud preview verification are the execution path.
