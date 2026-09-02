# SYNAPSE OS Mission / Engineering Direction Experience

## Status and scope

Frozen Sprint 8A specification. This document is the single source of truth for the Sprint 8B Mission implementation.

The Mission experience communicates where the engineer intends to direct their work and the kinds of engineering problems they want to pursue. It is an engineering trajectory, not a generic About section, résumé summary, motivational statement, company-logo wall, dream-company list, career timeline, or contact CTA.

Sprint 8A authorizes documentation only. It does not authorize components, SVG, Canvas, WebGL, Three.js, animations, hooks, state, dependencies, routes, or changes to Boot, Hero, PCB, Navigation, or System Overview.

## 1. Purpose and narrative position

The section must answer:

> What direction is this engineer deliberately moving toward, and what problem spaces make that direction meaningful?

It follows the established page narrative:

```text
Boot
  → System identity
Hero
  → Who the engineer is
PCB
  → How a hardware system works
System Overview
  → How engineering domains connect
Mission
  → Where the engineering direction leads
```

Mission extends the System Overview from present architecture to future intent. It must not repeat Hero identity, CTAs, or status; recreate the PCB; or turn architecture domains into a skills inventory.

The experience progression is:

```text
Current foundation
  → Engineering interest
  → Problem space
  → Future direction
```

This sequence communicates deliberate movement toward increasingly complex engineering problems. It emphasizes problem space, never brand space.

## 2. Content boundary and aspiration distinction

The client profile is not finalized. Until approved client content is supplied, Mission may use only these semantic placeholders:

```text
[ENGINEER_NAME]
[CURRENT_FOUNDATION]
[ENGINEERING_INTEREST]
[PROBLEM_SPACE]
[FUTURE_DIRECTION]
[MISSION_STATEMENT]
[ASPIRATION]
```

Do not infer or imply employers, internships, projects, technologies, certifications, awards, research, employment, products, deployments, offers, or industry experience. In particular, do not imply NVIDIA, Qualcomm, automotive, EV, IoT, semiconductor, hardware-product, or advanced-compute experience.

Aspiration is distinct from achievement. Approved target companies or engineering environments, if ever supplied, belong only in the optional `aspiration` content field and must be presented as future intent. They must never appear as employment, experience, an endorsement, or a recruitment advertisement. Problem spaces remain primary; company logos are not part of this experience.

All approved content enters through the feature-local Mission model. Rendering components must not contain client-specific claims.

## 3. Experience structure and hierarchy

The section follows this sequence:

```text
Section entry
  → Mission statement
  → Trajectory system
  → Stage relationships
  → Optional focused stage detail
  → Optional aspiration
  → Quiet section exit
```

| Layer                | Purpose                                                                      | Required content                                                    |
| -------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Section entry        | Establish a future-facing scope after System Overview.                       | Section label and heading.                                          |
| Mission statement    | State the central engineering intention.                                     | `[MISSION_STATEMENT]`.                                              |
| Trajectory system    | Show the complete movement from current foundation to future direction.      | Ordered approved stages and defined relationships.                  |
| Stage relationships  | Explain how one approved stage leads to the next.                            | Relationship labels from the model when approved.                   |
| Focused stage detail | Optionally clarify one selected stage without obscuring the full trajectory. | Selected stage description and its declared adjacent relationships. |
| Aspiration           | Provide optional, clearly future-oriented context.                           | `[ASPIRATION]` only when approved.                                  |
| Section exit         | Continue the portfolio without inventing an action.                          | Quiet visual continuation only.                                     |

Information hierarchy is fixed:

1. **Mission:** the central statement is the strongest message.
2. **Engineering direction:** the ordered stages and problem spaces are identifiable at a glance.
3. **Trajectory:** declared relationships explain how stages connect.

Level 3 must not obscure Levels 1 or 2. The complete mission remains understandable without interaction, hover, focus, or motion.

## 4. Mission statement and trajectory model

The central mission statement is a single approved content field, `[MISSION_STATEMENT]`. Its future content may express an engineering system, problem space, and engineering approach, but Sprint 8B must render approved content rather than compose speculative client copy.

The feature receives one bounded, content-independent model:

```ts
type MissionStage = {
  id: string;
  label: string;
  description: string;
  phase: 'foundation' | 'direction' | 'future';
};

type MissionRelationship = {
  id: string;
  sourceStageId: string;
  targetStageId: string;
  label?: string;
};

type MissionModel = {
  missionStatement: string;
  stages: readonly MissionStage[];
  relationships: readonly MissionRelationship[];
  aspiration?: string;
};
```

The Sprint 8B placeholder model must use the approved placeholders only. It should define a small, finite ordered sequence: one or more `foundation` stages, one or more `direction` stages, and one `future` stage. There is no implicit stage meaning based on an `id`; stage phase, labels, descriptions, and relationships are model data.

A relationship is valid only if both endpoint IDs exist in `stages`. The model is the sole source for stage labels, descriptions, semantic output, visual trajectory geometry, selection detail, and any future directional signal. Rendering must not use stage-ID conditionals to create business meaning.

