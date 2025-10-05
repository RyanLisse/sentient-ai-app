# 🎯 AI-Powered Meditation App: Complete Implementation Plan

## Mobile-First • Vertical Slices • Design System • AI SDK v5 • Storybook

---

## 📱 Part 1: Mobile-First Design System Architecture

### 1.1 Design Tokens & Breakpoints

```typescript
// src/design-system/tokens/breakpoints.ts
export const breakpoints = {
  xs: '320px',   // Small phones
  sm: '375px',   // Standard phones
  md: '768px',   // Tablets
  lg: '1024px',  // Desktop
  xl: '1440px',  // Large screens
} as const;

// src/design-system/tokens/spacing.ts
export const spacing = {
  // Mobile-first spacing scale (base 4px)
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
} as const;
```

### 1.2 Component Structure

```
src/design-system/
├── tokens/                    # Design tokens
│   ├── breakpoints.ts
│   ├── colors.ts
│   ├── spacing.ts
│   └── typography.ts
├── primitives/                # Base components
│   ├── Box/
│   ├── Text/
│   └── Stack/
├── components/                # UI components
│   ├── Button/
│   ├── Card/
│   └── Input/
├── patterns/                  # Composite patterns
│   ├── MediaPlayer/
│   ├── MoodSelector/
│   └── PhaseIndicator/
└── layouts/                   # Layout components
    ├── MobileLayout/
    ├── TabletLayout/
    └── ResponsiveGrid/
```

---

## 🏗️ Part 2: Vertical Slice Architecture

### 2.1 Feature-Based Organization

```
src/features/
├── meditation-session/        # Vertical Slice 1
│   ├── api/                 # API layer
│   │   ├── generate-meditation.ts
│   │   └── session-hooks.ts
│   ├── components/          # Feature components
│   │   ├── SessionPlayer/
│   │   ├── PhaseTransition/
│   │   └── BreathingGuide/
│   ├── ai/                  # AI integration
│   │   ├── MeditationStream.tsx
│   │   └── prompts.ts
│   ├── state/               # Feature state
│   │   └── session-store.ts
│   └── index.ts            # Public API
│
├── mood-tracking/            # Vertical Slice 2
│   ├── api/
│   │   └── mood-analysis.ts
│   ├── components/
│   │   ├── MoodInput/
│   │   ├── MoodHistory/
│   │   └── MoodInsights/
│   ├── ai/
│   │   └── MoodAnalyzer.tsx
│   └── index.ts
│
├── voice-synthesis/          # Vertical Slice 3
│   ├── api/
│   │   └── tts-service.ts
│   ├── components/
│   │   ├── VoiceControls/
│   │   └── VoiceSettings/
│   ├── hooks/
│   │   └── useTextToSpeech.ts
│   └── index.ts
│
└── ai-chat/                  # Vertical Slice 4
    ├── api/
    │   └── chat-completion.ts
    ├── components/
    │   ├── ChatInterface/
    │   ├── MessageBubble/
    │   └── PromptInput/
    ├── ai/
    │   └── ChatStream.tsx
    └── index.ts
```

---

## 🤖 Part 3: AI SDK v5 & AI Elements Integration

### 3.1 Core AI Setup

```bash
# Install AI SDK v5 and AI Elements
pnpm add ai @ai-sdk/openai @ai-sdk/react
npx ai-elements@latest init
```

### 3.2 AI Service Layer

```typescript
// src/lib/ai/config.ts
import { openai } from '@ai-sdk/openai';

export const models = {
  development: openai('gpt-5-mini'),
  production: openai('gpt-5'),
  voice: openai('gpt-4o-mini-tts'),
} as const;

// src/lib/ai/meditation-service.ts
import { streamText } from 'ai';
import { models } from './config';

export async function streamMeditation({
  phase,
  mood,
  preferences,
}: MeditationParams) {
  return streamText({
    model: models[process.env.NODE_ENV === 'production' ? 'production' : 'development'],
    system: `You are Tomo, an empathetic meditation guide...`,
    prompt: generatePhasePrompt(phase, mood),
    temperature: 0.7,
    maxTokens: 1000,
  });
}
```

### 3.3 AI Elements Components

```typescript
// src/features/meditation-session/ai/MeditationStream.tsx
import { Conversation, Message, PromptInput, Response } from '@/components/ai-elements';
import { useCompletion } from '@ai-sdk/react';

export function MeditationStream({ phase, mood }: Props) {
  const { completion, input, handleSubmit, isLoading } = useCompletion({
    api: '/api/meditation/stream',
    body: { phase, mood },
  });

  return (
    <Conversation className="h-full">
      <Message role="assistant">
        <Response isLoading={isLoading}>
          {completion}
        </Response>
      </Message>
      <PromptInput
        value={input}
        onSubmit={handleSubmit}
        placeholder="Ask Tomo anything..."
      />
    </Conversation>
  );
}
```

