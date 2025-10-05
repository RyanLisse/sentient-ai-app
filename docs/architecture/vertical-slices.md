# Vertical Slice Architecture

## Overview

Vertical Slice Architecture organizes code by features rather than technical layers. Each feature contains all the code needed to implement that functionality - from UI to data access.

## Benefits

1. **High Cohesion**: Related code stays together
2. **Low Coupling**: Features are independent
3. **Parallel Development**: Teams can work on different features simultaneously
4. **Easy to Understand**: New developers can focus on one feature at a time
5. **Scalable**: New features don't affect existing ones

## Implementation in Serenity

### Feature Structure

```
src/features/
├── meditation-session/        # Feature slice
│   ├── api/                 # API layer
│   │   ├── generate-meditation.ts
│   │   ├── session-hooks.ts
│   │   └── types.ts
│   ├── components/          # UI components
│   │   ├── SessionPlayer/
│   │   │   ├── SessionPlayer.tsx
│   │   │   ├── SessionPlayer.test.tsx
│   │   │   ├── SessionPlayer.stories.tsx
│   │   │   └── index.ts
│   │   ├── PhaseTransition/
│   │   └── BreathingGuide/
│   ├── ai/                  # AI integration
│   │   ├── MeditationStream.tsx
│   │   ├── prompts.ts
│   │   └── stream-handler.ts
│   ├── hooks/               # Feature-specific hooks
│   │   ├── useSession.ts
│   │   └── usePhaseTimer.ts
│   ├── state/               # State management
│   │   └── session-store.ts
│   ├── utils/               # Feature utilities
│   │   └── phase-helpers.ts
│   └── index.ts            # Public API
```

### Feature Public API

Each feature exports only what other features need:

```typescript
// src/features/meditation-session/index.ts
export { SessionPlayer } from './components/SessionPlayer';
export { useSession } from './hooks/useSession';
export { sessionStore } from './state/session-store';
export type { Session, Phase } from './api/types';
```

## Feature Examples

### 1. Meditation Session Feature

**Responsibilities:**
- Managing meditation session lifecycle
- Streaming AI-generated content
- Phase transitions
- Progress tracking
- Voice synthesis

**Dependencies:**
- AI SDK for content generation
- Web Speech API for TTS
- Zustand for state

### 2. Mood Tracking Feature

**Responsibilities:**
- Mood input and selection
- Mood history visualization
- AI mood analysis
- Mood-based recommendations

**Dependencies:**
- React Query for data fetching
- Recharts for visualization
- AI SDK for analysis

### 3. Voice Synthesis Feature

**Responsibilities:**
- Text-to-speech conversion
- Voice selection and settings
- Audio playback controls
- Volume and rate adjustments

**Dependencies:**
- Web Speech API
- OpenAI TTS (optional)

### 4. AI Chat Feature

**Responsibilities:**
- Real-time chat interface
- Message streaming
- Context management
- Conversation history

**Dependencies:**
- AI Elements components
- Vercel AI SDK v5
- React Query for history

## Cross-Feature Communication

Features communicate through:

1. **Events**: Using custom events or event emitter
2. **Shared State**: Via Zustand stores
3. **Props**: Parent components orchestrate
4. **Hooks**: Shared hooks in lib/

### Example: Session Complete Event

```typescript
// Meditation session emits event
const completeSession = () => {
  window.dispatchEvent(
    new CustomEvent('session:complete', {
      detail: { duration, phase, mood }
    })
  );
};

// Mood tracking listens
useEffect(() => {
  const handler = (e: CustomEvent) => {
    trackMood(e.detail);
  };
  window.addEventListener('session:complete', handler);
  return () => window.removeEventListener('session:complete', handler);
}, []);
```

## Testing Strategy

Each feature has its own tests:

```
meditation-session/
├── components/
│   └── SessionPlayer/
│       ├── SessionPlayer.test.tsx      # Unit tests
│       └── SessionPlayer.e2e.tsx       # E2E tests
├── api/
│   └── generate-meditation.test.ts     # API tests
├── hooks/
│   └── useSession.test.ts             # Hook tests
└── state/
    └── session-store.test.ts          # State tests
```

## Adding New Features

1. Create feature folder in `src/features/`
2. Add standard subfolders (api, components, etc.)
3. Implement feature logic
4. Export public API in index.ts
5. Add Storybook stories
6. Write tests
7. Document in feature README

## Best Practices

### DO:
- Keep features independent
- Export minimal public API
- Co-locate related code
- Write feature-specific tests
- Document feature boundaries

### DON'T:
- Import from feature internals
- Share component state across features
- Create circular dependencies
- Mix feature concerns
- Skip the public API

## Feature Size Guidelines

### Small Feature (1-3 components)
```
voice-settings/
├── components/
│   └── VoiceSelector/
├── hooks/
│   └── useVoice.ts
└── index.ts
```

### Medium Feature (4-8 components)
```
mood-tracking/
├── api/
├── components/
├── hooks/
├── state/
└── index.ts
```

### Large Feature (9+ components)
```
meditation-session/
├── api/
├── components/
│   ├── player/
│   ├── controls/
│   └── visualization/
├── ai/
├── hooks/
├── state/
├── utils/
└── index.ts
```

## Migration Path

To migrate existing code to vertical slices:

1. Identify feature boundaries
2. Move related components together
3. Extract shared code to lib/
4. Create feature public APIs
5. Update imports
6. Add tests
7. Document changes

## Conclusion

Vertical Slice Architecture in Serenity enables:
- Fast feature development
- Easy maintenance
- Clear boundaries
- Parallel work
- Scalable growth

Each feature is a mini-application, complete and self-contained, making the codebase easier to understand and modify.