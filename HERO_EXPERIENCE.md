# SYNAPSE OS Hero Experience

## Status and scope

Frozen Sprint 4A blueprint. This document is the single source of truth for Sprint 4B. It specifies the Hero experience only; it contains no implementation direction that requires new copy, technologies, projects, or client claims.

The Hero is the control console revealed after SYNAPSE OS has completed booting. In its first five seconds, it must establish the engineer's identity, engineering direction, and a clear reason to continue. It should communicate discipline, systems thinking, technical curiosity, premium craftsmanship, and a future-focused mindset through structure and restraint, never through marketing language or generic portfolio conventions.

All content remains semantic and content-independent. Final copy is deferred. The following placeholders are the only permitted content references in this specification:

- `[ENGINEER_NAME]`
- `[PRIMARY_ENGINEERING_STATEMENT]`
- `[SUPPORTING_STATEMENT]`
- `[CURRENT_DIRECTION]`
- `[CORE_DOMAIN_LIST]`
- `[PRIMARY_CTA]`
- `[SECONDARY_CTA]`
- `[STATUS_LABEL]`
- `[SOCIAL_ACCESS]`

## 1. Hero layout blueprint

```text
Application navigation
        ↓
Hero canvas
        ↓
Background system layer
        ↓
Identity layer
        ↓
Primary engineering statement
        ↓
Supporting/context layer
        ↓
Technology/domain layer
        ↓
Action layer
        ↓
Live-status layer
        ↓
Scroll cue
```

| Layer                         | Responsibility                                                                                                                                                                                                    |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Application navigation        | Provides stable global orientation and access to the rest of the portfolio. It is available, but visually subordinate to identity and the primary statement.                                                      |
| Hero canvas                   | Establishes a self-contained first viewport with deliberate margins, a clear content field, and space for the system background. It must not create an isolated visual language from the rest of the application. |
| Background system layer       | Supplies quiet spatial context: an engineering-console environment, not information to read or operate. It must never compete with foreground content.                                                            |
| Identity layer                | States `[ENGINEER_NAME]` and the role/identity classification necessary to identify the person. It is the entry point to the content, not the largest visual object.                                              |
| Primary engineering statement | Presents `[PRIMARY_ENGINEERING_STATEMENT]`. This is the Hero's dominant semantic and visual message.                                                                                                              |
| Supporting/context layer      | Gives `[SUPPORTING_STATEMENT]` and/or `[CURRENT_DIRECTION]` enough context to make the primary statement credible without becoming biography, résumé, or invented evidence.                                       |
| Technology/domain layer       | Groups `[CORE_DOMAIN_LIST]` as compact domains or capabilities. It supports orientation and is never a dense tool inventory.                                                                                      |
| Action layer                  | Contains primary and secondary paths whose labels are supplied later. Its layout makes the intended next step obvious without coercive emphasis.                                                                  |
| Live-status layer             | Shows `[STATUS_LABEL]` as low-priority system context. It conveys availability or current direction only when finalized; it must not claim a fabricated real-time state.                                          |
| Scroll cue                    | Signals that the Hero is an entry point to a longer experience. It is informational, non-essential, and must not be the only way to discover additional content.                                                  |

## 2. Visual hierarchy and responsive behavior

### Information priority and reading flow

1. `[PRIMARY_ENGINEERING_STATEMENT]`
2. `[ENGINEER_NAME]` and identity classification
3. `[SUPPORTING_STATEMENT]` / `[CURRENT_DIRECTION]`
4. `[PRIMARY_CTA]`, then `[SECONDARY_CTA]`
5. `[CORE_DOMAIN_LIST]`
6. `[STATUS_LABEL]`, navigation, and scroll cue

The eye should enter at the identity and immediately settle on the primary engineering statement. It then moves through the supporting context to the action layer. The technology/domain layer and status signal reward a second scan; the background carries no required information. Do not force a zig-zag scan, require reading terminal-like microcopy, or split the primary message across competing columns.

