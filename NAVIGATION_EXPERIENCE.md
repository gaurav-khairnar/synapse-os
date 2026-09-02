# SYNAPSE OS Navigation Experience

## Status and scope

Frozen Sprint 6A blueprint. This document is the single source of truth for Sprint 6B. It defines the navigation experience only and authorizes no navigation components, hooks, state, styles, routes, dependencies, or other implementation.

Navigation is SYNAPSE OS system control: a persistent, restrained orientation layer that provides access, active location, ready state, and continuity without becoming a portfolio navbar or a visual protagonist. It does not redesign Boot, Hero, PCB, or create additional sections.

## 1. Purpose and experience model

Navigation answers only: “Where am I, and where can I go next?” It provides:

```text
Orientation + Access + System state + Continuity
```

It does not explain the portfolio, advertise future work, list skills, expose fake telemetry, or compete with primary engineering content. Its visual language is a quiet system-control strip: compact, precise, and always subordinate to the currently explored section.

## 2. Current information architecture

Only approved, real destinations may be represented.

| Element                 | Current contract                                                        | Responsibility                                                       |
| ----------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Brand / system identity | Existing `SYNAPSE OS` identity from site configuration; target `#hero`. | Identifies the system and provides a reliable Home/Hero destination. |
| Primary navigation      | `HOME / HERO` → `#hero`; `PCB / HARDWARE` → `#pcb`.                     | Provides direct access to existing semantic sections only.           |
| System status           | `SYSTEM READY` only after application-level Boot completion.            | Confirms a genuine application lifecycle state; it is not telemetry. |
| Utility access          | Global skip link targeting `#main-content`.                             | Lets keyboard users bypass global control chrome.                    |

Future roadmap sections are excluded until each has an implemented, approved semantic section ID and destination. No placeholder, disabled, fake, hidden-to-users-but-present-in-code, or dead navigation item is permitted.

## 3. Routing and anchor decision

The current portfolio uses **same-page native anchors**. No route-based or hybrid navigation is authorized for Sprint 6B.

```text
Navigation item
  ↓
Approved semantic section ID
  ↓
Native anchor href
  ↓
Browser history and normal scrolling
```

The required IDs are `#hero` for the Hero/main entry and `#pcb` for the PCB section. `#main-content` identifies the page’s primary content landmark for skip-link use. Sprint 6B must ensure those IDs are on the appropriate semantic elements; it must not create routes just to support visual navigation.

Native anchor behavior owns URL fragments, browser history, deep links, and back/forward behavior. Smooth scrolling is a progressive visual enhancement only, never a JavaScript scrolling engine. It is disabled or made instant under reduced motion. Section navigation does not move focus by default; focus remains with the activated anchor unless the user invokes the skip link.

## 4. Boot and system-ready lifecycle

| Application phase          | Navigation visibility                                                                                            | Interactivity and accessibility                                                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Boot active                | Navigation may be mounted only as an unavailable shell. It is visually absent behind the Boot overlay.           | It is inert and excluded from the accessibility tree. Its links, status, and skip link cannot be reached or announced.                                           |
| Boot completion callback   | The existing application-level owner receives `onBootComplete`.                                                  | The owner sets navigation readiness in the same lifecycle boundary used to activate Hero content; Navigation does not import Boot internals or infer Boot state. |
| System ready / Hero active | Navigation becomes available after Boot’s foreground ownership has ended.                                        | Controls enter the visual and accessibility tree as usable navigation. Status may read `SYSTEM READY`.                                                           |
| Normal sections            | One persistent navigation system remains available while moving between Hero, PCB, and future approved sections. | Current section updates independently of feature-local Hero/PCB state.                                                                                           |

Boot retains its frozen state machine, timing, skip behavior, and `onBootComplete` ownership. Navigation owns only its availability after that callback.

## 5. Desktop and tablet presentation

At `lg` and above, navigation is a compact, full-width control layer aligned to the same content boundary as page sections. It is sticky at the top of the document flow using the existing `overlay` z-index token. It retains its layout space and therefore must not cover Hero, PCB, focus targets, or anchor destinations.

