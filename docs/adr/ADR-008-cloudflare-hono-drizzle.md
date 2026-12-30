# ADR-008: Hono on Cloudflare Workers + Drizzle ORM + Private R2

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
ShelfViz targets **\$0 hosting overhead**, automatic HTTPS (required for iOS/Android `getUserMedia` camera access), private object storage with TTL lifecycle rules, and clean TypeScript ergonomics.

## Decision
Deploy `apps/web` to **Cloudflare Pages**, `apps/api` using **Hono** on **Cloudflare Workers**, media storage in **private Cloudflare R2** (with 24h `tmp/` lifecycle TTL), and **PostgreSQL** (Neon or Supabase free tier) via **Drizzle ORM** (SQL-first, lightweight, Worker-friendly).

## Alternatives Considered & Rejected
- **Heavy Node/Express container host (e.g., paid ECS/Render):** Introduces monthly cost or slow cold starts on free tiers.
- **Prisma with Rust engine on Workers:** Larger bundle overhead and more friction in edge runtimes than Drizzle.
- **Cloudflare D1 (SQLite):** Gives up PostgreSQL Row-Level Security (RLS) and `NUMERIC` / `SELECT ... FOR UPDATE` ergonomics.

## Consequences
- **Positive:** Global edge speed, automatic HTTPS for mobile AR, \$0 free-tier footprint, clean SQL control via Drizzle.
- **Negative / Tradeoffs Owned:** Must use WebCrypto-compatible password hashing tuned for Workers CPU budgets rather than native C++ `argon2` bindings.

## Interview Summary (30-Second Pitch)
"Hono on Cloudflare Workers plus Pages, private R2, and Postgres via Drizzle hits three goals at once: zero monthly cost, automatic HTTPS so mobile browsers allow camera access, and full PostgreSQL features like RLS and transactional locking without heavy ORM runtime overhead."
