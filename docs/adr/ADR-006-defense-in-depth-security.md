# ADR-006: Defense-in-Depth Multi-Tenant Security & One-Shot Media

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
Small businesses depend on keeping inventory holdings, wholesale costs, margins, and facility imagery strictly private from both external attackers and over-privileged internal accounts.

## Decision
Enforce layered defense-in-depth from Day 1:
- **Multi-tenant isolation:** App-layer `organization_id` + `site_id` scoping **plus PostgreSQL Row-Level Security (RLS)**.
- **Server-side field-level RBAC:** Strip `unit_cost_cents`, margins, and valuations in API DTOs for `Associate` roles.
- **Hardened auth:** Opaque hashed sessions in HTTP-only, `Secure`, `SameSite=Lax` cookies, CSRF origin validation, 1-click **Revoke All Sessions**, and **RFC 6238 TOTP 2FA** (v1.2).
- **Zero-leak QR markers:** Printed stickers contain only an opaque random ID (`rk_...`).
- **Ephemeral One-Shot media:** Live AR frames stay in browser RAM; uploaded AI/count photos strip EXIF, store in private R2 under `tmp/`, hard-delete immediately after user review, and use a **24-hour R2 TTL lifecycle rule** as a failsafe.

## Alternatives Considered & Rejected
- **JWTs in `localStorage`:** Vulnerable to XSS token theft and harder to revoke immediately on employee offboarding.
- **Embedding SKU/qty/price JSON inside QR codes:** Leaks holdings to anyone walking past with a phone camera.
- **Retaining all cycle-count photos indefinitely:** Increases breach liability and consumes free-tier storage quota.

## Consequences
- **Positive:** Strong protection against IDOR, XSS, insider cost leakage, and lingering facility imagery while staying within \$0 storage tiers.
- **Negative / Tradeoffs Owned:** More disciplined DTO mappers, RLS policies, and session tests up front.

## Interview Summary (30-Second Pitch)
"I treated small-business security as a core product feature: Postgres RLS backs up app-layer tenant scoping, server-side DTOs strip wholesale costs from Associates, QR stickers hold only opaque tokens, and cycle-count photos default to One-Shot hard deletion with a 24-hour R2 TTL safety net."