---

## 📚 Part 4: Storybook Integration

### 4.1 Setup

```bash
# Initialize Storybook with Vite
pnpm dlx storybook@latest init --builder vite
pnpm add -D @storybook/addon-essentials @storybook/addon-a11y
```

### 4.2 Storybook Configuration

```typescript
// .storybook/main.ts
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: [
    '../src/design-system/**/*.stories.@(js|jsx|ts|tsx|mdx)',
    '../src/features/**/*.stories.@(js|jsx|ts|tsx|mdx)',
  ],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@storybook/addon-viewport',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
};

export default config;
```

### 4.3 Mobile-First Viewport Configuration

```typescript
// .storybook/preview.ts
export const parameters = {
  viewport: {
    viewports: {
      iphone12: {
        name: 'iPhone 12',
        styles: { width: '390px', height: '844px' },
      },
      ipadMini: {
        name: 'iPad Mini',
        styles: { width: '768px', height: '1024px' },
      },
    },
    defaultViewport: 'iphone12',
  },
};
```

### 4.4 Component Story Example

```typescript
// src/design-system/patterns/MediaPlayer/MediaPlayer.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MediaPlayer } from './MediaPlayer';

const meta: Meta<typeof MediaPlayer> = {
  title: 'Patterns/MediaPlayer',
  component: MediaPlayer,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Mobile-first meditation player with AI streaming',
      },
    },
  },
};

export default meta;

export const Mobile: StoryObj = {
  parameters: {
    viewport: { defaultViewport: 'iphone12' },
  },
};

export const Tablet: StoryObj = {
  parameters: {
    viewport: { defaultViewport: 'ipadMini' },
  },
};
```

---

## 🚀 Part 5: Implementation Roadmap

### Sprint 1: Foundation (Week 1)

```bash
# Day 1-2: Setup & Infrastructure
- [ ] Initialize Storybook with Vite
- [ ] Set up design tokens
- [ ] Configure AI SDK v5
- [ ] Install AI Elements

# Day 3-4: Design System Base
- [ ] Create primitive components
- [ ] Set up mobile-first utilities
- [ ] Configure Tailwind with design tokens

# Day 5: Documentation
- [ ] Create Storybook stories for primitives
- [ ] Document design tokens
- [ ] Set up component playground
```

### Sprint 2: First Vertical Slice (Week 2)

```bash
# Meditation Session Feature
- [ ] API: Stream meditation endpoint
- [ ] Component: SessionPlayer (mobile-first)
- [ ] AI: Integration with GPT-5
- [ ] Voice: Web Speech API setup
- [ ] Stories: Component documentation
```

### Sprint 3: AI Features (Week 3)

```bash
# AI Chat & Mood Analysis
- [ ] Implement AI Elements chat
- [ ] Create mood analyzer with AI
- [ ] Add streaming responses
- [ ] Build prompt templates
- [ ] Test on mobile devices
```

### Sprint 4: Polish & Deploy (Week 4)

```bash
# Production Ready
- [ ] Performance optimization
- [ ] PWA configuration
- [ ] Error boundaries
- [ ] Analytics integration
- [ ] Deploy Storybook docs
```

---

## 📦 Part 6: Package Configuration

### package.json Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "lint": "eslint .",
    "format": "prettier --write ."
  }
}
```

### Dependencies

```json
{
  "dependencies": {
    "ai": "^5.0.0",
    "@ai-sdk/openai": "^1.0.0",
    "@ai-sdk/react": "^1.0.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "@supabase/supabase-js": "^2.58.0",
    "@tanstack/react-query": "^5.83.0",
    "zustand": "^5.0.0",
    "framer-motion": "^11.0.0"
  },
  "devDependencies": {
    "@storybook/react-vite": "^8.0.0",
    "@storybook/addon-essentials": "^8.0.0",
    "@storybook/addon-a11y": "^8.0.0",
    "vitest": "^2.0.0",
    "@testing-library/react": "^16.0.0",
    "msw": "^2.0.0"
  }
}
```

---

## 🎨 Part 7: Mobile-First Components

### 7.1 Responsive Meditation Player

```typescript
// src/features/meditation-session/components/SessionPlayer/SessionPlayer.tsx
import { cn } from '@/lib/utils';
import { useMediaQuery } from '@/hooks/useMediaQuery';

