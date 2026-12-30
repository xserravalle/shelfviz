# ADR-007: Human-in-the-Loop AI & Anti-Anchoring Cycle Counts

- **Status:** Accepted
- **Date:** 2026-12-30
- **Deciders:** Peyton Holland

## Context
LLMs can hallucinate descriptions, stale vendor prices, or occluded shelf counts. Furthermore, revealing either the system expected quantity *or* an AI estimate before a counter enters their own count introduces confirmation/anchoring bias.

## Decision
Place all AI calls behind a swappable `AiProvider` interface (defaulting to Gemini free tier with a deterministic `mock` provider for offline dev/CI). Enforce two rules:
1. **Catalog/UOM/Price Enrichment:** Return strictly draft suggestions tagged with source, timestamp, and `"AI Suggested"` badge; never save without explicit user confirmation.
2. **Blind Cycle Count ("Second Pair of Eyes"):** Lock in the user's blind count *first* while hiding both ledger qty and AI estimate; only then reveal the AI estimate side-by-side with occlusion caveats. Log all three values (`initial_qty`, `ai_estimate_qty`, `final_qty`) immutably. Provide **Manual Count (Open)** as a separate explicit workflow for fast discrepancy resolution.

## Alternatives Considered & Rejected
- **Auto-saving AI guesses with an Undo button:** Risks silent ledger corruption and hallucinated prices.
- **Showing AI count before human entry:** Replaces system anchoring bias with AI anchoring bias.

## Consequences
- **Positive:** Trustworthy operations, audit trail that even measures AI accuracy over time, and zero-breakage fallback if AI APIs throttle.
- **Negative / Tradeoffs Owned:** One extra confirmation tap in exchange for vastly higher data integrity.

## Interview Summary (30-Second Pitch)
"In ShelfViz, AI assists—it never decides. Enrichment fields are draft suggestions requiring human sign-off, and in blind cycle counts we lock the human's count *before* revealing the AI's visual estimate so we eliminate both system and AI anchoring bias while measuring AI accuracy over time."