At `md` through below `lg`, preserve the same direct controls with reduced horizontal spacing before reducing label clarity. The status remains compact and peripheral. No large opaque header, oversized brand treatment, or glassmorphism treatment is permitted.

The control layer has a transparent baseline over compatible content. When content behind it requires separation, it may gain a subtle tokenized surface, hairline border, and restrained shadow. Blur is optional, low-intensity, and never required for legibility. Its width, spacing, border, radius, shadow, opacity, and stacking must reuse existing primitives and tokens.

### Visual states

| State           | Required treatment                                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Default         | Muted labels, compact system identity, and quiet border/surface treatment.                                                             |
| Hover           | Controlled color/border contrast using the existing hover motion intent. No cursor chasing, scaling, magnetic behavior, or large glow. |
| Current section | Visible accent indicator plus label opacity/weight change. Color is supplemental, never the only active signal.                        |
| Keyboard focus  | Shared visible focus ring; it is never replaced with glow alone.                                                                       |
| Pressed         | Brief native pressed feedback; no separate persistent state.                                                                           |
| Status          | Compact `SYSTEM READY` indicator using the existing status primitive and signal token. It appears only once ready.                     |

## 6. Mobile presentation

At viewports below `md`, use a compact system identity plus the two real direct anchor controls. This is the deliberate mobile mode; a menu trigger, drawer, overlay, and focus trap are **not** specified because the current information architecture has only two destinations. Compressing those controls into a modal would add interaction cost without improving orientation.

The identity remains a Home/Hero anchor. `PCB / HARDWARE` remains directly reachable. Controls preserve comfortable token-based touch targets, visible focus, active state, and clear text labels. The current section treatment remains visible without relying on hover.

If a future approved navigation model becomes too dense for direct mobile controls, it requires a specification revision before a modal panel is introduced. That revision must define an accessible name, focus transfer to the panel, modal background inertness, Escape/outside-close behavior, focus restoration, selected-item close behavior, no-motion operation, and scroll containment. Sprint 6B must not pre-build that future menu.

## 7. Active-section and scroll-spy model

Scroll-spy is required for the approved `#hero` and `#pcb` sections. It uses one `IntersectionObserver` managed by Navigation, observing only configured approved section IDs. It must not use continuous scroll polling, per-frame layout reads, or feature imports.

```text
Configured section ID
  ↓
Intersection visibility data
  ↓
Deterministic priority resolution
  ↓
Single active navigation item
```

Resolution is deterministic:

1. Consider only observed, configured sections currently intersecting the viewport.
2. Choose the section with the highest intersection ratio.
3. If ratios are equal or within observer precision, choose the section whose top edge is closest to the viewport’s top navigation offset.
4. If still tied, choose the earlier configured navigation item.
5. If no configured section intersects (rapid scroll, initialization, or a missing target), retain the last valid active section; on first initialization, default to `hero`.

Active updates must be deduplicated: state changes only when the resolved section ID differs from the current value. The observer does not change section content, focus, routing, Hero state, or PCB state.

## 8. Keyboard, skip-link, and focus contract

### Tab order

After system readiness, the order is: skip link → brand/Home → `HOME / HERO` if it is a distinct configured link → `PCB / HARDWARE` → any future approved utility item. The skip link is first in document order and visually hidden until focused. During Boot, the entire control layer remains inert, so Boot’s own keyboard behavior remains untouched.

### Native behavior

- Navigation destinations are native anchors with meaningful text and real `href` fragments.
- Enter activates focused anchors using native behavior. Space does not need custom anchor activation behavior.
- Escape has no desktop-navigation behavior. It is reserved for Boot skip only while Boot owns that experience, and for a future approved mobile modal only if one is specified.
- Skip link activation moves focus to `#main-content` using native anchor semantics. The main landmark must be programmatically focusable for this purpose without adding it to the ordinary Tab sequence.
- Standard same-page anchor navigation does not programmatically move focus to a section heading. This avoids unexpected focus jumps and lets browser semantics/history operate naturally.

Focus uses the established focus-ring utility, remains unclipped, and is restored only when a future modal navigation panel closes. No initial focus is assigned when Navigation becomes ready; users retain their current focus context after Boot ends.

