# SYNAPSE OS System Overview Experience

## Status and scope

Frozen Sprint 7A specification. This document is the single source of truth for the Sprint 7B System Overview implementation.

The System Overview is an immersive, content-independent engineering architecture experience. It communicates how engineering domains connect into one coherent system. It is not a skills grid, technology-logo wall, résumé, generic About section, dashboard, or a collection of floating cards.

Sprint 7A authorizes documentation only. It does not authorize components, hooks, state, SVG, Canvas, WebGL, Three.js, animations, routes, dependencies, or changes to Boot, Hero, PCB, or Navigation.

## 1. Purpose and section relationship

The section must answer:

> What areas does this engineer operate across, and how do they connect?

It demonstrates systems thinking: individual disciplines are meaningful because of their defined relationships, not because they are individually listed.

The page narrative remains:

```text
Hero
  → Identity
PCB
  → Hardware-system relationships
System Overview
  → Engineering-domain relationships
Future engineering work
```

Hero establishes who the engineer is. PCB explains one conceptual hardware system. System Overview zooms out to show how approved engineering domains form a broader architecture. It must not recreate the PCB diagram or repeat Hero identity, CTA, status, or copy.

## 2. Content boundary

Client profile information is not finalized. The experience must use only semantic placeholders until approved content is supplied:

```text
[ENGINEER_NAME]
[ENGINEERING_PHILOSOPHY]
[SYSTEM_RELATIONSHIP]
[CURRENT_DIRECTION]
[DOMAIN_A]
[DOMAIN_B]
[DOMAIN_C]
[DOMAIN_D]
```

Do not infer projects, employers, technologies, achievements, certifications, industries, products, deployments, or experience. In particular, do not imply NVIDIA, Qualcomm, automotive, embedded-product, or IoT-deployment experience.

Approved content must enter through the domain and relationship data model. Rendering components must never contain client-specific claims.

## 3. Experience structure and hierarchy

The section follows this sequence:

```text
Section entry
  → Architecture statement
  → Domain system
  → Relationships
  → Focused domain
  → Engineering principle
  → Section exit
```

| Layer                  | Purpose                                                                      | Required information                                      |
| ---------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------- |
| Section entry          | Establish the architecture as a new scope after PCB.                         | Section label and architecture heading.                   |
| Architecture statement | State the systems-thinking premise without making an unsupported claim.      | `[ENGINEERING_PHILOSOPHY]` or `[SYSTEM_RELATIONSHIP]`.    |
| Domain system          | Present the whole relationship model at a glance.                            | Approved domain labels and primary connections.           |
| Relationships          | Explain the currently relevant connection without overwhelming the overview. | A relationship label and description from data.           |
| Focused domain         | Provide detail after a selection, while preserving the overall map.          | Selected domain description and directly related domains. |
| Engineering principle  | Give a concise, content-approved interpretation of the architecture.         | `[ENGINEERING_PHILOSOPHY]` or `[CURRENT_DIRECTION]`.      |
| Section exit           | Return the visitor to the wider portfolio flow.                              | Quiet continuation only; no invented CTA.                 |

Information hierarchy is fixed:

1. **Architecture:** the connected system must be understandable immediately.
2. **Domains:** individual areas are identifiable nodes within that system.
3. **Relationships:** explanatory detail appears progressively through selection or the supporting panel.

Level 3 must never obscure Level 1. The complete architecture is useful without hover, focus, or selection.

## 4. Domain and relationship model

Sprint 7B must receive an explicit, content-independent data model. Example categories such as Embedded Systems, IoT, Electronics, Edge Computing, AI / Intelligence, Connectivity, EV / Mobility, and Software Systems are conceptual only; they are not approved domains.

```ts
type SystemDomain = {
  id: string;
  label: string;
  category: string;
  description: string;
  relatedDomainIds: readonly string[];
  relationshipIds: readonly string[];
};

type SystemRelationship = {
  id: string;
  sourceDomainId: string;
  targetDomainId: string;
  label: string;
  description: string;
  type: 'supports' | 'connects' | 'enables' | 'informs';
};

type SystemOverviewModel = {
  domains: readonly SystemDomain[];
  relationships: readonly SystemRelationship[];
  engineeringPhilosophy: string;
  currentDirection?: string;
};
```

The approved model is the sole source for labels, descriptions, semantic output, diagram nodes, connections, selection behavior, and any future signal motion. A relationship is valid only when both endpoint IDs exist. Relationship geometry, labels, and interaction logic must derive from this model rather than from hardcoded UI conditionals.

## 5. Visual architecture

The experience should feel like an engineering architecture board or signal topology: bounded, readable, deliberate, and calm. It must not resemble a corporate infographic, SaaS dashboard, cyberpunk HUD, or science-fiction map.

The chosen future rendering approach is **semantic DOM controls with a bounded SVG relationship layer**:

