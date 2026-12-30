# ShelfViz Engineering & Security Invariants

These rules apply across the entire `shelfviz` monorepo. Every code change, migration, API route, and UI screen must uphold them.

## 1. Core Product Principles ("I Fight for the User")
- **Human-in-the-loop AI:** AI suggestions (catalog descriptions, candidate UOMs, reference vendor prices, and cycle-count photo estimates) are strictly **draft proposals** with provenance metadata (`source`, `timestamp`, `unverified` flag). Never let AI silently create, overwrite, or adjust inventory records or prices.
- **Anti-anchoring blind cycle counts:** In Blind Count mode, both the expected ledger quantity and any AI visual estimate must remain **hidden** until *after* the user submits their own initial count. Log all three values (`initial_qty`, `ai_estimate_qty`, `final_qty`) immutably.
- **Canonical spatial model:** A single room/fixture schema (`Site → Fixture / Structure → Shelf → Bin`) drives Construct Layout, 2D Blueprint, Isometric 3D, Schematics & Opaque QR labels, and the 360° Warehouse Planner.
- **Top-down shelf numbering:** **`S1` is always the physical top level**, `S2` second from top, through `SN` at the bottom—identical across Front Elevation, Schematics, and 3D views.
- **7 fixture types only:** `Stand-Alone Rack` (1 level), `Stacked Rack` (multi-level), `Container` (1 level), `Bay` (1 level), `Pegboard` (1 level), `Cabinet` (multi-level), and `Custom Fixture` (optional `multiLevel` boolean). Structural boundaries (`wall`, `interior-wall`, `corner`, `column`, `door`, `bay`) never count toward rack bins, utilization %, or QR anchor stickers.

## 2. Inventory Accounting & Data Integrity
- **Append-only stock ledger:** Never mutate stock quantities directly with blind `UPDATE ... SET qty = ?` outside a ledger transaction. Every receipt, transfer, pack break, sale/issue, and approved cycle-count adjustment must insert an immutable `stock_movements` row and update `bin_stock_balances` atomically inside one DB transaction (`SELECT ... FOR UPDATE`).
- **Exact money math:** Store currency strictly as **integer cents** (`unit_cost_cents`, `reference_price_cents`) or `NUMERIC(14,4)` where fractional unit costs are required. Never use JavaScript floating-point numbers for money calculations.
- **Delete & archive guards:** Block hard-deletion of any fixture, shelf, bin, or SKU that holds active inventory balance or historical ledger rows. Require explicit transfer or soft-archive (`archived_at`) instead.
- **Synthetic data hygiene:** Keep all seed data, examples, and tests strictly generic warehouse/distribution items (no real employer, store, customer, or vendor proprietary data).

## 3. Defense-in-Depth Security & Privacy
- **Multi-tenant isolation:** Every tenant table carries `organization_id` (and `site_id` where relevant). Enforce scoping in the API service layer **and** via PostgreSQL Row-Level Security (RLS). Never trust `organization_id` from a client request body.
- **Server-side field-level RBAC:** Wholesale costs, margins, and total valuations must be **stripped in API response DTOs** for `Associate` roles—never rely on hiding fields in React CSS.
- **Authentication:** Use opaque server-side sessions hashed in Postgres inside HTTP-only, `Secure`, `SameSite=Lax` cookies. Never store auth tokens in `localStorage`. Verify CSRF origin headers on state-changing requests.
- **Zero-leak QR/ArUco markers:** Printed rack stickers must encode **only an opaque random token** (e.g., `rk_...`)—never SKU names, quantities, or prices.
- **Ephemeral One-Shot media:** Live AR camera frames stay 100% in browser RAM. Uploaded AI/cycle-count photos must strip EXIF metadata, validate magic bytes + size limits, store in private R2 under `tmp/`, **hard-delete immediately after user review** by default, and rely on a 24-hour R2 lifecycle TTL failsafe. Log metadata-only `media.deleted` events.
- **Minimum-context AI prompts:** Never send full inventory catalogs, wholesale valuations, or personal contact data to external AI providers.

## 4. Code Quality & Verification
- Keep TypeScript `strict: true` with `noUncheckedIndexedAccess: true`; never use `any` (Biome enforces `noExplicitAny: error`).
- Define API input/output contracts once in `packages/shared` using **Zod** and reuse them in both `apps/api` and `apps/web`.
- Every PR/milestone must pass `pnpm typecheck`, `pnpm lint`, `pnpm test`, and `pnpm build`.