### Breakpoint contract

| Viewport                         | Required behavior                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | Use the canvas to create a confident asymmetric control-console composition: the primary content field is dominant, while system context can occupy quiet peripheral space. Navigation remains globally visible. CTA actions may remain inline when their targets are distinguishable. Background depth may be most apparent here, but still stays beneath content. |
| Tablet (`md` through below `lg`) | Preserve the same semantic order and reduce peripheral system context before compressing primary content. Maintain a single dominant reading column; surrounding elements may reflow around it. Keep actions easily distinguishable and avoid a crowded two-column compromise.                                                                                      |
| Mobile (below `md`)              | Use one linear reading flow: identity, statement, context, domains, actions, status, scroll cue. Actions stack or otherwise meet comfortable touch targets. Hide or simplify decorative system detail first. Navigation must retain a usable compact form without obstructing Hero content.                                                                         |

No breakpoint may reorder the semantic focus, hide the primary CTA, rely on hover, or make the primary statement smaller merely to preserve decoration.

## 3. Motion timeline

This timeline begins only when Boot owns the `Completed` state and its completion callback has been issued. The Hero may be prepared behind Boot, but no Hero entrance may be visible before the handoff.

| Sequence | Moment                    | Visible result                                                                | Motion rule                                                                                                                                            |
| -------- | ------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0        | Boot completion           | Boot remains visually continuous for the start of the handoff.                | No hard cut, flash, or layout jump.                                                                                                                    |
| 1        | Overlay release           | The Boot overlay fades away to reveal the already-composed Hero canvas.       | Use the existing `pageTransition`/`cinematic` intent; opacity only unless the shared motion system already defines an equivalent restrained transform. |
| 2        | System acknowledgement    | A single quiet signal acknowledgement establishes that the console is active. | One controlled signal pulse; no looping attention effect.                                                                                              |
| 3        | Identity arrival          | Identity layer becomes readable.                                              | Short, stable reveal before the primary statement.                                                                                                     |
| 4        | Primary statement arrival | The dominant engineering statement becomes readable.                          | This receives the clearest entrance emphasis. No typewriter effect, scramble, bounce, or overshoot.                                                    |
| 5        | Context and domains       | Supporting context and domain layer become available.                         | Stagger only enough to preserve information hierarchy; they must not delay comprehension.                                                              |
| 6        | Actions and status        | CTAs, status, and scroll cue enter.                                           | Actions settle before optional status/scroll information.                                                                                              |
| 7        | Ambient state             | The full Hero is stable.                                                      | Background may retain a very low-amplitude ambient signal. Foreground content must remain still.                                                       |
| 8        | Idle state                | The Hero remains immediately operable.                                        | No automatic recurring entrance sequence and no animation that blocks interaction.                                                                     |

The normal reveal uses existing motion intents (`fast`, `normal`, `slow`, `cinematic`, `signal`, and `pageTransition`) rather than new anonymous timings. The entire post-Boot reveal should complete within the existing boot reveal window plus at most one `cinematic` interval; primary content must be readable before optional ambient detail. With reduced motion enabled, Boot handoff is a brief opacity transition and Hero content is immediately available in final order; ambient motion is disabled.

## 4. Information architecture

```text
Identity
    ↓
Engineering direction
    ↓
Current focus / supporting context
    ↓
Core domains
    ↓
Primary action
    ↓
Secondary action
    ↓
Social access and global navigation
    ↓
Optional live-status and continuation cue
```

The architecture establishes purpose before evidence-like detail and action before secondary access. Social access belongs to global navigation or the Hero's terminal area only when it does not interrupt the main action path. The Hero must not contain a project index, timeline, skill matrix, testimonials, or any information that requires the visitor to understand the rest of the portfolio before acting.

## 5. Interaction specification

### Pointer and hover

