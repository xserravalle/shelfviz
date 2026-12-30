# ADR-001: Monorepo (`pnpm` Workspaces) with Strict TypeScript

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
ShelfViz spans a desktop/mobile web app (`apps/web`), a Cloudflare Workers API (`apps/api`), and shared domain rules (`packages/shared` — Zod schemas, UOM math, spatial geometry, RBAC DTOs). Maintaining multiple GitHub repos would invite contract drift and duplicate CI.

## Decision
Use a single GitHub repository (`xserravalle/shelfviz`) structured as a `pnpm` workspace monorepo with `tsconfig.base.json` enforcing `strict: true`, `noUncheckedIndexedAccess: true`, and Biome `noExplicitAny: error`.

## Alternatives Considered & Rejected
- **Polyrepo (separate web/api/shared repos):** Adds package publishing overhead and splits recruiter visibility across multiple links.
- **Unstructured single package:** Mixes browser DOM/Three.js types with Workers runtime types, weakening boundary hygiene.

## Consequences
- **Positive:** One atomic commit updates schema + API + UI together; single CI pipeline; one portfolio link.
- **Negative / Tradeoffs Owned:** Slight initial workspace config overhead.

## Interview Summary (30-Second Pitch)
"I organized ShelfViz as a single `pnpm` TypeScript monorepo so our Zod contracts, UOM conversion math, and spatial layout rules live in `packages/shared` as one source of truth. That guarantees frontend and backend types can never drift, lets me ship full-stack changes atomically, and gives reviewers one clean GitHub link with unified CI."