export function SessionPlayer({ className }: Props) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1024px)');

  return (
    <div className={cn(
      // Mobile-first styles
      'flex flex-col h-screen p-4',
      // Tablet adjustments
      'md:p-6 md:max-w-2xl md:mx-auto',
      // Desktop layout
      'lg:flex-row lg:max-w-6xl lg:gap-8',
      className
    )}>
      {/* Player content adapts to screen size */}
      {isMobile && <MobilePlayer />}
      {isTablet && <TabletPlayer />}
      {!isMobile && !isTablet && <DesktopPlayer />}
    </div>
  );
}
```

### 7.2 Touch-Optimized Controls

```typescript
// src/design-system/patterns/TouchControls/TouchControls.tsx
export function TouchControls() {
  return (
    <div className="flex items-center justify-center gap-4 p-6">
      {/* Minimum 44x44px touch targets (WCAG) */}
      <Button
        size="icon"
        className="w-11 h-11 rounded-full"
        aria-label="Previous phase"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      <Button
        size="icon"
        className="w-16 h-16 rounded-full"
        aria-label="Play/Pause"
      >
        <Play className="w-8 h-8" />
      </Button>

      <Button
        size="icon"
        className="w-11 h-11 rounded-full"
        aria-label="Next phase"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>
    </div>
  );
}
```

---

## 🔄 Part 8: State Management

### 8.1 Zustand Store for AI State

```typescript
// src/features/meditation-session/state/session-store.ts
import { create } from 'zustand';

interface SessionState {
  // AI streaming state
  streamingContent: string;
  isStreaming: boolean;

  // Session state
  currentPhase: Phase;
  sessionProgress: number;

  // Voice state
  isSpeaking: boolean;
  voiceSettings: VoiceSettings;

  // Actions
  startStreaming: () => void;
  updateContent: (content: string) => void;
  nextPhase: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  // Initial state
  streamingContent: '',
  isStreaming: false,
  currentPhase: 'awareness',
  sessionProgress: 0,
  isSpeaking: false,
  voiceSettings: {
    rate: 1,
    pitch: 1,
    voice: 'default',
  },

  // Actions
  startStreaming: () => set({ isStreaming: true }),
  updateContent: (content) => set({ streamingContent: content }),
  nextPhase: () => set((state) => ({
    currentPhase: getNextPhase(state.currentPhase),
  })),
}));
```

---

## 🧪 Part 9: Testing Strategy

### 9.1 Component Testing

```typescript
// src/features/meditation-session/components/SessionPlayer/SessionPlayer.test.tsx
import { render, screen } from '@testing-library/react';
import { SessionPlayer } from './SessionPlayer';
import { vi } from 'vitest';

// Mock AI SDK
vi.mock('@ai-sdk/react', () => ({
  useCompletion: () => ({
    completion: 'Welcome to your meditation journey...',
    isLoading: false,
  }),
}));

describe('SessionPlayer', () => {
  it('renders mobile layout on small screens', () => {
    // Mock mobile viewport
    window.innerWidth = 375;

    render(<SessionPlayer />);

    expect(screen.getByTestId('mobile-player')).toBeInTheDocument();
  });
});
```

---

## 📱 Part 10: PWA Configuration

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'Serenity Meditation',
        short_name: 'Serenity',
        theme_color: '#8B5CF6',
        background_color: '#1F2937',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
        ],
      },
      workbox: {
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.openai\.com\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'ai-cache',
            },
          },
        ],
      },
    }),
  ],
});
```

---

## 🎯 Success Metrics

### Performance
- First Contentful Paint < 1.5s on 3G
- Time to Interactive < 3s on mobile
- Lighthouse score > 90

### User Experience
- Touch targets meet WCAG guidelines
- Smooth transitions between phases
- Real-time AI streaming without lag

### Developer Experience
- 100% TypeScript coverage
- Storybook for all components
- Vertical slices enable parallel development

---

## 🔑 Key Technologies

- **AI**: Vercel AI SDK v5, OpenAI GPT-5/GPT-5-mini
- **Voice**: Web Speech API, OpenAI TTS (optional)
- **UI**: shadcn/ui, AI Elements, Tailwind CSS
- **State**: React Query, Zustand
- **Testing**: Vitest, React Testing Library
- **Documentation**: Storybook, MDX
- **Monitoring**: Vercel Analytics, Sentry

This plan modernizes your meditation app with cutting-edge AI while maintaining the existing beautiful UI and adding powerful new features for a truly personalized meditation experience.