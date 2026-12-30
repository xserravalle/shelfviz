# ShelfViz

> Inventory control, spatial warehouse layout visualization, and cross-platform AR waypoints — built with real operations rigor, zero-cost architecture, and human-in-the-loop AI.

<p align="center">
  <img src="apps/web/public/shelfviz_logo_teal.png" alt="ShelfViz logo" width="160" />
</p>

**Author:** Peyton Holland · BS in Software Development, Georgia Gwinnett College

---

## Why ShelfViz?

Most portfolio inventory apps stop at CRUD tables. **ShelfViz** applies 14 years of real-world operations experience to the problems teams actually fight on the floor:

- **One Canonical Spatial Model → Four Views:** Draw fixtures (`Stand-Alone Rack`, `Stacked Rack`, `Container`, `Bay`, `Pegboard`, `Cabinet`, `Custom Fixture`) and architectural boundaries (*walls, interior partitions, rotatable L-corners, columns, doorways, loading bays*) once in **Construct Layout**—and deterministically drive **2D Blueprint**, **Isometric 3D**, **Schematics & Opaque QR Labels**, and the **360° Warehouse Planner**.
- **Consistent Top-Down Shelf Naming:** `S1` is always the **top level**, `S2` second from top, through `SN` at the bottom—synced 1:1 across 2D elevation cross-sections, printable schematics, and 3D views.
- **Double-Entry SQL Inventory Ledger:** Every receipt, transfer, pack break, and approved cycle-count adjustment is an immutable `stock_movements` row. Balances update inside ACID transactions with row-level locking (`SELECT ... FOR UPDATE`). Currency uses exact integer cents—never floats.
- **Anti-Anchoring Blind Cycle Counts + Human-in-the-Loop AI:** Associates enter their blind count *first* (system ledger qty and AI estimate both stay hidden), then optionally run an AI "second pair of eyes" photo check before deciding the final count.
- **Small-Business Defense-in-Depth Security:** Multi-tenant `organization_id` + `site_id` scoping + PostgreSQL Row-Level Security (RLS), server-side field-level RBAC redaction (wholesale costs stripped from Associate API responses), opaque zero-leak QR stickers, and **One-Shot ephemeral photo deletion** (+ 24h R2 TTL failsafe).

---

## Tech Stack (\$0 Free-Tier Target)

| Layer | Technology |
| :--- | :--- |
| **Monorepo** | `pnpm` workspaces · TypeScript (`strict`, `noUncheckedIndexedAccess`) |
| **Frontend** | React · Vite · Tailwind CSS · Three.js *(single desktop + mobile PWA)* |
| **API / Edge** | Hono on Cloudflare Workers · Cloudflare Pages |
| **Database** | PostgreSQL (Neon / Supabase free tier) · Drizzle ORM · RLS |
| **Media Storage** | Private Cloudflare R2 · signed URLs · 24h `tmp/` lifecycle TTL |
| **Cross-Platform AR** | QR / ArUco fiducial marker tracking (iOS Safari + Android Chrome) · `.glb` / `.usdz` export |
| **AI Adapter** | Swappable `AiProvider` interface (Gemini free tier / deterministic mock fallback) |
| **Quality & CI** | Biome · Vitest · Playwright · GitHub Actions |

---

## Repository Structure

```text
shelfviz/
├── .agents/skills/          # Custom Antigravity runbooks (ADR writer, RLS migrations, security audit)
├── .github/workflows/       # CI pipeline (typecheck, lint, test, build)
├── apps/
│   ├── web/                 # React + Vite PWA (desktop studio + mobile AR)
│   └── api/                 # Hono API (Cloudflare Workers) + adapters
├── packages/
│   └── shared/              # Shared Zod schemas, UOM math, spatial geometry & RBAC DTOs
├── docs/
│   ├── PRD.md               # Product requirements & v1.0 / v1.1 / v1.2 cut line
│   ├── ARCHITECTURE.md      # System design & runtime notes
│   ├── SECURITY.md          # Threat model, privacy & ephemeral media controls
│   ├── DATA_MODEL.md        # Schema, ledger invariants & RLS design
│   ├── adr/                 # Architecture Decision Records (ADR-001 through ADR-008)
│   └── prototype/           # Interactive v0.1 UX wireframe (static HTML reference)
├── AGENTS.md                # Always-on project engineering & security invariants
└── package.json             # Workspace scripts
```

---

## Release Roadmap

- **v1.0 — Core Live App:** Auth + RBAC + RLS + field-level cost redaction, Warehouse Profile, Inventory Catalog (*with CSV import, UOM conversions, serialization & delete/archive guards*), Append-Only Ledger, Construct Layout / 2D / Isometric / Schematics & Opaque QR, Blind & Manual Cycle Counts, Product & Inventory Dashboards, CSV Export.
- **v1.1 — Spatial & AI Differentiators:** Mobile AR Waypoints (*real iPhone + Android tested*), 360° Warehouse Planner, One-Shot AI "Second Pair of Eyes," AI Catalog/UOM/Price Drafts, `.glb` / `.usdz` export.
- **v1.2 — Enterprise Polish:** TOTP 2FA + step-up re-auth, offline-queued cycle counts, PDF reports, multi-site switcher.

---

## Architecture Decision Records (ADRs)

| ADR | Title |
| :--- | :--- |
| [ADR-001](docs/adr/ADR-001-monorepo-typescript.md) | Monorepo (`pnpm` workspaces) with Strict TypeScript |
| [ADR-002](docs/adr/ADR-002-cross-platform-ar-pwa.md) | Cross-Platform PWA + Fiducial Marker AR + `.glb`/`.usdz` Export |
| [ADR-003](docs/adr/ADR-003-canonical-spatial-model.md) | Canonical Spatial Model & 360° Skybox Calibration |
| [ADR-004](docs/adr/ADR-004-domain-agnostic-catalog-uom.md) | Domain-Agnostic Fixture & UOM Catalog Model |
| [ADR-005](docs/adr/ADR-005-postgres-append-only-ledger.md) | PostgreSQL with Append-Only Double-Entry Inventory Ledger |
| [ADR-006](docs/adr/ADR-006-defense-in-depth-security.md) | Defense-in-Depth Multi-Tenant Security & One-Shot Media |
| [ADR-007](docs/adr/ADR-007-hitl-ai-anti-anchoring.md) | Human-in-the-Loop AI & Anti-Anchoring Cycle Counts |
| [ADR-008](docs/adr/ADR-008-cloudflare-hono-drizzle.md) | Hono on Cloudflare Workers + Drizzle ORM + Private R2 |

---

## Getting Started (Local Dev)

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

> **Note:** An interactive **v0.1 UX prototype** is archived at [`docs/prototype/shelfviz_ui_prototype.html`](docs/prototype/shelfviz_ui_prototype.html) for reference while building the production React + TypeScript modules.

---

## Status

Currently at **Milestone 0** — repository scaffold, documentation, ADRs, Antigravity rules/skills, shared domain package baseline, and CI verified.
