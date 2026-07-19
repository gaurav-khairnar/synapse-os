# Contributing to SYNAPSE OS

## Repository philosophy

SYNAPSE OS prioritizes explicit architecture, accessible reusable primitives, and token-driven design. Improve the repository without weakening ownership boundaries or introducing speculative abstractions.

## Development workflow

1. Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing structure or shared primitives.
2. Make the smallest focused change that satisfies the task.
3. Reuse existing tokens and component exports before adding alternatives.
4. Keep feature implementation within its feature directory.

## Coding standards

- Use strict TypeScript; do not use `any`.
- Name React component files and exports in PascalCase.
- Use semantic HTML and native controls whenever possible.
- Add concise JSDoc to exported reusable components.
- Use explicit named barrel exports; do not use wildcard exports.
- Do not add dependencies or new abstractions without a clear need.

## Commit expectations

Keep commits focused, reviewable, and scoped to one concern. Use an imperative summary that explains the architectural intent.

## Verification

Run before handoff:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Definition of done

A change is complete when it is scoped, typed, accessible where applicable, token-driven where applicable, documented when it creates a reusable public API, and all verification commands pass.
