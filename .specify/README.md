# Spec-Driven Development with Spec Kit

This directory contains the specification files for the Serenity Meditation App, following the Spec-Driven Development methodology using GitHub's Spec Kit.

## Files

### 📋 `spec.md`
The complete user-facing specification describing what the app does, user journeys, and success metrics.

### 🏗️ `plan.md`
Technical implementation plan detailing architecture, technology choices, and development phases.

### ✅ `tasks.md`
Granular, actionable tasks broken down by sprint with specific implementation details.

### ⚙️ `config.yaml`
Spec Kit configuration defining project settings, AI assistant preferences, and code templates.

## Workflow

### 1. Specify Phase
Define what you want to build from a user perspective:
```bash
# Review and update spec.md
# Focus on user experience, not technical details
```

### 2. Plan Phase
Create technical implementation strategy:
```bash
# Review and update plan.md
# Define architecture and technology choices
```

### 3. Tasks Phase
Break down into actionable items:
```bash
# Review and update tasks.md
# Create specific, implementable tasks
```

### 4. Implementation Phase
Use AI to generate code based on specs:
```bash
# With Claude, Cursor, or Copilot:
# Reference the spec files for context
# Generate code following the patterns defined
```

## Using with AI Assistants

### Claude
When working with Claude, reference these specs:
```
Based on `.specify/spec.md`, implement the meditation player component
Following `.specify/tasks.md` Task 3.1, create the mobile-first UI
```

### Cursor
Add to Cursor's context:
```
@.specify/spec.md @.specify/plan.md
Implement the AI streaming feature
```

### GitHub Copilot
Reference in comments:
```typescript
// Implement meditation streaming as defined in .specify/spec.md
// Following vertical slice architecture from .specify/plan.md
```

## Commands

### Generate Component
```bash
# Use AI to generate based on spec
# Reference: .specify/config.yaml templates.component
```

### Generate Feature
```bash
# Create new vertical slice
# Reference: .specify/tasks.md Feature Components section
```

### Review Progress
```bash
# Check completed tasks in tasks.md
# Update sprint progress
```

## Best Practices

1. **Keep Specs Updated**: Update spec files as requirements change
2. **Reference in Code**: Link implementations to spec sections
3. **AI Context**: Always provide spec files as context to AI
4. **Iterative Refinement**: Refine specs based on implementation learnings
5. **Documentation**: Keep specs as living documentation

## Integration with Development

### Pre-commit Hook
Consider adding a git hook to ensure specs are reviewed:
```bash
#!/bin/sh
echo "Have you updated .specify files if requirements changed? (y/n)"
```

### CI/CD Integration
- Validate implementation against specs
- Generate documentation from specs
- Track spec coverage

## Resources

- [Spec Kit Documentation](https://github.com/github/spec-kit)
- [Spec-Driven Development Blog Post](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai)
- [Project Documentation](/docs/README.md)

## Next Steps

1. Review the current specs
2. Start with Sprint 1 tasks from `tasks.md`
3. Use AI assistants with spec context
4. Track progress by updating task checkboxes
5. Refine specs based on implementation feedback