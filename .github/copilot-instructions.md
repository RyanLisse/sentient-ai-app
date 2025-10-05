# GitHub Copilot Instructions - Serenity Meditation App

## Project Overview
Serenity is an AI-powered meditation app providing personalized guided meditation experiences using OpenAI GPT-5 and modern web technologies.

## Technology Stack

### Core Technologies
- **React 18** with functional components only
- **TypeScript** with strict mode enabled
- **Vite** as build tool
- **pnpm** as package manager (IMPORTANT: Never use npm or yarn)

### AI & Backend
- **Vercel AI SDK v5** for AI integration
- **OpenAI GPT-5** (production) / GPT-5-mini (development)
- **Supabase** for authentication and database
- **Web Speech API** for text-to-speech

### UI & Styling
- **shadcn/ui** component library
- **AI Elements** for AI-specific UI components
- **Tailwind CSS** with mobile-first approach
- **Framer Motion** for animations

### State Management
- **Zustand** for client-side AI and session state
- **React Query** (TanStack Query) for server state

## Code Style Guidelines

### TypeScript Conventions
```typescript
// ✅ ALWAYS use explicit types
interface Props {
  phase: MeditationPhase;
  mood: UserMood;
  onComplete: () => void;
}

// ✅ Use type-safe models from AI SDK
import { openai } from '@ai-sdk/openai';
const model = openai('gpt-5-mini');

// ❌ NEVER use 'any' type
```

### Component Structure
```typescript
// ✅ ALWAYS functional components
export function MeditationPlayer({ phase, mood }: Props) {
  // Component logic
  return (
    <div className="mobile-first-classes">
      {/* JSX */}
    </div>
  );
}

// ❌ NEVER class components
```

### Mobile-First CSS
```tsx
// ✅ Start with mobile, add responsive modifiers
<div className="p-4 md:p-6 lg:p-8">

// ❌ Don't start with desktop styles
```

### AI SDK v5 Patterns
```typescript
// ✅ Streaming text generation
import { streamText } from 'ai';
import { useCompletion } from '@ai-sdk/react';

// ✅ AI Elements components
import { Conversation, Message, Response } from '@/components/ai-elements';
```

## Project Structure

### Vertical Slice Architecture
```
src/features/
├── meditation-session/  # Complete feature slice
│   ├── api/           # API integration
│   ├── components/    # UI components
│   ├── ai/           # AI logic
│   ├── state/        # Zustand store
│   └── hooks/        # Custom hooks
```

### Import Paths
```typescript
// Features
import { SessionPlayer } from '@/features/meditation-session';

// Design System
import { Button } from '@/design-system/components';

// Shared utilities
import { cn } from '@/lib/utils';
```

## Common Patterns

### State Management with Zustand
```typescript
import { create } from 'zustand';

export const useSessionStore = create((set) => ({
  phase: 'awareness',
  isStreaming: false,
  setPhase: (phase) => set({ phase }),
}));
```

### API Calls with React Query
```typescript
import { useQuery } from '@tanstack/react-query';

export function useMeditationSession(id: string) {
  return useQuery({
    queryKey: ['session', id],
    queryFn: () => fetchSession(id),
  });
}
```

### Error Boundaries
```typescript
// Always wrap AI components with error boundaries
<ErrorBoundary fallback={<MeditationFallback />}>
  <AIStreamingContent />
</ErrorBoundary>
```

## Package Management

### IMPORTANT: Always use pnpm
```bash
# ✅ CORRECT
pnpm add package-name
pnpm dev
pnpm build

# ❌ NEVER USE
npm install
yarn add
```

## Testing Patterns
```typescript
// Use Vitest for unit tests
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('Component', () => {
  it('should render', () => {
    render(<Component />);
    expect(screen.getByText('text')).toBeInTheDocument();
  });
});
```

## Storybook Documentation
```typescript
// Every component needs a story
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Component> = {
  title: 'Features/Component',
  component: Component,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
```

## Performance Considerations

### Code Splitting
```typescript
// Lazy load heavy features
const MeditationDashboard = lazy(() =>
  import('@/features/meditation-session/MeditationDashboard')
);
```

### Memoization
```typescript
// Memoize expensive computations
const processedData = useMemo(() =>
  processComplexData(data), [data]
);
```

## Accessibility Requirements
- Minimum 44x44px touch targets
- Proper ARIA labels
- Keyboard navigation support
- High contrast mode support
- Screen reader compatibility

## Environment Variables
```env
# Always prefix with VITE_ for client-side vars
VITE_SUPABASE_URL=
VITE_SUPABASE_KEY=

# Server-only (no prefix)
OPENAI_API_KEY=
```

## Common Commands
```bash
pnpm dev         # Start development
pnpm storybook   # Start Storybook
pnpm test        # Run tests
pnpm build       # Production build
pnpm lint        # Lint code
pnpm format      # Format with Prettier
```

## Anti-Patterns to Avoid
- ❌ Using npm or yarn instead of pnpm
- ❌ Class components
- ❌ CSS-in-JS (use Tailwind)
- ❌ Synchronous AI calls (always stream)
- ❌ Desktop-first design
- ❌ Ignoring TypeScript errors
- ❌ Direct DOM manipulation
- ❌ Global state for local data

## Resources
- [AI SDK v5 Documentation](https://ai-sdk.dev)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Project Docs](/docs/README.md)
- [Implementation Plan](/docs/architecture/implementation-plan.md)