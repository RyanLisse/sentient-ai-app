# Using Spec Kit for AI-Driven Development

## Overview

Spec Kit is GitHub's open-source toolkit for spec-driven development that structures your development workflow into four phases: Specify, Plan, Tasks, and Implement. This guide shows how to use it with the Serenity Meditation App.

## Installation

### Method 1: Using uvx (Recommended)
```bash
# Install uv package manager
python3 -m pip install --user uv

# Initialize spec-kit in your project
uvx --from git+https://github.com/github/spec-kit.git specify init --ai claude --here
```

### Method 2: Manual Setup
We've already created the spec files manually in `.specify/` directory:
- `spec.md` - User-facing specification
- `plan.md` - Technical implementation plan
- `tasks.md` - Actionable tasks
- `config.yaml` - Configuration
- `README.md` - Documentation

## Using Spec Kit with AI Assistants

### With Claude (Claude.ai or Claude Code)

When starting a new conversation, provide context:
```
I'm building the Serenity Meditation App. Please review the specifications in .specify/spec.md and help me implement Task 2.1 from .specify/tasks.md
```

Example prompts:
```
Based on .specify/spec.md, create the MeditationPlayer component with mobile-first design

Following .specify/plan.md architecture, implement the AI streaming service

Using .specify/tasks.md Sprint 1, set up the design system
```

### With Cursor

1. Add spec files to context:
```
@.specify/spec.md @.specify/plan.md @.specify/tasks.md
```

2. Use Cursor commands:
```
/explain Review the meditation app specs
/generate Create the SessionPlayer component from Task 3.1
/refactor Update to match the vertical slice architecture
```

### With GitHub Copilot

Reference specs in comments:
```typescript
// Implement meditation streaming as specified in .specify/spec.md
// Follow vertical slice pattern from .specify/plan.md
// Task 2.2: Meditation Streaming

export async function streamMeditation({
  // Copilot will use spec context to generate code
```

## Workflow Example

### Step 1: Review Specifications
```bash
# Check current requirements
cat .specify/spec.md

# Review technical plan
cat .specify/plan.md

# See current tasks
cat .specify/tasks.md | grep "Task 2"
```

### Step 2: Select a Task
From `.specify/tasks.md`, pick a task like:
- Task 2.1: Create AI Service Layer

### Step 3: Generate Implementation with AI
```typescript
// With Copilot/Cursor active, start typing:

// Task 2.1: AI Service Layer from .specify/tasks.md
// Following .specify/plan.md architecture

// The AI will generate based on your specs:
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const models = {
  development: openai('gpt-5-mini'),
  production: openai('gpt-5'),
};

// ... AI continues implementation
```

### Step 4: Validate Against Specs
Check implementation matches specifications:
- Does it follow the architecture in `plan.md`?
- Does it complete the task from `tasks.md`?
- Does it meet requirements in `spec.md`?

### Step 5: Update Progress
Mark completed tasks:
```markdown
# In .specify/tasks.md
- [x] Task 2.1: Create AI Service Layer  # Mark as complete
```

## Best Practices

### 1. Keep Specs as Context
Always include relevant spec files when working with AI:
```bash
# Create an AI context file
cat .specify/spec.md .specify/plan.md > ai-context.md
```

### 2. Reference Specific Sections
Point AI to exact parts of specs:
```
Implement the "Multi-phase Sessions" feature from .specify/spec.md section 1
```

### 3. Iterative Development
- Start with spec
- Generate code with AI
- Test implementation
- Refine spec if needed
- Regenerate if necessary

### 4. Use Templates from Config
Reference templates in `.specify/config.yaml`:
```yaml
# Component template example
templates:
  component: |
    import { cn } from '@/lib/utils';
    // ... template structure
```

## Common Commands

### Generate Feature
```bash
# Ask AI to create a new feature
"Create the mood-tracking feature following .specify/config.yaml feature template"
```

### Generate Component
```bash
# Ask AI to create a component
"Generate MoodInput component using .specify/config.yaml component template"
```

### Review Architecture
```bash
# Ask AI to validate architecture
"Does this implementation follow the vertical slice architecture in .specify/plan.md?"
```

## Troubleshooting

### Issue: AI not following specs
**Solution**: Explicitly reference spec sections
```
According to .specify/spec.md section "AI-Powered Meditation Generation", implement...
```

### Issue: Generated code doesn't match architecture
**Solution**: Provide more context
```
Following the vertical slice pattern in .specify/plan.md, where each feature has api/, components/, state/...
```

### Issue: Tasks too vague
**Solution**: Break down further in tasks.md
```markdown
# Instead of:
- [ ] Implement AI integration

# Use:
- [ ] Install AI SDK v5: pnpm add ai @ai-sdk/openai
- [ ] Create config.ts with model selection
- [ ] Implement streamMeditation function
```

## Integration with Development Flow

### 1. Sprint Planning
Use `tasks.md` for sprint planning:
```markdown
## Sprint 2: AI Integration (Current)
- [x] Task 2.1: AI Service Layer
- [ ] Task 2.2: Meditation Streaming  # Next
- [ ] Task 2.3: Voice Synthesis
```

### 2. Daily Development
1. Pick task from current sprint
2. Load specs into AI context
3. Generate implementation
4. Test and refine
5. Mark task complete

### 3. Code Reviews
Reference specs in PRs:
```markdown
## PR Description
Implements Task 2.2 from .specify/tasks.md

### Spec Compliance
- ✅ Follows vertical slice architecture (plan.md)
- ✅ Implements streaming as specified (spec.md)
- ✅ Uses GPT-5 model (plan.md)
```

## Advanced Usage

### Custom Prompts
Add domain-specific prompts to `config.yaml`:
```yaml
prompts:
  meditation: |
    You are Tomo, an empathetic AI meditation guide...

  component: |
    Create a mobile-first React component...
```

### Validation Scripts
Create scripts to validate implementation:
```bash
#!/bin/bash
# validate-spec.sh

# Check if all specified features exist
grep -h "^##" .specify/spec.md | while read feature; do
  echo "Checking: $feature"
  # Validate feature implementation
done
```

## Resources

- [GitHub Spec Kit Repository](https://github.com/github/spec-kit)
- [Blog Post: Spec-Driven Development with AI](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai)
- [Project Specs](.specify/README.md)
- [Implementation Plan](architecture/implementation-plan.md)

## Next Steps

1. Review `.specify/tasks.md` for current sprint
2. Choose a task to implement
3. Load specs into your AI assistant
4. Generate code following specifications
5. Test and validate against requirements
6. Update task status
7. Repeat for next task

Remember: The specs are your source of truth. Keep them updated and always reference them when working with AI assistants.