## 5. Rendering decision and visual architecture

Sprint 8B uses **semantic DOM stages with a bounded decorative SVG trajectory layer**.

- DOM provides the section structure, heading, mission statement, stage text, optional native controls, focus, responsive linear representation, aspiration, and semantic relationship summary.
- SVG provides only the desktop/tablet directional line geometry between declared stage pairs.
- Decorative SVG is hidden from assistive technology; it must not provide custom hit testing or be the primary interaction mechanism.

Canvas, WebGL, Three.js, graph libraries, physics engines, and animation libraries are rejected. The trajectory is bounded and ordered, so native DOM and SVG provide sufficient precision, accessibility, and performance.

The visual composition is a restrained engineering trajectory or mission vector, not a timeline of achievements. It may use a single directional path and deliberate stage alignment. It must not use rocket imagery, space imagery, stars, planets, cyberpunk dashboard treatments, scrolling tickers, floating-card collections, or generic road-to-success visuals.

Use existing semantic colors and shared typography only:

| Visual intent                          | Token intent                             |
| -------------------------------------- | ---------------------------------------- |
| Mission and selected stage             | `accent`                                 |
| Current/direct trajectory relationship | `signal` or restrained accent treatment  |
| Supporting stages and metadata         | `text-muted` and existing opacity tokens |
| Frame and trajectory lines             | Existing border colors                   |

Color expresses current relationship state, never arbitrary stage category. Existing borders, radius, shadow, glow, spacing, typography, focus, z-index, and motion tokens must be reused.

## 6. Default state and optional interaction

The default state is static and complete: all approved stages and all declared primary relationships are visible and readable. No essential information is hidden in a tooltip or requires hover, click, or motion.

Selection is an optional progressive enhancement, permitted only when approved stage descriptions provide meaningful additional detail. It is not required merely to make the section feel futuristic.

If selection is implemented, its state model is:

```text
Complete trajectory
  → Stage selection
  → Selected stage and declared adjacent relationships emphasized
  → Supporting description shown
  → Return to complete trajectory
```

On selection:

- The selected stage is identified by text and treatment, not color alone.
- Only direct, declared relationships are emphasized.
- Other stages become quieter but remain legible.
- Selecting a different stage changes selection.
- Selecting the selected stage again, using a native clear control, or pressing Escape while focus is within Mission clears selection.
- Selection does not change the URL, global state, navigation state, or scroll position.

If the approved model does not justify selection, stages remain static semantic content and must not be artificially focusable.

There is no drag, pinch, cursor-following behavior, persistent dashboard state, or hover dependency. Touch follows the same model: tap selects only when selection is implemented.

## 7. Motion and visibility

On first viewport entry, the short non-blocking sequence is:

```text
Mission statement resolves
  → Ordered stages resolve
  → Declared trajectory relationships resolve
  → Optional single directional signal
  → Static mission state
```

Use existing motion intent tokens for opacity and subtle directional translation only. The content must be readable immediately; no multi-second sequence may delay the complete mission.

An optional directional signal is permitted only when it represents one declared relationship with a defined source, target, direction, beginning, and end. At most one signal may be active at a time. It must not loop, emit particles, move randomly, or create ambient motion.

Use one feature-local `IntersectionObserver` or an equivalent lightweight visibility mechanism. It activates the one-time reveal when the section enters view and stops non-essential visual motion while offscreen. It must not use scroll polling, animation loops, or continuous layout measurement. Selection and semantic content persist independently of visibility.

Under `prefers-reduced-motion: reduce`, render the complete static mission statement, stages, relationships, and approved aspiration immediately. Disable staged reveals, trajectory signals, pointer effects, and ambient movement while retaining semantic content, selection if implemented, keyboard access, and the fallback representation.

## 8. Responsive representation

| Viewport                         | Required representation                                                                                                                                                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | A bounded horizontal or deliberately layered trajectory with mission statement first, current foundation visibly leading toward future direction, and supporting problem spaces in readable proximity.                             |
| Tablet (`md` through below `lg`) | Preserve mission statement, ordered stages, and primary trajectory. Reduce peripheral spacing and secondary decoration before compressing labels or relationships.                                                                 |
| Mobile (below `md`)              | Replace the desktop trajectory with a vertical semantic sequence: current foundation, engineering direction, problem space, future direction. Each stage, its declared relationship, and its description appear in document order. |

Mobile must have no horizontal overflow, drag requirement, pinch requirement, or hover dependency. The DOM sequence is the baseline representation, not a fallback added after the visual treatment.

## 9. Accessibility and semantic representation

The visual and semantic trajectories are generated from one Mission model. A visual path such as `A → B → C` must have an equivalent DOM representation using the same stage and relationship data.

Sprint 8B must:

- Use a labelled semantic section and heading.
- Render the mission statement in normal DOM text.
- Render the ordered stages and relationship descriptions in normal DOM text.
- Mark decorative SVG paths and visual-only geometry `aria-hidden="true"`.
- Use native buttons only if stage selection is implemented; never use clickable `div` elements or SVG-only interaction.
- Keep Tab order in model trajectory order, not visual-position order.
- Apply the shared visible focus-ring utility to every interactive stage and clear control.
- Support native Enter and Space activation for selectable stage buttons.
- Clear selection on Escape only while focus is within the Mission section.
- Use `aria-pressed` only for the selected stage control when interaction is implemented.
- Avoid live regions; normal focus and document flow communicate changed selection detail.

The static semantic sequence is always present. A visual rendering failure must leave readable stages, declared relationships, descriptions, mission statement, and approved aspiration rather than an empty section.

## 10. State, performance, and fallback

Mission owns no global state. Sprint 8B may add only feature-local state required by the chosen approved enhancement:

```text
selectedStageId
visibilityState
```

`selectedStageId` exists only when selection is implemented. No context, global store, router abstraction, telemetry, persistent dashboard state, or changes to prior feature state are permitted.

Performance constraints:

- Render a small, finite model of approved stages and relationships.
- Render only declared trajectory connections; no decorative traces or meaningless numbers.
- Use a single bounded SVG layer on desktop and tablet, with normal DOM text as the mobile baseline.
- Use no continuous animation loop or repeated layout measurement.
- Keep visual work non-blocking so Hero, PCB, and System Overview remain unaffected.

Fallback hierarchy:

```text
Interactive DOM + SVG trajectory
  → Simplified static trajectory
  → Static semantic stages and relationships
  → Textual mission sequence
```

No fallback may leave a blank section, inaccessible relationships, broken trajectory, or indefinite loading state.

## 11. Sprint 8B feature boundary

Sprint 8B may create only modules with a genuine responsibility within `src/features/mission/`:

```text
src/features/mission/
├── MissionSection.tsx
├── mission.types.ts
├── mission.constants.ts
├── mission.motion.ts
├── index.ts
├── components/
│   ├── MissionStatement.tsx
│   ├── MissionTrajectory.tsx
│   ├── MissionStage.tsx
│   ├── MissionRelationship.tsx
│   ├── MissionInfo.tsx
│   └── MissionSemanticSummary.tsx
└── hooks/
    ├── useMissionInteraction.ts
    └── useMissionVisibility.ts
```

| Module                       | Single responsibility                                                                              |
| ---------------------------- | -------------------------------------------------------------------------------------------------- |
| `MissionSection.tsx`         | Compose the semantic section, approved model, and feature-local state.                             |
| `mission.types.ts`           | Define Mission stage, relationship, and model contracts.                                           |
| `mission.constants.ts`       | Hold placeholder or approved content and any layout intent; never client claims in rendering code. |
| `mission.motion.ts`          | Map approved reveal and selection intents to existing motion tokens.                               |
| `MissionStatement.tsx`       | Render the central approved mission statement.                                                     |
| `MissionTrajectory.tsx`      | Lay out the bounded DOM stages and decorative SVG trajectory layer.                                |
| `MissionStage.tsx`           | Render one static stage or native selectable stage control.                                        |
| `MissionRelationship.tsx`    | Render one declared decorative visual relationship.                                                |
| `MissionInfo.tsx`            | Render optional selected-stage detail from model data.                                             |
| `MissionSemanticSummary.tsx` | Render the always-available textual trajectory and relationship model.                             |
| `useMissionInteraction.ts`   | Own optional local stage selection and Escape behavior.                                            |
| `useMissionVisibility.ts`    | Own lightweight one-time viewport activation.                                                      |

Do not create empty modules, generic helpers, a global state layer, or abstractions without a real responsibility.

## 12. Sprint 8B contribution rules

Before implementation, contributors must read `ARCHITECTURE.md`, `CONTRIBUTING.md`, `BOOT_EXPERIENCE.md`, `HERO_EXPERIENCE.md`, `PCB_EXPERIENCE.md`, `NAVIGATION_EXPERIENCE.md`, `SYSTEM_OVERVIEW_EXPERIENCE.md`, and this document.

Future contributors must preserve feature ownership, token reuse, the one-model semantic and visual trajectory, content independence, visible focus, reduced-motion behavior, lightweight visibility handling, and the distinction between aspiration and experience.

They must not fabricate client information; imply employment or achievement; introduce company-logo walls, generic motivational copy, a résumé timeline, a generic contact CTA, global state, a scroll engine, a route, dependencies, Canvas, WebGL, Three.js, or redesigns of frozen experiences.

## Sprint 8A acceptance checklist

- [x] Mission purpose and narrative position are defined.
- [x] Content boundary and aspiration-versus-achievement distinction are explicit.
- [x] Mission statement, stage, trajectory, and relationship models are defined.
- [x] Visual hierarchy, default state, and optional interaction boundary are defined.
- [x] DOM plus bounded decorative SVG is selected and heavyweight rendering is rejected.
- [x] Accessibility and shared semantic representation are defined.
- [x] Desktop, tablet, mobile, touch, keyboard, reduced-motion, and visibility behavior are defined.
- [x] State ownership, performance, and fallback contracts are defined.
- [x] A future implementation boundary and AI contribution rules are defined.
- [x] No Mission implementation was added.