## 9. Reduced-motion and pointer contract

When `prefers-reduced-motion: reduce` is active, navigation remains fully usable and visually complete. It disables/simplifies indicator travel, hover transforms, menu animation if a future modal exists, and smooth scrolling. Current section, focus ring, pressed state, and status remain static and visible.

Pointer hover is optional confirmation only. It may use the shared `hover` duration and standard easing for subtle color, border, or opacity changes. It must not reveal required destinations, chase the pointer, cause scale shifts, create magnetic effects, or trigger heavy visual work.

## 10. Semantics, status, and SEO

The global control layer uses a semantic `<nav aria-label="System navigation">`. Brand and primary links are native anchors. The navigation must not use clickable `<div>`/`span` elements or duplicate destinations with separate desktop/mobile control trees.

The application retains a single semantic `<main id="main-content">` with Hero entry `id="hero"`; PCB uses `id="pcb"` on its semantic section. These landmarks/IDs provide the anchor and SEO structure. Navigation labels are human-readable and corresponding section headings remain visible in document outline.

`SYSTEM READY` is the sole specified status because it derives from the actual application handoff state. It is static after readiness and must not use a live region. No CPU/GPU/network values, timestamps, counters, availability claims, connection status, or decorative operational numbers are allowed.

## 11. Typography and visual language

| Element           | Existing family/primitive role                                         | Rule                                                                                |
| ----------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| System identity   | Display or Heading family at compact visual scale                      | Use existing site identity; remain recognizable but subordinate to section content. |
| Navigation labels | Label/body family                                                      | Compact, clear, and readable. Do not use terminal typography for every link.        |
| Active item       | Same label/body role plus indicator                                    | State changes through indicator and text treatment, not a new type scale.           |
| System status     | Existing `StatusBadge`, `SignalDot`, and label hierarchy               | Concise, factual, and peripheral.                                                   |
| Skip link         | Existing Button/focus treatment or equivalent native-link presentation | Visually hidden until keyboard focus; never decorative.                             |

Use only current semantic color, typography, spacing, border, radius, glow, shadow, opacity, motion, breakpoint, and z-index tokens. Navigation receives no new font, color system, motion system, or visual identity.

## 12. Data and ownership model

The Navigation data model remains small and configuration-driven:

```text
NavigationItem
  id
  label
  href
  sectionId
  external?
  visibility?
```

Current configured items are the two approved internal anchors. `external` is reserved for an approved future destination, not a reason to render social/profile links today. `visibility` may suppress a valid item when its target is unavailable; it must not create a dead link.

Navigation-local state is limited to what implementation requires:

```text
activeSection
navigationReady
```

`mobileMenuOpen` is excluded until a revised specification requires a mobile panel. Navigation must not own Boot state, Hero state, PCB state, routing, theme, application business logic, or a global store. The application-level owner supplies readiness through the existing Boot completion boundary.

## 13. Performance and hydration strategy

| Area          | Frozen decision                                                                                                                              |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Rendering     | Render semantic anchor structure with minimal client enhancement. Do not delay main/section content for navigation visuals.                  |
| Client work   | Hydrate only readiness, active-section observer, and reduced-motion behavior if required. No client router is necessary for current anchors. |
| Scroll work   | One `IntersectionObserver` for configured section IDs; no continuous scroll listener/polling or layout-thrashing measurement loop.           |
| State updates | Update active section only when its resolved ID changes. Keep observer callbacks feature-local and lightweight.                              |
| Animation     | One compact active indicator/hover treatment at most; no persistent ambient animation loop.                                                  |
| Mobile        | Direct controls avoid a modal, focus trap, body-scroll lock, and duplicate menu tree.                                                        |
| Failure       | Without observer support or initialization, anchors remain functional and the default current item is `HOME / HERO`.                         |

## 14. Edge-case contract

