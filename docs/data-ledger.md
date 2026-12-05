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

The offline install stopped with `ENOTCACHED` for `yup@1.1.1`; no online fallback occurred. The first local build remains blocked until the missing package is supplied in an unmetered window or through an approved bounded fetch.