Pointer movement may create only a subtle, non-essential response in the background system layer, such as a localized signal awareness or depth shift. It must not move reading content, simulate a cursor chase, reveal hidden required information, or cause continuous repaint-heavy effects. Interactive elements respond using the frozen shared hover intent, visible contrast, and restrained glow/border feedback. Hover is confirmation, not spectacle.

### Keyboard and focus

All interactive controls are reachable by native keyboard navigation. The Tab order follows the visible and semantic order: global navigation, primary CTA, secondary CTA, social access (if rendered), then any other native interactive control. Background layers, status decoration, and scroll cue are not keyboard stops unless they are genuine controls. A visible shared focus ring is mandatory, must not be clipped, and must not be replaced with glow alone. `Enter`/`Space` retain native activation semantics; `Escape` retains Boot's skip behavior only while Boot controls the view and has no Hero-specific override after completion.

### Scroll and mobile

Scrolling transitions naturally from Hero to subsequent content. The Hero must not hijack scroll, pin the user, use scroll-jacking, or require a special gesture to leave. The scroll cue may gently acknowledge the next section once, but is never animated continuously. On touch, background pointer effects are removed; taps provide the same clear pressed/active feedback as desktop controls. Tap targets use the existing layout and spacing tokens to remain comfortably usable.

### Reduced motion

Respect `prefers-reduced-motion` before playback. Remove non-essential pointer response, ambient movement, staggered sequencing, cursor-like effects, and pulsing. Preserve state changes through static hierarchy, contrast, and a brief non-flashing transition. No interaction outcome may depend on motion.

## 6. Background philosophy

The background is a restrained hybrid of an engineering grid, signal network, and embedded dashboard. It should imply a real control-console workspace: ordered coordinates, sparse connection paths, occasional register-like panels, and localized signal activity. PCB inspiration may appear in the geometry and routing discipline, but it must not become a literal motherboard illustration. Laboratory-display cues may appear as calibration and containment, not dense telemetry.

The background is spatial atmosphere, not a second interface. It contains no fake diagnostics, fake data streams, fake code, decorative numbers, progress indicators, matrix rain, hex dumps, or hacker-film motifs. Its density drops toward the primary content field and on smaller viewports. Any background visual language must use the existing semantic colors and tokenized border, opacity, glow, shadow, and z-index systems.

## 7. Lighting philosophy

The canvas is predominantly dark and calm. Soft white carries primary reading contrast; muted gray carries supporting text; terminal green and signal cyan identify system acknowledgement; electric blue is reserved for concise interaction or directional emphasis. Existing accent tokens determine the exact values.

Lighting communicates depth through a limited number of deliberate sources: a quiet ambient field, localized signal illumination, and control focus. Glow is tight, low-opacity, and adjacent to a meaningful system or interactive state. It must not wash over text, blur edges, substitute for focus indication, or create a neon aesthetic. The brightest visual point is primary readable content or the active primary action—not background decoration. Contrast remains stable across all ambient states.

## 8. Typography hierarchy

| Level      | Existing primitive/token family            | Use in Hero                                                                                                            |
| ---------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Display    | `Display` / `display-hero`                 | `[PRIMARY_ENGINEERING_STATEMENT]` only. It carries the principal idea and is not reused for decorative labels.         |
| Heading    | `Heading` / `heading`                      | Major semantic grouping where a heading is required, including an accessible Hero heading strategy.                    |
| Subheading | `SubHeading` / `subheading`                | Supporting direction or grouped context that must remain below the display statement.                                  |
| Body       | `Body` / `body`                            | `[SUPPORTING_STATEMENT]` and concise explanatory context.                                                              |
| Label      | `Label` / `label`                          | Identity classification, compact domain categories, and control-adjacent metadata.                                     |
| Caption    | `Caption` / `caption`                      | Low-priority explanatory detail and the scroll cue.                                                                    |
| Status     | `StatusBadge` plus label/caption hierarchy | `[STATUS_LABEL]`; concise, factual, and visually peripheral.                                                           |
| Terminal   | `TerminalText` / `terminal`                | Reserved for authentic system context only. It must not become the primary narrative or be used to fabricate activity. |
| Code       | `CodeText` / `code`                        | Reserved for genuine code-like identifiers if a finalized content model requires them; not decorative filler.          |