| Condition                         | Required behavior                                                                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Configured target missing         | Do not render the item. Development verification must flag the configuration mismatch; users never receive a dead link.                   |
| Item temporarily unavailable      | Remove it from the configured visible navigation and active-section observer until its real target exists.                                |
| Rapid section changes             | Apply deterministic observer resolution and deduplicated updates; retain the last valid section when no entry intersects.                 |
| Deep link to an approved fragment | Native browser anchor handling lands at the target. Observer adopts that section when it intersects; no custom router repair is required. |
| Browser back/forward              | Native fragment history owns navigation. Observer updates visual current state without adding history entries.                            |
| Reduced motion                    | Use instant/native navigation and static state treatment.                                                                                 |
| Boot skipped                      | Existing Boot still reaches its completion callback; Navigation becomes ready through the exact same handoff.                             |
| Future mobile menu request        | Requires a specification revision; do not silently introduce an overlay.                                                                  |

## 15. Future implementation blueprint

```text
src/components/layout/navigation/
├── Navigation.tsx
├── navigation.types.ts
├── navigation.constants.ts
├── navigation.motion.ts
├── index.ts
├── components/
│   ├── NavigationBrand.tsx
│   ├── NavigationLinks.tsx
│   ├── NavigationItem.tsx
│   ├── NavigationStatus.tsx
│   └── SkipLink.tsx
└── hooks/
    ├── useActiveSection.ts
    └── useNavigationState.ts
```

| Module                    | Future responsibility                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `Navigation.tsx`          | Composes semantic navigation and accepts only readiness/configuration inputs from its application-level owner.   |
| `navigation.types.ts`     | Defines local navigation item, active-section, and readiness contracts without duplicating global routing types. |
| `navigation.constants.ts` | Holds current approved items and maps visual intent to existing tokens.                                          |
| `navigation.motion.ts`    | Maps restrained active/hover behavior to existing motion tokens only.                                            |
| `NavigationBrand.tsx`     | Renders the existing system identity as the real Hero/Home anchor.                                               |
| `NavigationLinks.tsx`     | Renders configured visible anchor links in semantic list structure.                                              |
| `NavigationItem.tsx`      | Renders one native anchor and its active/focus/current treatment.                                                |
| `NavigationStatus.tsx`    | Renders factual `SYSTEM READY` status after readiness only.                                                      |
| `SkipLink.tsx`            | Renders the global keyboard-first link to `#main-content`.                                                       |
| `useActiveSection.ts`     | Owns the single observer, deterministic resolution, and deduplicated active-section state.                       |
| `useNavigationState.ts`   | Handles only local readiness and any future approved navigation presentation state.                              |

Do not create empty modules, a mobile-panel component, focus-restoration hook, global state, router abstraction, or generic navigation helper until an approved requirement makes it necessary.

## 16. AI contribution rules

Future agents must read `ARCHITECTURE.md`, `CONTRIBUTING.md`, and all relevant frozen Boot, Hero, PCB, and Navigation specifications before changing this feature. They must preserve the single global navigation owner, approved anchor configuration, semantic landmarks, token usage, native anchor behavior, visible focus, reduced-motion handling, observer-based active state, and Boot-to-ready lifecycle boundary.

They must not duplicate navigation per section, add future destinations before real targets exist, invent routes/status telemetry, bypass shared primitives/tokens, create a global store, introduce scroll-jacking or a scrolling library, add a mobile modal without specification revision, or import feature internals from Boot, Hero, or PCB.

## Sprint 6B acceptance checklist

- Navigation is a restrained system-control layer with real `#hero` and `#pcb` anchors only.
- It is unavailable, inert, and excluded from the accessibility tree during Boot; it activates through the existing completion handoff.
- It uses a semantic nav, global skip link, one main landmark, visible focus, and native anchors.
- Scroll-spy resolution is observer-based, deterministic, and efficient.
- Desktop/tablet sticky behavior preserves document flow; mobile uses direct controls without an unnecessary overlay.
- Current state, reduced motion, error handling, deep links, back/forward behavior, and status treatment meet this contract.
- No prior feature, future route, fake status, new dependency, or implementation-specific redesign is introduced.

## Non-goals

This specification does not authorize navigation implementation, a new route structure, a command palette, social links, a hamburger menu, fake telemetry, persistent system dashboards, an application-wide state layer, scroll engines, or redesigns of Boot, Hero, PCB, or the frozen roadmap.
