# Cursor AI Rules - Serenity Meditation App

## Project Context
You are working on Serenity, an AI-powered meditation app using React, TypeScript, and Vercel AI SDK v5.

## Project Structure
```
/src/features/       → Vertical slice features
/src/design-system/  → Design system components
/docs/              → Documentation
```

## Technology Stack
- React 18 + TypeScript + Vite
- Vercel AI SDK v5 (OpenAI GPT-5)
- shadcn/ui + AI Elements
- Zustand + React Query
- pnpm (package manager)

## Coding Preferences

### Package Management
```bash
# ALWAYS use pnpm, NEVER npm or yarn
pnpm add <package>
pnpm dev
pnpm build
```

### Component Structure
```typescript
// Always functional components with TypeScript
interface ComponentProps {
  // Explicit type definitions
}

export function Component({ prop }: ComponentProps) {
  // Mobile-first implementation
}
```

### AI Integration
```typescript
// Use AI SDK v5 streaming
import { useCompletion } from '@ai-sdk/react';
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

// Model selection
const model = process.env.NODE_ENV === 'production'
  ? openai('gpt-5')
  : openai('gpt-5-mini');
```

### Styling
```tsx
// Mobile-first Tailwind classes
<div className="
  p-4           // Mobile
  md:p-6        // Tablet
  lg:p-8        // Desktop
">
```

### File Organization
```
feature-name/
├── api/          # API calls
├── components/   # UI components
├── ai/          # AI integration
├── hooks/       # Custom hooks
├── state/       # Zustand stores
└── index.ts     # Public exports
```

### State Management
- Zustand for client state (AI streaming, session)
- React Query for server state
- Local state with useState for component state

### Testing
```typescript
// Vitest + React Testing Library
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
```

### Storybook
```typescript
// Every component needs a story
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Component> = {
  title: 'Feature/Component',
  component: Component,
};
```

## Mobile-First Development
1. Design for 375px width first
2. Add tablet breakpoints (md:)
3. Add desktop breakpoints (lg:)
4. Test touch interactions
5. Ensure 44x44px minimum touch targets

## AI Features Priority
1. Real-time streaming responses
2. Personalized content generation
3. Voice synthesis with Web Speech API
4. Contextual chat interactions

## Performance Guidelines
- Lazy load heavy components
- Use React.memo for expensive renders
- Implement virtual scrolling for lists
- Cache AI responses appropriately

## Accessibility Requirements
- WCAG AA compliance
- Proper ARIA labels
- Keyboard navigation
- Screen reader support
- Focus management

## Error Handling
```typescript
try {
  // AI operations
} catch (error) {
  // Graceful fallback
  // User-friendly error message
  // Log to monitoring service
}
```

## Git Conventions
- Feature branches: `feature/[feature-name]`
- Commit format: `type: description`
- Types: feat, fix, docs, style, refactor, test, chore

## Environment Variables
```env
OPENAI_API_KEY=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

## Quick Commands
```bash
pnpm dev          # Start dev server
pnpm storybook    # Start Storybook
pnpm test         # Run tests
pnpm build        # Build production
pnpm lint         # Run linter
pnpm format       # Format code
```

## DO NOT
- Use npm or yarn
- Create class components
- Skip TypeScript types
- Ignore mobile design
- Use any type
- Commit without testing

## ALWAYS
- Use pnpm
- Write TypeScript
- Mobile-first CSS
- Create Storybook stories
- Handle errors gracefully
- Test on real devices