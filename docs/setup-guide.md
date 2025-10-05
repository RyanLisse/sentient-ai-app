# 🚀 Development Environment Setup Guide

## Prerequisites

- Node.js 20+
- pnpm 9+
- Git
- VS Code / Cursor / Windsurf (with AI features)

## 1. Package Manager Setup (pnpm)

```bash
# Install pnpm globally
npm install -g pnpm@latest

# Verify installation
pnpm --version
```

## 2. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd serenity-meditation-app

# Install dependencies with pnpm
pnpm install

# Install AI SDK and related packages
pnpm add ai @ai-sdk/openai @ai-sdk/react
pnpm add zustand framer-motion
pnpm add -D @storybook/react-vite vitest @testing-library/react
```

## 3. AI Development Tools Setup

### 3.1 Spec-Kit Installation

Spec-Kit provides AI-powered code generation and development tools.

```bash
# Install uvx (if not already installed)
pip install uvx

# Initialize spec-kit for the project
uvx --from git+https://github.com/github/spec-kit.git specify init serenity-meditation

# This will create:
# - .specify/ directory with AI configurations
# - Custom prompts for Claude, Codex, and Cursor
```

### 3.2 Configure AI Assistants

#### Claude Configuration (.claude/claude_project.md)
```markdown
# Serenity Meditation App - Claude Project

## Context
You are working on an AI-powered meditation app using:
- React 18 + TypeScript + Vite
- Vercel AI SDK v5 with OpenAI GPT-5
- shadcn/ui + AI Elements
- Mobile-first design with vertical slices
- Storybook for component documentation

## Coding Standards
- Use functional components with TypeScript
- Follow mobile-first responsive design
- Implement vertical slice architecture
- Write comprehensive Storybook stories
- Use pnpm for package management
```

#### Cursor Configuration (.cursor/rules.md)
```markdown
# Cursor AI Rules for Serenity Meditation

## Project Structure
- `/src/features/` - Vertical slice features
- `/src/design-system/` - Design system components
- `/docs/` - Documentation

## Preferences
- Always use pnpm for package management
- Implement mobile-first CSS with Tailwind
- Use AI SDK v5 streaming for real-time content
- Create Storybook stories for all components
```

#### GitHub Copilot Configuration (.github/copilot-instructions.md)
```markdown
# GitHub Copilot Instructions

## Technology Stack
- TypeScript + React 18
- Vercel AI SDK v5
- OpenAI GPT-5 models
- shadcn/ui components
- Zustand for state management

## Code Style
- Functional components only
- TypeScript strict mode
- Mobile-first responsive design
- Comprehensive error handling
```

## 4. Environment Configuration

### 4.1 Create .env.local file

```bash
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL_DEV=gpt-5-mini
OPENAI_MODEL_PROD=gpt-5

# Supabase Configuration (existing)
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_key

# Development Settings
VITE_AI_STREAMING=true
VITE_ENABLE_TTS=true
VITE_STORYBOOK_PORT=6006
```

### 4.2 VS Code Settings (.vscode/settings.json)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.tsdk": "node_modules/typescript/lib",
  "files.associations": {
    "*.css": "tailwindcss"
  },
  "tailwindCSS.experimental.classRegex": [
    ["cn\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

## 5. Development Workflow

### 5.1 Start Development Servers

```bash
# Terminal 1: Start Vite dev server
pnpm dev

# Terminal 2: Start Storybook
pnpm storybook

# Terminal 3: Run tests in watch mode
pnpm test:watch
```

### 5.2 AI-Assisted Development

```bash
# Use spec-kit to generate components
uvx specify generate component MeditationPlayer

# Use spec-kit to generate features
uvx specify generate feature mood-tracking

# Generate AI prompts for meditation phases
uvx specify generate prompt meditation-phases
```

## 6. Project Scripts

Add these scripts to package.json:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "storybook": "storybook dev -p 6006",
    "build-storybook": "storybook build",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write \"src/**/*.{ts,tsx,css,md}\"",
    "type-check": "tsc --noEmit",
    "ai:generate": "uvx specify generate",
    "ai:chat": "uvx specify chat"
  }
}
```

## 7. Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "GitHub.copilot",
    "GitHub.copilot-chat",
    "ms-vscode.vscode-typescript-next",
    "ZixuanChen.vitest-explorer",
    "unifiedjs.vscode-mdx"
  ]
}
```

## 8. Git Configuration

### 8.1 .gitignore additions

```gitignore
# AI Development
.specify/
.cursor/
.claude/
*.log

# Environment
.env.local
.env.production

# Storybook
storybook-static/

# Testing
coverage/
```

### 8.2 Pre-commit hooks (.husky/pre-commit)

```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

pnpm type-check
pnpm lint
pnpm test:ci
```

## 9. Quick Start Commands

```bash
# Complete setup in one command
pnpm install && pnpm prepare && pnpm dev

# Run all checks
pnpm type-check && pnpm lint && pnpm test

# Build for production
pnpm build && pnpm preview
```

## 10. Troubleshooting

### Common Issues

1. **pnpm not found**: Install globally with `npm i -g pnpm`
2. **TypeScript errors**: Run `pnpm type-check` to identify issues
3. **Storybook not loading**: Clear cache with `rm -rf node_modules/.cache`
4. **AI SDK errors**: Verify OPENAI_API_KEY in .env.local

### Support Resources

- [Vercel AI SDK Docs](https://ai-sdk.dev)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Storybook Documentation](https://storybook.js.org)
- [Project Documentation](./docs/README.md)