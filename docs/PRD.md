# ShelfViz — Product Requirements Document (PRD)

- **Owner:** Peyton Holland
- **Version:** 1.0 (Baseline — Milestone 0)
- **Cost Target:** \$0 overhead (open standards + free cloud tiers)
- **Core Principle:** *"I fight for the user."* Human-in-the-loop decisions, zero-retention operational imagery by default, and explainable tradeoffs.

---

## 1. Problem Statement
Small warehouses, distribution rooms, and retail backrooms lose hours and margin to three compounding failures:
1. **Unmapped storage space:** Staff rely on tribal memory to find stock across racks, shelves, cabinets, and floor bays.
2. **Biased, error-prone cycle counts:** Showing system quantities (or AI guesses) before a physical count anchors human counters and hides shrink.
3. **Opaque, un-auditable inventory math:** Flat spreadsheets overwrite history, leak wholesale costs to unauthorized staff, and provide no variance root-cause analytics.

## 2. Target Users & Roles (RBAC)
| Role | Primary Workflows | Valuation Access |
| :--- | :--- | :--- |
| **Admin** | Org setup, user management, TOTP 2FA, retention policy, session revocation, all Manager tasks | Full |
| **Manager** | Warehouse profile, layout construction, catalog edits, CSV imports, variance approvals, exports | Full |
| **Associate** | Floor lookups, AR waypoints, receipts/transfers, Blind & Manual cycle counts | **Redacted server-side** |
| **Auditor / BA** | Read-only dashboards, Product & Inventory insights, immutable audit logs & exports | Full (read-only) |

## 3. Navigation Architecture (5 Pillars)
1. **Inventory Management** — Inventory Catalog, Stock Ledger & Transfers, Cycle Counts (Blind & Manual), Variance Approvals
2. **Inventory Visualization** — Construct Layout, 2D Blueprint, Isometric 3D, Schematics & QR Labels, 360° Warehouse Planner, Mobile AR Waypoints
3. **Insights** — Product Dashboard (per-SKU evolution), Inventory Dashboard (KPIs + Shrink & Variance + ABC Velocity), Audit Log & Exports
4. **Warehouse** — Warehouse Profile, Security & Sessions, Media & Count Policy
5. **Help** — Getting Started Checklist, AR & 360° Visualizer Guide, Cycle Count Best Practices, Glossary, Roles & Shortcuts

## 4. Release Cut Line

### v1.0 — Core Live Portfolio App (Must Ship First)
- Auth (opaque HTTP-only sessions, CSRF origin check), multi-tenant org/site isolation, PostgreSQL RLS, server-side field-level RBAC redaction, audit logger
- Warehouse Profile (name, code, address, contact info, hours, timezone)
- Inventory Catalog: 7 storage fixture types, user-defined UOMs + pack conversions, optional serialization, fractional quantities, **bulk CSV import**, and **delete/archive guards**
- Append-only double-entry stock ledger (`stock_movements` + transactional `bin_stock_balances`)
- Construct Layout (racks + walls/L-corners/columns/doorways/loading bays + save/load/rename/duplicate/JSON import-export), 2D Blueprint, Isometric 3D, Printable SVG Schematics & Opaque QR Labels
- Cycle Counts: **Blind Count** (anti-anchoring) + **Manual Count (Open)** + Variance Approvals
- Product Dashboard (per-SKU stock & cost evolution, ledger/count timeline) + Inventory Dashboard (KPIs, shrink root causes, ABC velocity, utilization heat map, watchlist) + audit-logged CSV exports

### v1.1 — Signature Spatial & AI Differentiators
- Mobile AR Waypoints (QR/ArUco fiducial marker pose overlay tested on real iPhone & Android, 2D map fallback)
- 360° Warehouse Planner (equirectangular skybox, 1-tap scale calibration, wall-bounded `WASD`/mini-map walk-around, clickable `S1–SN` shelf tags, 1-click source photo deletion)
- AI Provider Adapter (Gemini free tier + deterministic mock): catalog/UOM/vendor-price draft suggestions + One-Shot AI "Second Pair of Eyes" photo check
- `.glb` (Android WebXR) and `.usdz` (iOS AR Quick Look) walk-around export

### v1.2 — Enterprise Hardening & Polish
- RFC 6238 TOTP 2FA + step-up re-auth for destructive actions & full exports
- Offline-queued cycle-count drafts (backroom dead-zone resilience)
- Audit-ready PDF reports & printable QR sheet PDFs
- Multi-site switcher within an organization

## 5. Critical Edge Cases & Non-Functional Requirements
- **Delete protection:** Fixtures, shelves, bins, or SKUs with active stock or ledger history cannot be hard-deleted; force transfer or soft-archive (`archived_at`).
- **Fractional quantities:** Support `NUMERIC(14,4)` for partial spools, reels, rolls, or bulk measures; enforce integer counts where UOM specifies discrete units.
- **CSV / JSON validation:** Strict Zod schema validation with row-level error summaries before writing any imported batch.
- **AI failure resilience:** Missing API keys, throttling, or malformed AI outputs gracefully degrade to manual entry—never blocking core inventory operations.
- **Accessibility:** Keyboard-navigable menus (`Tab`, `Esc`), desktop hover-intent delay (~150ms), touch-friendly mobile bottom-sheet nav (`< 768px`).
