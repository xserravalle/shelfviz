# ADR-008: Cloudflare Workers Static Assets + Hono API + Drizzle ORM + Private R2

- **Status:** Accepted (Updated 2026-12-30: Workers Static Assets instead of legacy Pages)
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
ShelfViz targets **\$0 hosting overhead**, automatic HTTPS (required for iOS/Android `getUserMedia` camera access), private object storage with TTL lifecycle rules, and clean TypeScript ergonomics.

## Decision
Deploy `apps/web` to **Cloudflare Workers Static Assets** (configured via `apps/web/cloudflare.config.ts` using the `cf` CLI, with `notFoundHandling: "single-page-application"` and `_headers` security headers), `apps/api` using **Hono** on **Cloudflare Workers**, media storage in **private Cloudflare R2** (with 24h `tmp/` lifecycle TTL), and **PostgreSQL** (Neon or Supabase free tier) via **Drizzle ORM** (SQL-first, lightweight, Worker-friendly).

## Alternatives Considered & Rejected
- **Legacy Cloudflare Pages for new apps:** Cloudflare now recommends Workers Static Assets so static SPAs and API Workers share a single runtime, routing model, and CLI (`cf`).
- **Heavy Node/Express container host (e.g., paid ECS/Render):** Introduces monthly cost or slow cold starts on free tiers.
- **Prisma with Rust engine on Workers:** Larger bundle overhead and more friction in edge runtimes than Drizzle.
- **Cloudflare D1 (SQLite):** Gives up PostgreSQL Row-Level Security (RLS) and `NUMERIC` / `SELECT ... FOR UPDATE` ergonomics.

## Consequences
- **Positive:** Global edge speed, automatic HTTPS for mobile AR, \$0 free-tier footprint (20,000 static assets per Worker version, 25 MiB max file), unified Workers platform for frontend + API, and clean SQL control via Drizzle.
- **Negative / Tradeoffs Owned:** Must use WebCrypto-compatible password hashing tuned for Workers CPU budgets rather than native C++ `argon2` bindings.

## Interview Summary (30-Second Pitch)
"Workers Static Assets plus a Hono API Worker, private R2, and Postgres via Drizzle hits three goals at once: zero monthly cost, automatic HTTPS so mobile browsers allow camera access, and full PostgreSQL features like RLS and transactional locking on one unified Cloudflare platform."