- DOM provides native interactive controls, text flow, focus handling, and the responsive linear mobile representation.
- SVG provides a small, inspectable desktop/tablet connection layer with no custom hit testing.
- The SVG relationship layer is decorative to assistive technology; its equivalent relationships are represented by the same data in semantic DOM content.
- Canvas and WebGL/Three.js are rejected: the bounded, low-node-count diagram does not justify their custom accessibility or interaction complexity.

Desktop geometry uses one central architecture field rather than cards. A primary domain is visually central, directly related domains occupy deliberate surrounding positions, and relationships connect only real data-model pairs. The exact positions are an implementation detail, but no random, overlapping, or purely decorative traces are permitted.

Use existing semantic colors and shared typography only:

| Visual intent                         | Token intent                             |
| ------------------------------------- | ---------------------------------------- |
| Selected/current domain or connection | `accent`                                 |
| Directly connected domain             | `signal` or restrained accent treatment  |
| Unrelated domain                      | `text-muted` and existing opacity tokens |
| Supporting description and metadata   | `text-muted`                             |
| Frame and topology lines              | existing border colors                   |

Color expresses relationship state, never arbitrary domain categories. Existing borders, radius, shadows, glow, spacing, typography, focus treatment, z-index, and motion tokens must be reused. The architecture heading remains visually stronger than labels and metadata; the section remains subordinate to the Hero primary statement.

## 6. Default, selection, and interaction behavior

### Default state

All approved primary domains and primary relationships are visible. The section is understandable without interaction. No essential detail is hover-only, click-only, or hidden in a tooltip.

### Selection state

Selection is an optional progressive enhancement, enabled only when the approved model contains useful relationship descriptions.

```text
Idle overview
  → Domain hover or keyboard focus
  → Domain selection
  → Selected domain + direct relations + relevant connections emphasized
  → Relationship information shown
  → Return to overview
```

On selection:

- The selected domain is clearly identified by more than color alone.
- Its directly related domains and relevant connections are emphasized.
- Unrelated domains become quieter through restrained opacity, but remain legible and understandable.
- The information panel names the selected domain and explains only data-model relationships.
- Selection does not change URL state, global state, navigation state, or page scroll position.

Selecting a different domain changes the selection. Selecting the selected domain again, or using a dedicated native “Return to overview” control, clears it. Escape clears a selected domain when focus is within the System Overview. Hover and focus may provide a restrained preview, but must never be required to reveal the default architecture.

There is no drag, pinch, cursor-following behavior, persistent dashboard state, or generic card animation.

## 7. Motion and viewport behavior

When the section first enters the viewport:

```text
Architecture frame appears
  → Primary nodes resolve
  → Primary relationships resolve
  → One controlled activation, if it represents a defined relationship
  → Static overview
```

Reveal motion must be short and non-blocking. It may use opacity and subtle translation according to existing motion tokens. The visitor must understand the complete architecture immediately rather than wait for a multi-second sequence.

If an approved relationship signal is used, it must have a defined source, target, direction, beginning, and end. At most one relationship signal may be active at a time. It must not loop continuously, emit particles, move randomly, spin the diagram, or introduce parallax.

Use one feature-local `IntersectionObserver` or equivalent lightweight visibility mechanism. While offscreen, stop non-essential reveal or relationship motion; preserve selection and semantic content. No scroll polling, animation loop, or continuous layout measurement is allowed.

Under `prefers-reduced-motion: reduce`, render the complete static architecture immediately. Disable staged reveals, signal propagation, ambient movement, and pointer effects while retaining selection, focus, semantic relationships, descriptions, and the fallback representation.

## 8. Responsive representation

| Viewport                         | Required representation                                                                                                                                                                                        |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | Full bounded architecture map with all approved primary domains and primary relationships visible. Supporting information may sit beside or beneath the diagram.                                               |
| Tablet (`md` through below `lg`) | Preserve the primary architecture and readable labels. Reduce peripheral spacing and secondary visual detail before compressing labels or relationships.                                                       |
| Mobile (below `md`)              | Use a deliberate linear architecture, not a shrunken graph: domain, connected domains, relationship, and description in document order. Secondary relationships may be progressively revealed after selection. |

Mobile must have no horizontal overflow, drag requirement, pinch requirement, or hover dependency. Touch follows the same selection model: tap selects, tapping the selected domain clears it, and tapping another domain changes selection.

## 9. Accessibility and semantic model

The visual and semantic architecture are generated from one data model. The semantic representation must communicate the same domains and relationships as the diagram, for example:

```text
[DOMAIN_A]
  [RELATIONSHIP_LABEL]
[DOMAIN_B]
  [RELATIONSHIP_LABEL]
[DOMAIN_C]
```

Future implementation requirements:

- Use a labelled semantic section and heading.
- Use native buttons for selectable domains; do not create clickable `div` or SVG-only interaction.
- Keep interactive domains in logical data/configuration order, not visual-position order.
- Apply the shared visible focus-ring utility to every interactive domain and overview-clear control.
- Support Enter and Space for domain selection; Escape clears selection when one exists.
- Use `aria-pressed` only for the selected domain control when the interaction is implemented.
- Expose relationship descriptions in regular DOM text through a labelled information region; do not rely on SVG paths or color.
- Mark decorative SVG lines and visual-only elements `aria-hidden="true"` so they do not create noisy duplicate output.
- Do not introduce a live region: selection information is available through focus and normal document flow.