Use the existing Space Grotesk, Inter, and JetBrains Mono family roles through their shared primitives. Do not introduce an additional typeface, duplicate typography primitive, or content effect that simulates typing. The Hero's primary statement is exactly one clear semantic heading in the document outline.

## 9. CTA philosophy

The primary CTA owns the visitor's most valuable next step after understanding the Hero—for example, entering the most relevant evidence or initiating a deliberate professional contact path once those choices are finalized. It is visually dominant, directly actionable, and represented by `[PRIMARY_CTA]` only.

The secondary CTA offers an alternate, lower-commitment exploration path represented by `[SECONDARY_CTA]`. It must be genuinely useful, not a duplicate destination, disguised primary action, or a vague generic label. Expected behavior is simple: visitors who are ready select the primary action; visitors seeking more context select the secondary action or continue scrolling. CTA labels and destinations are deliberately unresolved until profile content is approved.

## 10. Performance budget

| Area                     | Frozen budget / decision                                                                                                                                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First Contentful Paint   | Target at or below 1.8 s on a representative mobile network/device profile. Textual Hero structure and initial background color must not wait for non-critical effects.                                                    |
| Largest Contentful Paint | Target at or below 2.5 s. The LCP candidate must be the primary text content, not a Hero image, canvas, or decorative background.                                                                                          |
| Hero loading strategy    | Prepare Hero code and only essential visual assets while Boot runs. Render the semantic Hero shell without awaiting optional decoration. Avoid a post-Boot blank state.                                                    |
| Hydration                | Keep the reading structure server-renderable where possible. Hydrate only controls and features that require client behavior; background pointer response and optional ambient behavior must be independently deferrable.  |
| Animation                | Use only compositor-friendly opacity and transform effects already sanctioned by shared motion tokens. Do not animate layout, expensive filters, large shadows, or text metrics.                                           |
| GPU/CPU                  | One restrained background effect at a time; pause or simplify non-essential ambient work when reduced motion, low-power, or constrained viewport conditions demand it. No continuous full-screen canvas/WebGL requirement. |
| Assets                   | No required Hero bitmap, video, font, or data request may delay readable identity, statement, or CTA. Lazy-load nonessential assets; omit them when they do not improve comprehension.                                     |
| Stability                | Reserve space for all foreground layers and avoid cumulative layout shift during Boot-to-Hero handoff.                                                                                                                     |

Metrics are delivery gates to be measured in Sprint 4B with production-like conditions. If an optional visual treatment threatens these budgets, retain the content experience and remove or defer the treatment.

## 11. Accessibility contract

- The page retains one logical `h1`; the Hero's primary engineering statement is that heading unless the finalized page composition explicitly assigns the single `h1` elsewhere. Any exception requires an architecture revision, not an implementation shortcut.
- Landmarks remain semantic: global navigation is navigation, main Hero content lives within `main`, and CTA actions use native links or buttons according to destination/action semantics.
- Reading and focus order match the information architecture. Visual placement must never create a different keyboard or screen-reader sequence.
- All actionable controls have programmatic names, clear destinations/actions, native semantics, visible focus, and an accessible target size based on the frozen spacing system.
- Decorative background and signal effects are excluded from the accessibility tree. Status is announced only when it is meaningful, user-relevant, and genuinely changes; a static label is not a live region.
- Text and control contrast meet WCAG 2.2 AA: at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for essential non-text UI/focus indicators. Never depend on color alone for interactive or status meaning.
- Motion follows the reduced-motion contract above and avoids flashing. No animation may exceed safe flashing thresholds or interfere with reading.
- The scroll cue is supplementary; subsequent content remains discoverable through normal document structure and navigation.

