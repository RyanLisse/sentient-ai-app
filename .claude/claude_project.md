# Serenity Meditation App - Claude Project Configuration

## 🎯 Project Overview
You are working on Serenity, an AI-powered meditation app that provides personalized guided meditation experiences using cutting-edge AI technology.

## 🏗️ Architecture
- **Vertical Slice Architecture**: Features are organized by functionality (meditation-session, mood-tracking, voice-synthesis, ai-chat)
- **Mobile-First Design**: All components start with mobile design, then scale up
- **Design System**: Component-driven with Storybook documentation

## 💻 Technology Stack

### Core Technologies
- **Frontend**: React 18 + TypeScript + Vite
- **AI**: Vercel AI SDK v5 with OpenAI GPT-5/GPT-5-mini
- **UI Components**: shadcn/ui + AI Elements + Tailwind CSS
- **State Management**: Zustand (AI state) + React Query (server state)
- **Backend**: Supabase (Auth + Database)
- **Voice**: Web Speech API + OpenAI TTS
- **Package Manager**: pnpm (NOT npm or yarn)

### Development Tools
- **Component Documentation**: Storybook 8
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + Prettier + TypeScript strict mode

## 📁 Project Structure
```
src/
├── features/              # Vertical slices
│   ├── meditation-session/
│   ├── mood-tracking/
│   ├── voice-synthesis/
│   └── ai-chat/
├── design-system/         # Design system components
│   ├── tokens/           # Design tokens
│   ├── primitives/       # Base components
│   ├── components/       # UI components
│   └── patterns/         # Composite patterns
├── lib/                  # Shared utilities
│   ├── ai/              # AI SDK configuration
│   └── utils/           # Helper functions
└── components/           # Existing shadcn components
```

## 🎨 Coding Standards

### Component Development
- **Always use functional components** with TypeScript
- **Mobile-first responsive design** using Tailwind CSS
- **Accessibility first**: WCAG AA compliance, 44x44px minimum touch targets
- **Component stories**: Every component must have Storybook documentation

### TypeScript Guidelines
```typescript
// ✅ Good - Explicit types
interface MeditationPlayerProps {
  phase: Phase;
  mood: UserMood;
  onComplete: () => void;
}

// ❌ Bad - Any or implicit types
const player = (props: any) => { }
```

### State Management
- **Zustand** for AI streaming state and session management
- **React Query** for server state and API calls
- **Local state** with useState for component-specific state

### AI Integration Patterns
```typescript
// Use AI SDK v5 streaming
import { useCompletion } from '@ai-sdk/react';
import { streamText } from 'ai';

// AI Elements for UI
import { Conversation, Message, Response } from '@/components/ai-elements';
```

## 🔧 Development Workflow

### Commands (Always use pnpm)
```bash
pnpm dev          # Start development server
pnpm storybook    # Start Storybook
pnpm test         # Run tests
pnpm build        # Build for production
```

### Feature Development Process
1. Create vertical slice folder structure
2. Implement mobile design first
3. Add Storybook stories
4. Write tests
5. Scale up to tablet/desktop

## 📝 Key Features to Implement

### Phase 1: Core AI Integration
- [ ] Replace Supabase Edge Function with AI SDK v5 streaming
- [ ] Implement GPT-5 meditation content generation
- [ ] Add Web Speech API for voice synthesis
- [ ] Create AI Elements chat interface

### Phase 2: Enhanced UX
- [ ] Real-time meditation streaming
- [ ] Personalized mood analysis
- [ ] Voice-guided sessions
- [ ] Progress tracking visualization

### Phase 3: Polish
- [ ] PWA configuration
- [ ] Offline support
- [ ] Performance optimization
- [ ] Analytics integration

## 🚫 Important Notes

### DO NOT:
- Use npm or yarn (use pnpm exclusively)
- Create class components (functional only)
- Skip mobile design (mobile-first always)
- Ignore TypeScript types (strict mode enabled)
- Create files without proper vertical slice structure

### ALWAYS:
- Write comprehensive TypeScript types
- Create Storybook stories for new components
- Follow mobile-first responsive design
- Use AI SDK v5 for all AI features
- Test on actual mobile devices

## 📚 Resources
- [Implementation Plan](/docs/architecture/implementation-plan.md)
- [AI SDK v5 Docs](https://ai-sdk.dev)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Project Documentation](/docs/README.md)

## 🎯 Current Focus
Implementing AI-powered meditation generation with real-time streaming, mobile-first player interface, and voice synthesis using Web Speech API.

Remember: This is a meditation app focused on emotional wellness and mental health. All features should promote calmness, mindfulness, and positive user experiences.