# ShelfViz — System Architecture

## 1. High-Level Overview

```mermaid
flowchart LR
    subgraph Clients["Single React + TypeScript PWA"]
        D["Desktop Browser\n(Layout Studio, Admin, Insights)"]
        M["Mobile Browser\n(iOS Safari & Android Chrome\nAR Waypoints & Counts)"]
    end

    subgraph Edge["Cloudflare Edge ($0 Free Tier)"]
        P["Cloudflare Pages\n(Vite + Tailwind + Three.js)"]
        W["Cloudflare Workers\n(Hono API + Zod + RBAC)"]
        R2["Private R2 Bucket\n(Signed URLs + 24h tmp/ TTL)"]
    end

    subgraph Data["Managed Postgres ($0 Free Tier)"]
        DB["PostgreSQL (Neon / Supabase)\nDrizzle ORM + RLS + Ledger"]
    end

    subgraph Adapters["Swappable External Adapters"]
        AI["AiProvider Interface\n(Gemini Free Tier / Mock)"]
        UPC["UPC / Barcode Adapter\n(Draft Enrichment)"]
    end

    D --> P
    M --> P
    P -->|HTTPS + HttpOnly Cookie| W
    W --> DB
    W --> R2
    W --> AI
    W --> UPC
    M -.->|"AR Frames\n(100% Local RAM)"| M
```

## 2. Monorepo Boundaries
- **`packages/shared`**: Zero runtime framework lock-in. Owns Zod schemas, domain types, the 7-fixture spatial model, top-down `S1..SN` shelf helpers, UOM conversion math, exact integer-cents money formatters, and role-based DTO projection rules.
- **`apps/api`**: Hono HTTP API designed for Cloudflare Workers (also runnable locally). Hosts auth/session middleware, CSRF checks, tenant-scoped Drizzle repositories, `AiProvider` adapter (`mock` / `gemini`), and R2 signed-URL + deletion helpers.
- **`apps/web`**: React + Vite + Tailwind CSS PWA. Desktop-first spatial planning & analytics paired with thumb-friendly mobile AR waypoint & cycle-count views.

## 3. Canonical Spatial Model
One room blueprint (`room_w_ft`, `room_d_ft`, `snap_ft`, `items[]`) produces all visual outputs:
1. **Construct Layout** — Interactive snap-to-grid editor for 7 fixture types + 6 architectural boundaries (`wall`, `interior-wall`, `corner`, `column`, `door`, `bay`).
2. **2D Blueprint** — Clean top-down footprints with tier badges/pips (`3L · 18 bins`) and Utilization / ABC heat maps.
3. **Isometric 3D** — Orthographic projection with real horizontal shelf-tier lines and extruded walls/L-corners.
4. **Schematics & QR Labels** — Front elevation cross-sections (`S1 = top` → `SN = bottom`) and opaque QR marker sheets.
5. **360° Warehouse Planner** — Equirectangular skybox + 1-tap scale calibration (eye height + floor rotation), wall-bounded movement, and clickable `S1–SN` 3D tags.

## 4. Runtime Notes & Constraints
- **Workers WebCrypto:** Password hashing must use WebCrypto-compatible primitives tuned to Workers CPU limits (no native C++ bindings like `node-argon2`).
- **HTTPS Requirement:** Mobile `getUserMedia` camera access requires HTTPS; Cloudflare Pages provides this automatically on deployed preview/prod URLs.
- **Zero-Vendor-Lock AI:** Business logic depends solely on the `AiProvider` interface so swapping Gemini free tier, another model, or the offline `mock` adapter is a single env change (`AI_PROVIDER`).
