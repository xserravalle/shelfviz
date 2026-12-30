# ShelfViz — Security, Threat Model & Privacy Baseline

ShelfViz protects small businesses whose operations and margins hinge on keeping inventory holdings, wholesale costs, and facility imagery private.

## 1. Key Assets & Threats
| Asset | Primary Threats | Mitigations |
| :--- | :--- | :--- |
| **Inventory Holdings & Valuations** | Cross-tenant IDOR leaks, privilege escalation by floor staff, unauthenticated QR scraping | App-layer `organization_id` scoping **+ PostgreSQL RLS**, server-side DTO cost redaction for `Associate`, **opaque random QR tokens** (`rk_...`) |
| **User Accounts & Sessions** | XSS token theft, credential stuffing, orphaned ex-employee sessions | **HttpOnly + Secure + SameSite=Lax** opaque DB-hashed sessions (no `localStorage` tokens), rate limiting, idle/absolute timeouts, **1-click Revoke All Sessions**, **RFC 6238 TOTP 2FA** (v1.2) |
| **Warehouse Imagery & Media** | Lingering photos of facilities/staff/security cameras, EXIF GPS leakage, malicious file uploads | Live AR frames stay **100% local RAM**. Uploads validate magic bytes + size, strip EXIF, store in private R2 under `tmp/`, **One-Shot delete immediately after review** (+ **24h R2 TTL failsafe**), 1-click delete for 360° panoramas |
| **Stock Ledger Integrity** | Race conditions, silent overwrites, prompt-injected AI mutations | Transactional `SELECT ... FOR UPDATE`, immutable append-only `stock_movements`, strict Zod JSON parsing of AI outputs, mandatory human confirmation |

## 2. Security Controls Matrix
- **Validation:** Every API boundary parses params, query, and body with shared `packages/shared` Zod schemas.
- **SQL Injection:** Parameterized Drizzle ORM queries only; zero string interpolation into SQL.
- **CSRF & Headers:** Origin check on state-changing requests; strict CSP, `HSTS`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Permissions-Policy: camera=(self)`.
- **Auditability:** Immutable `audit_logs` records auth revocations, warehouse edits, ledger postings, `media.deleted` events, and CSV/PDF exports.
- **AI Data Minimization:** Never send full SKU catalogs, cost valuations, or contact PII to external AI providers.

## 3. Secrets & Git Hygiene
- Real secrets belong strictly in `.env` / `.dev.vars` (gitignored) or Cloudflare Workers encrypted secrets.
- Enable **GitHub Secret Scanning + Push Protection** and **Dependabot alerts** on `xserravalle/shelfviz`.
- All seed data uses strictly fictional generic warehouse/distribution items and dummy contact values.