The static semantic architecture is always present. A visual rendering failure must leave a readable textual domain-and-relationship list rather than a blank or inaccessible diagram.

## 10. State, ownership, and future component responsibilities

System Overview owns only local presentation state that its approved implementation needs:

```text
selectedDomainId
focusedDomainId
activeRelationshipIds
visibilityState
```

No global store, context, router abstraction, or changes to Boot, Hero, PCB, or Navigation are permitted. The page composes the feature but does not absorb feature interaction or relationship logic.

The future feature boundary is:

```text
src/features/system-overview/
├── SystemOverview.tsx
├── system-overview.types.ts
├── system-overview.constants.ts
├── system-overview.motion.ts
├── index.ts
├── components/
│   ├── ArchitectureCanvas.tsx
│   ├── ArchitectureNode.tsx
│   ├── ArchitectureRelationship.tsx
│   ├── ArchitectureInfo.tsx
│   ├── ArchitectureLegend.tsx
│   └── ArchitectureSemanticSummary.tsx
├── hooks/
│   ├── useArchitectureInteraction.ts
│   └── useArchitectureVisibility.ts
└── state/
    └── ArchitectureOrchestrator.ts
```

| Future module                     | Single responsibility                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `SystemOverview.tsx`              | Compose the semantic section, data model, and feature-local states.                                    |
| `system-overview.types.ts`        | Define domain, relationship, and feature input contracts.                                              |
| `system-overview.constants.ts`    | Hold approved placeholder/model data and layout intent, never client claims in UI.                     |
| `system-overview.motion.ts`       | Map approved reveal/selection intents to existing motion tokens.                                       |
| `ArchitectureCanvas.tsx`          | Lay out the bounded visual architecture and decorative SVG connection layer.                           |
| `ArchitectureNode.tsx`            | Render one semantic domain control and its visual state.                                               |
| `ArchitectureRelationship.tsx`    | Render one visual relationship from model endpoints.                                                   |
| `ArchitectureInfo.tsx`            | Render selected-domain and relationship information from data.                                         |
| `ArchitectureLegend.tsx`          | Explain state treatment only when needed for comprehension.                                            |
| `ArchitectureSemanticSummary.tsx` | Render the always-available textual relationship model.                                                |
| `useArchitectureInteraction.ts`   | Manage local selection, focus, direct relations, and Escape behavior.                                  |
| `useArchitectureVisibility.ts`    | Manage lightweight viewport activation only.                                                           |
| `ArchitectureOrchestrator.ts`     | Derive deterministic, data-model-based view state only if component composition genuinely requires it. |

Files must be created in Sprint 7B only when they have a real responsibility. Empty modules, generic helpers, a global state layer, and speculative abstractions are prohibited.

## 11. Performance and fallback contract

The architecture is deliberately bounded: render a small approved domain set and only defined relationships. It must not introduce dozens of nodes, unnecessary labels, decorative traces, meaningless numbers, or heavy client work. The Hero must remain visually meaningful and performant before this feature becomes relevant.

Fallback hierarchy:

```text
Interactive DOM + SVG architecture
  → Simplified static visual architecture
  → Static semantic architecture
  → Textual domain-relationship list
```

No fallback may leave a blank section, inaccessible relationships, a broken graph, or an indefinite loading state. The textual representation is the baseline, not an afterthought.

## 12. Sprint 7B contribution rules

Before implementation, read `ARCHITECTURE.md`, `CONTRIBUTING.md`, `BOOT_EXPERIENCE.md`, `HERO_EXPERIENCE.md`, `PCB_EXPERIENCE.md`, `NAVIGATION_EXPERIENCE.md`, and this document.

Future contributors must preserve feature ownership, existing tokens and primitives, one data model for visual and semantic output, native keyboard controls, reduced-motion behavior, lightweight visibility handling, and the content boundary.

They must not fabricate client information, redesign frozen experiences, turn the section into skills cards or a logo wall, add global state, add a scroll engine, add a route, introduce dependencies, use Canvas/WebGL/Three.js without a revised specification, or build a diagram before approved domain data exists.

## Sprint 7A acceptance checklist

- [x] Purpose and Hero/PCB relationship are defined.
- [x] Content-independent domain and relationship models are defined.
- [x] Visual hierarchy, default state, selection behavior, and interaction are defined.
- [x] Desktop, tablet, mobile, touch, and keyboard behavior are defined.
- [x] Accessibility and shared semantic/visual data model are defined.
- [x] Reduced motion, visibility, performance, and fallback contracts are defined.
- [x] Rendering technology is evaluated and selected.
- [x] State ownership and future component responsibilities are defined.
- [x] AI contribution boundaries are defined.
- [x] No System Overview implementation has been created.
