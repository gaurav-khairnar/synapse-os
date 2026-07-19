# SYNAPSE OS Architecture

## Project vision

SYNAPSE OS is an operating-system-inspired engineering portfolio. It is designed as a durable frontend system, not a collection of one-off pages: reusable primitives, feature ownership, and semantic design tokens support every future experience.

## Engineering philosophy

- Architecture first: preserve clear ownership and stable boundaries.
- Design system first: build reusable primitives before feature-specific UI.
- Accessibility first: use semantic HTML, native controls, and visible focus states by default.
- AI-readable code: use explicit names and focused files that explain their role.
- Single responsibility: each module should have one clear purpose.
- Token-driven design: use centralized colors, spacing, typography, motion, radius, shadow, and glow values.
- Feature ownership: keep feature implementation details inside the owning feature.

## Folder structure

| Folder           | Responsibility                                                     |
| ---------------- | ------------------------------------------------------------------ |
| `src/app`        | App Router entry points, root metadata, and global styles.         |
| `src/components` | Reusable, feature-agnostic UI and layout primitives.               |
| `src/features`   | Isolated product capabilities and their private implementation.    |
| `src/constants`  | Static application constants and design tokens.                    |
| `src/config`     | Application-wide configuration composed from constants.            |
| `src/hooks`      | Reusable React hooks with a focused purpose.                       |
| `src/providers`  | Future application-level provider composition.                     |
| `src/services`   | Future external integrations, APIs, and telemetry boundaries.      |
| `src/stores`     | Shared client state with explicit ownership.                       |
| `src/lib`        | Small cross-cutting utilities that improve consistency.            |
| `src/types`      | Reusable, framework-independent TypeScript types.                  |
| `src/styles`     | Future shared stylesheet layers that do not belong to a component. |
| `src/assets`     | Static visual and media assets.                                    |

## Naming conventions

- Components use PascalCase filenames and matching PascalCase exports: `Button.tsx` exports `Button`.
- Hooks begin with `use`: `useViewportState.ts`.
- Types use descriptive PascalCase names: `TerminalCommand`.
- Constants use descriptive camelCase exports: `motionDurationTokens`.
- Token files use `<domain>.tokens.ts`: `spacing.tokens.ts`.
- Motion values use intent names such as `hover` and `pageTransition`, not anonymous durations.
- Configuration uses descriptive camelCase filenames: `theme.ts`, `site.ts`.

## Component convention

Start with `Component.tsx` for a focused primitive. Add `Component.types.ts`, `Component.constants.ts`, or `Component.motion.ts` only when that concern becomes substantial. Add an `index.ts` when a directory exposes a stable public API. Not every component needs companion files.

## Feature convention

Each feature owns its components, types, hooks, constants, motion, and configuration when needed. Features may consume shared primitives, but should not expose implementation details through unrelated folders or duplicate shared design tokens.

## Token philosophy

Colors, spacing, typography, motion, radius, shadow, glow, borders, opacity, breakpoints, and z-index values are centralized in `src/constants/tokens`. Use these values through semantic Tailwind classes or configuration. Avoid introducing a hardcoded value when an equivalent reusable token exists.

## AI contribution guide

- Do not rename or reorganize established architecture without explicit approval.
- Prefer explicit names over generic helpers or abbreviations.
- Keep one responsibility per file and avoid unnecessary abstractions.
- Preserve semantic HTML, keyboard access, and visible focus treatment.
- Use shared design tokens and component primitives before creating local equivalents.
- Keep feature-specific code inside its owning feature.
- Run the repository verification commands before handoff.
