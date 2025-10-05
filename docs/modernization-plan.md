# Sentient AI App Spec-Driven Modernization Plan (October 5, 2025)

## Guiding Principles
- Anchor delivery on spec-driven development loops (constitution → spec → plan → tasks → implement) so every vertical slice ships with shared context and acceptance criteria.citeturn3view0
- Treat AI Assistants (Claude Code, Codex CLI, Cursor) as interchangeable copilots driven by the same spec artifacts to reduce drift across tooling.citeturn1view0
- Maintain mobile-first UX and emotional safety guardrails while expanding AI SDK v5 coverage for meditation flows and realtime experiences.

## Workstreams (Vertical Slices)
1. **AI Narrative Engine**
   - Harden Supabase edge functions around GPT-5 mini/primary + GPT-5 fallback, add streaming + telemetry hooks, and expose schema-validated outputs to clients.
   - Map spec tasks to `/specify` documents for Claude, Codex, and Cursor to keep prompts, schema, and regression criteria in sync.
2. **Experience Surfaces**
   - Ship responsive meditation dashboards with AI Elements previews, ShadCN primitives, and new story-driven onboarding.
   - Integrate Realtime Blocks for live breath coaching MVP, including latency budgets, fallback audio, and compliance scripts.
3. **Data & Insights**
   - Expand Supabase tables for session analytics, journaling, and heartbeat metrics; enforce type-safe access via shared Zod schemas.
   - Add React Query observability (cache tags, suspense boundaries) and push anonymized metrics for AI quality reviews.
4. **Spec Operations**
   - For each agent, generate `/plan`, `/tasks`, and `/implement` specs before merging PRs; automate validation with `pnpm test`, `pnpm lint`, and Playwright smoke jobs.
   - Capture spec deltas inside `docs/spec-*` folders and surface summaries during code reviews to satisfy spec-driven governance.

## Milestone Timeline
- **Sprint 1 (Oct 6–17, 2025)**: Finish AI SDK v5 refactors, stabilize Supabase function observability, publish baseline specs for Claude/Codex/Cursor.
- **Sprint 2 (Oct 20–31, 2025)**: Deliver responsive dashboards + Storybook coverage, wire realtime prototype, backfill analytics migrations.
- **Sprint 3 (Nov 3–14, 2025)**: Conduct end-to-end rehearsals (Vitest, Playwright, spec reviews), prep launch docs, and certify mobile performance.

## Risk & Mitigation Log
- **Spec Drift**: Run `/analyze` after every spec change to detect inconsistencies and require sign-off across agents.citeturn3view0
- **AI Credential Hygiene**: Maintain `.gitignore` entries for `.claude/`, `.codex/`, `.cursor/` directories and rotate tokens through secret managers outlined in each template.citeturn1view0
- **Realtime Latency**: Budget for fallbacks when streaming models exceed 250 ms; cache short scripts locally and surface degrade notifications in UI.

## Next Operational Steps
1. Freeze spec templates for each agent (`docs/spec-claude`, `docs/spec-codex`, `docs/spec-cursor`) and add onboarding notes.
2. Backport lint/type fixes for legacy components so `pnpm lint` can gate CI.
3. Draft a Realtime Blocks rollout checklist (environment toggles, Supabase edge deploy, mobile QA) before Sprint 2 kickoff.citeturn3view0