## 12. Engineering constraints

Sprint 4B must:

- reuse the existing design system, semantic color tokens, spacing, breakpoints, typography, border, glow, shadow, opacity, z-index, and motion tokens;
- use established typography, UI, and layout primitives before creating a Hero-local abstraction;
- preserve the frozen Boot implementation and its state machine; no Boot redesign is authorized;
- keep all Hero-specific implementation in `src/features/hero` and expose only a focused public feature entry point;
- avoid duplicate interaction, reduced-motion, or focus logic when an established shared path exists;
- introduce no business logic, profile data fetching, analytics dependency, or live-status infrastructure as a requirement of the Hero;
- keep content externalized as a future content model/configuration concern rather than inventing hardcoded biography or achievements; and
- maintain semantic HTML and native controls as the default behavior.

## 13. AI contribution notes

Future agents extending the Hero must preserve this document's hierarchy and contract.

- Never hardcode spacing, colors, type scales, shadows, radii, z-index values, opacity, or durations when an existing token can express the intent.
- Never bypass `Display`, `Heading`, `Body`, terminal/status primitives, layout primitives, shared focus treatment, or shared motion tokens to create a near-duplicate Hero version.
- Preserve the order: identity → statement → context → domains → actions → optional status/continuation. Do not elevate background or metadata above the primary statement.
- Do not introduce final profile claims, technology lists, projects, dates, availability, or status facts until a verified content source exists.
- Keep component ownership narrow and explicit. Prefer a focused Hero-local file over a generic helper file with unclear reuse.
- Do not create a generic `utils`, global state, provider, or shared component for behavior that belongs only to Hero.
- Add new abstractions only when they have a distinct responsibility and are required by the frozen blueprint.
- Respect reduced motion and keyboard behavior from the first implementation pass; do not treat accessibility as later polish.
- Before changing the Boot/Hero boundary, update this specification and the Boot specification together through an explicit architecture decision.

## 14. Future component blueprint

```text
src/features/hero/
├── Hero.tsx
├── hero.types.ts
├── hero.constants.ts
├── hero.motion.ts
├── index.ts
├── components/
│   ├── HeroCanvas.tsx
│   ├── HeroBackground.tsx
│   ├── HeroIdentity.tsx
│   ├── HeroStatement.tsx
│   ├── HeroContext.tsx
│   ├── HeroDomains.tsx
│   ├── HeroActions.tsx
│   ├── HeroStatus.tsx
│   └── HeroScrollCue.tsx
├── hooks/
│   └── useHeroExperience.ts
└── state/
    └── HeroOrchestrator.ts
```

