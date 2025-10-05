# Sentient AI App

Meditation companion that generates emotionally intelligent sessions with OpenAI’s GPT-5 family via the AI SDK v5. The app blends Supabase auth/storage, shadcn UI primitives, and AI Elements for rich script previews.

## What’s Inside

- **Personalised meditations** from a Supabase Edge Function using `ai@5` and `@ai-sdk/openai` with a `gpt-5-mini` primary model and `gpt-5` fallback.
- **Vertical slice architecture** for meditation flows (API hook → React Query mutation → shadcn layout → AI Elements script viewer).
- **Design system primitives**: Tailwind tokens + `PhaseBadge` component shared across dashboard and stories.
- **Tooling**: Storybook 8 for UI review, Vitest for unit coverage, Playwright for smoke E2E, ESLint + Tailwind.

## Getting Started

```bash
npm install
npm run dev
```

Create a `.env.local` file (or configure Supabase secrets) with:

```
VITE_SUPABASE_URL=<your supabase project url>
VITE_SUPABASE_PUBLISHABLE_KEY=<your supabase anon key>
OPENAI_API_KEY=<server-side key for GPT-5 access>
```

For local Edge function testing, run:

```bash
supabase functions serve generate-meditation --env-file ./supabase/.env
```

Deploy the updated function:

```bash
supabase functions deploy generate-meditation --no-verify-jwt
```

## Scripts

- `npm run dev` – Vite dev server on port 8080.
- `npm run storybook` – Design system & component workbench (port 6006).
- `npm run test` / `npm run test:watch` – Vitest suite (jsdom).
- `npm run test:e2e` – Playwright smoke tests (requires `npm run dev` in another terminal).
- `npm run lint` – ESLint + TypeScript checks.

## Project Structure Highlights

- `src/features/meditation/api` – Typed Supabase + AI integrations.
- `src/features/meditation/components` – Script preview + player updates using AI Elements.
- `src/design-system` – Tokens and shadcn-compatible primitives with Storybook stories.
- `supabase/functions/generate-meditation` – Edge function hitting OpenAI models with structured outputs.

## References & Further Work

- OpenAI AI SDK v5 documentation – structured outputs, streaming, and model guidance.citeturn1search0turn1search8
- GPT-5 + GPT-5 mini announcement – contextual grounding for model selection.citeturn2search0turn2search5
- Supabase Edge Functions with npm specifiers for modern Deno runtimes.citeturn4search0turn4search8
- AI Elements component library for consistent AI UX patterns.citeturn12search0
- OpenAI Realtime Blocks patterns for future live guidance upgrades.citeturn3search0turn3search1