| Module                 | Future responsibility                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Hero.tsx`             | Composes the feature, accepts the minimal public readiness/content contract, and owns the Hero landmark. It does not become a container for implementation details.    |
| `hero.types.ts`        | Defines Hero-local content, lifecycle, and presentation contracts. It must not duplicate global navigation or Boot types.                                              |
| `hero.constants.ts`    | Holds semantic Hero configuration composed from existing tokens and approved content keys. No anonymous visual constants.                                              |
| `hero.motion.ts`       | Maps the frozen timeline to shared motion intent names. It defines no independent motion system.                                                                       |
| `index.ts`             | Is the feature's deliberate public API.                                                                                                                                |
| `HeroCanvas.tsx`       | Establishes the first-viewport content field and stacking context using shared layout primitives.                                                                      |
| `HeroBackground.tsx`   | Renders only decorative system atmosphere and applies the background/reduced-motion budget. It owns no content or controls.                                            |
| `HeroIdentity.tsx`     | Renders identity classification and `[ENGINEER_NAME]`.                                                                                                                 |
| `HeroStatement.tsx`    | Renders the single primary semantic heading and `[PRIMARY_ENGINEERING_STATEMENT]`.                                                                                     |
| `HeroContext.tsx`      | Renders supporting/current-direction content.                                                                                                                          |
| `HeroDomains.tsx`      | Renders the concise `[CORE_DOMAIN_LIST]` grouping.                                                                                                                     |
| `HeroActions.tsx`      | Renders primary and secondary native action controls with correct focus and destination semantics.                                                                     |
| `HeroStatus.tsx`       | Renders optional, factual `[STATUS_LABEL]` without asserting fabricated liveness.                                                                                      |
| `HeroScrollCue.tsx`    | Provides a non-essential continuation affordance.                                                                                                                      |
| `useHeroExperience.ts` | Connects approved lifecycle state, reduced-motion preference, and optional pointer behavior to presentation without mixing Boot progression logic into components.     |
| `HeroOrchestrator.ts`  | Owns only Hero reveal/idle state transitions if orchestration is still necessary after implementation design. It must not own Boot timers or global application state. |

Files are created only when their responsibility is substantively needed; this is a blueprint, not an obligation to create empty modules. Shared primitives remain in their current locations.

## 15. Boot-to-Hero transition contract

### Ownership

Boot exclusively owns its lifecycle through `Idle` → `PowerOn` → `FirmwareValidation` → `HardwareInitialization` → `RuntimeInitialization` → `SystemServices` → `Ready` → `HeroTransition` → `Completed`. Hero never advances, skips, or modifies these states. Boot owns skip eligibility and completion exactly once. Hero owns only its own prepared, revealing, and idle presentation after Boot completion.

### Lifecycle

1. The application mounts Boot as the active foreground experience.
2. In parallel, the Hero may prepare its semantic shell and non-blocking resources without becoming visually prominent or interactive above Boot.
3. Boot enters `HeroTransition`, releases its visual surface using its frozen reveal timing, then enters `Completed`.
4. `BootOrchestrator` invokes the existing `onBootComplete` callback once after it reaches `Completed`.
5. The application-level owner records Hero readiness and makes Hero interactive. Hero begins the frozen sequence at Motion Timeline step 1; it must be visually coherent even if optional assets are not ready.
6. Once Hero reaches idle, it does not call back into or recreate Boot.

### Events and callbacks

| Boundary                     | Owner                               | Contract                                                                                                                                                                                                       |
| ---------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Boot completion notification | Boot                                | The existing `onBootComplete` callback is the sole required signal. It fires once after Boot state is `Completed`; consumers must tolerate it safely and idempotently.                                         |
| Hero activation              | Application-level composition owner | Receives Boot completion, changes the active foreground ownership to Hero, and must avoid simultaneous competing overlays. It does not expose Boot internals to Hero components.                               |
| Hero ready/idle              | Hero-local orchestration, if needed | Internal presentation state only. It may support tests or feature-local consumers but must not create a new global lifecycle dependency.                                                                       |
| Skip path                    | Boot                                | When allowed, Boot's existing skip path proceeds through the same `HeroTransition` and completion callback. Hero receives no special skip mode; it simply honors reduced motion and the normal prepared state. |

No arbitrary timeout, DOM query, global event bus, polling loop, or direct Hero-to-Boot import is permitted as a substitute for this callback contract. The handoff must preserve a single visual foreground owner, stable document structure, and no blank frame.

## Sprint 4B acceptance checklist

- The implemented Hero conforms to every hierarchy, interaction, accessibility, performance, and lifecycle decision above.
- All final content is supplied from an approved source; no placeholder is silently converted into fabricated copy.
- Boot remains unchanged except for application-level composition required to consume its existing completion callback.
- Optional decoration is removable without changing content order, action access, or successful Boot handoff.
- Verification includes responsive behavior, keyboard-only navigation, screen-reader semantics, reduced motion, visual handoff, and measured loading performance.

## Non-goals

This specification does not authorize implementation, new global infrastructure, a finalized personal brand voice, project content, technology assertions, telemetry, audio, real-time data, or a redesign of Sprint 1 through Sprint 3B. Any change to a frozen decision requires an explicit revision to this document before implementation.
