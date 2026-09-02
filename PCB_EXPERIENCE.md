# SYNAPSE OS PCB Experience

## Status and scope

Frozen Sprint 5A blueprint. This document is the single source of truth for Sprint 5B. It defines the PCB Experience only and authorizes no React, SVG, Canvas, WebGL, animation, hook, state, asset, or dependency implementation.

The PCB Experience is the hardware layer of SYNAPSE OS. It follows the Hero and precedes deeper engineering or project content, translating identity into a conceptual model of engineering capability. It represents relationships in a living system—never proof that the client built a specific board, used a particular IC, or worked for a particular organization.

Permitted conceptual node categories are generic: `SENSOR`, `POWER`, `MCU`, `PROCESSING`, `COMMUNICATION`, and `OUTPUT`. Final client claims, case studies, component identities, measurements, and technical credentials remain outside this experience until an approved content source exists.

## 1. Experience purpose and narrative

The visitor should understand, at a glance, that SYNAPSE OS approaches hardware as an interconnected system rather than a collection of parts. The conceptual architecture is:

```text
Input → Sensing → Processing → Communication → Decision → Output
```

The PCB is the visual focal point. Its board, nodes, and directed paths answer: “How does this engineer think about hardware systems?” Supporting text explains the currently selected relationship; it must not compete with the board or become a speculative skills list.

## 2. Section structure

```text
Section entry
    ↓
Hardware-layer introduction
    ↓
PCB / system visualization
    ↓
Signal activation
    ↓
Interactive functional nodes
    ↓
Selected-system information
    ↓
Engineering relationship
    ↓
Section exit
```

| Stage                        | Responsibility                                                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Section entry                | Establishes a transition from personal identity to systems capability without changing the Hero or introducing a new narrative section. |
| Hardware-layer introduction  | Supplies a concise, content-configurable conceptual framing. It is subordinate to the board.                                            |
| PCB / system visualization   | Makes the board legible as the primary hardware system, including its shape, functional zones, and directional routing.                 |
| Signal activation            | Reveals the baseline conceptual flow once, then settles. It establishes that paths represent relationships, not decoration.             |
| Interactive functional nodes | Lets visitors inspect a meaningful functional category and its connected path.                                                          |
| Selected-system information  | Explains the selected node and relationship using approved generic content only.                                                        |
| Engineering relationship     | Restates the system-level relationship—input through output—rather than presenting a disconnected component description.                |
| Section exit                 | Returns to a stable idle representation and allows normal document scrolling to continue.                                               |

## 3. Visual architecture

### Board

The board is a simplified, asymmetric rounded-rectangle technical surface with a clear perimeter, a modest number of functional zones, and reserved quiet space around labels. It should suggest a professional development board, industrial controller, laboratory instrument, or automotive subassembly without recreating a manufacturable PCB.

The board must remain readable at its smallest supported presentation. It is not literal motherboard art and must never rely on dense component realism, random via fields, random routing, binary strings, hexadecimal dumps, fake diagnostics, or decorative motherboard wallpaper.

### Functional zones and nodes

The minimum conceptual system is a directed path through these categories:

```text
SENSOR → MCU → PROCESSING → COMMUNICATION → OUTPUT
```

`POWER` is a supporting path connected to the functional system, visually distinct from data/control flow but not dominant. `MCU` is the central coordinating node; it does not imply a named device. Each node has a visible boundary, a concise generic label, a clear relationship to at least one defined path, and a dedicated information record.

### Routing and traces

Traces are sparse, deliberate, and orthogonal or gently angled. Each trace must join named nodes and carry one conceptual type: `INPUT`, `DATA`, `CLOCK`, `POWER`, `CONTROL`, or `OUTPUT`. Data/control paths establish the main reading flow; the power path is supportive. Inactive traces are quiet; the selected route has controlled contrast and an unambiguous direction.

Connectors may appear only at system edges where they clarify input, communication, or output boundaries. Chips are abstract technical modules with simple surface treatment, not recognisable commercial packages. Secondary components are used only to establish scale and must not become an invented bill of materials.

### Depth, labels, and color

Use existing tokens exclusively:

- `pcbGreen` and dark technical surfaces establish substrate and component planes.
- `pcbCopper`, restrained cyan/accent, and signal color identify meaningful paths or activation.
- `text`, `textMuted`, `border`, and opacity tokens keep labels, inactive paths, and structural detail calm.
- Existing shadow, glow, z-index, radius, spacing, and typography tokens create depth and hierarchy.

The board is dark, controlled, and technical—not neon. Glow is localized to selected or briefly propagating signals. Labels are compact, subdued, and aligned to functional nodes. Level-3 path labels appear only where legibility permits; they must disappear before the board becomes crowded.

## 4. Information hierarchy

| Level                | Content                                                                                           | Visitor outcome                                        |
| -------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 1 — System           | Board silhouette, primary architecture, and main input-to-output route.                           | “This is a coherent hardware system.”                  |
| 2 — Functional nodes | Generic functional categories: `SENSOR`, `POWER`, `MCU`, `PROCESSING`, `COMMUNICATION`, `OUTPUT`. | “These nodes have distinct responsibilities.”          |
| 3 — Signal details   | Restrained path types: `INPUT`, `DATA`, `CLOCK`, `POWER`, `CONTROL`, `OUTPUT`.                    | “The selected relationship has direction and purpose.” |

At no breakpoint may Level 3 eclipse Level 2 or Level 1. Information-panel content elaborates the selected relationship only; it must not turn the experience into a component inventory.

## 5. Interaction and state model

```text
Inactive
  ↓
Hover or keyboard focus
  ↓
Active selection
  ↓
Related path and nodes active
  ↓
Information panel updated
  ↓
Return to idle or next selection
```

| State                | Visual and semantic behavior                                                                                                                                                                   |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inactive             | All functional nodes are visibly available; baseline traces are quiet; the default system relationship is available in the static semantic summary.                                            |
| Hover                | Pointer hover confirms that a node is interactive and previews only its directly related traces. It is non-essential and never reveals information that keyboard or touch users cannot access. |
| Focused              | Keyboard focus uses the shared visible focus treatment in addition to node emphasis. Focus alone does not force a content change.                                                              |
| Active               | Click, tap, Enter, or Space selects one node. Its paths, endpoints, and information panel become active.                                                                                       |
| Related nodes active | Directly connected nodes receive a restrained supporting state; unrelated nodes recede without disappearing.                                                                                   |
| Return to idle       | Selecting the active node again, activating a defined clear-selection control, or pressing Escape restores the default overview. Escape must not affect Boot or Hero behavior.                 |

No invisible hit zones, drag-only controls, hover-only content, global state, random trace activation, or endless self-running signal effects are permitted.

## 6. Signal-flow contract

The baseline conceptual flow is:

```text
SENSOR
  ↓ INPUT / DATA
MCU
  ↓ CONTROL
PROCESSING
  ↓ DATA
COMMUNICATION
  ↓ OUTPUT
OUTPUT
```

`POWER` may connect to functional nodes with a distinct supporting route. It never changes the direction or meaning of the main data path. A selected node highlights only its defined incoming/outgoing relationships; a signal pulse, when permitted, moves in the trace’s declared direction once per entry or selection. It must never create particles, random movement, or a perpetual glowing line.

## 7. Motion timeline and philosophy

Motion follows the existing shared motion tokens and easing. It uses opacity, restrained transforms, trace illumination, and signal pulses only.

| Sequence                | Result                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Section enters viewport | Static board frame and essential system content become available.                                                   |
| Initial activation      | Board and functional nodes resolve before optional trace detail.                                                    |
| System acknowledgement  | One controlled signal pulse travels the primary conceptual route.                                                   |
| Idle                    | Board is static; optional ambient emphasis is minimal and non-repeating.                                            |
| Node interaction        | Selected node and directly related trace illuminate; the associated information panel updates.                      |
| Leaving viewport        | Ongoing non-essential motion stops; selected state may remain as static information if the section remains mounted. |

Do not use bounce, elastic movement, board rotation, spinning, exaggerated scale, continuous camera motion, rapid flashing, excessive parallax, or attention-seeking ambient animation. Camera/viewport movement is not required by this experience and is excluded from the default implementation.

With reduced motion enabled, all relationships are immediately visible as static states. Disable signal propagation, trace pulsing, ambient movement, pointer response, and staged sequencing. Selection, labels, panel information, keyboard behavior, and the semantic system representation remain fully available.

## 8. Responsive and touch contract

| Viewport                         | Required behavior                                                                                                                                                                                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | The board is the focal point. It may show the full functional node set, main supporting power path, and selected-node information in adjacent or subsequent quiet space. Peripheral components and level-3 labels remain limited.                              |
| Tablet (`md` through below `lg`) | Retain the full conceptual architecture while removing peripheral decoration, secondary labels, and non-selected trace detail before reducing board readability. The information panel becomes a clearly associated lower region if side placement is crowded. |
| Mobile (below `md`)              | Do not scale down the desktop board. Render a simplified linear system representation: system overview, selected functional node, its directed path, then information. Present only essential nodes/traces at once and keep labels/tap targets readable.       |

On touch, selection occurs by tap and is explicit. There is no hover dependency, drag gesture, pinch requirement, or hidden state. Tapping another node changes selection; the active node can be cleared through the same selected-node control or a clear-selection control. Touch targets use existing spacing/layout primitives and must remain comfortably operable.

## 9. Keyboard and accessibility contract

- Every interactive node is a native, focusable control with a meaningful accessible name that includes its generic functional category.
- Tab order follows conceptual signal order: Sensor, Power (when present in the logical reading path), MCU, Processing, Communication, Output, then clear selection if rendered. Visual layout must not produce a different keyboard sequence.
- Enter and Space select the focused node. Escape clears PCB selection only; it has no effect outside the feature and does not interfere with the frozen Boot skip behavior.
- The shared focus ring remains visible and is not replaced by glow, color, or trace illumination.
- Decorative board geometry, inactive traces, components, and ambient signals are excluded from the accessibility tree.
- The feature exposes a concise semantic system summary equivalent to the visual architecture, such as `Sensor → MCU → Processing → Communication → Output`, plus the selected node’s relationship. It must not expose hundreds of decorative elements to assistive technologies.
- The information panel uses semantic heading and text structure. It is not a live region by default; user-initiated selection may announce a concise selected-node change only when necessary and without duplicating content.
- Text, controls, active-state treatment, and focus indication meet WCAG 2.2 AA contrast requirements. Status and selection never rely on color alone.

## 10. Rendering technology decision

| Option           | Advantages                                                                                                                                  | Constraints                                                                                                       | Decision                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SVG              | Scalable, inspectable, accessible adjacent to native controls, well-suited to moderate nodes/traces, and supports precise path interaction. | DOM cost rises with excessive decorative detail.                                                                  | **Selected.** The defined experience is a moderate-complexity, two-dimensional conceptual system; SVG is sufficient and minimizes accessibility complexity. |
| Canvas           | Efficient for very high visual element counts and controlled visual rendering.                                                              | Requires custom hit testing and a separate semantic interaction layer; unnecessary for the bounded board model.   | Not selected.                                                                                                                                               |
| WebGL / Three.js | Advanced depth, shaders, and large-scale visual effects.                                                                                    | Adds complexity, separate accessibility work, mobile/GPU risk, and visual capabilities outside the specification. | Explicitly not selected.                                                                                                                                    |

Sprint 5B uses an SVG-first, data-driven board plus native semantic controls and a separate concise text summary. Canvas/WebGL are not fallback requirements. If SVG initialization fails, the semantic fallback is rendered without waiting for a visual engine.

## 11. Data model blueprint

The implementation must define data separately from rendering. Conceptual types are:

```text
PCBNode
  id
  label
  type
  position
  description
  relatedNodeIds
  signalPathIds

PCBTrace
  id
  fromNodeId
  toNodeId
  type
  direction

PCBSystem
  nodes
  traces
  primaryPathIds
  semanticSummary
```

`position` is presentation data, not a claim about a physical layout. `description` and `semanticSummary` use generic, approved conceptual language. Each `relatedNodeId` and `signalPathId` must resolve to an entry in the same local system model. Rendering components consume these records; they do not contain hardcoded relationships.

## 12. State ownership and lifecycle

PCB owns only local presentation state:

```text
selectedNodeId
focusedNodeId
activePathIds
interactionState
visibilityState
```

It must not own global navigation, Boot lifecycle/state, Hero lifecycle/state, theme preference, routing, or other section state. A local state coordinator is permitted only if component-level state cannot preserve the simple model above; it may not become a global store.

### Entry and exit

Use visibility awareness (for example, `IntersectionObserver`) to defer non-essential visual setup until the section is near or in view. Essential semantic summary and static fallback must remain available without waiting for activation. Once out of view, stop non-essential pulses and pointer work; do not continue animation or rendering work while invisible. Re-entry may resume a static overview, never replay a long cinematic sequence.

## 13. Performance budget and strategy

| Area              | Frozen decision / target                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Initial load      | No PCB asset, visual engine, or interaction code may delay Hero readability or its LCP candidate. PCB work is deferred until near section visibility.      |
| Rendering         | SVG-first, moderate DOM complexity. Render only functional nodes, essential traces, labels, and selected-path detail; decorative detail is optional.       |
| Animated elements | At most one selected-system pulse/path animation at a time. Inactive traces and non-selected nodes do not continuously animate.                            |
| Frame budget      | Active interaction targets a stable 60 fps on representative desktop hardware; reduce or disable optional detail rather than degrade input responsiveness. |
| Mobile            | Use the simplified representation and render a smaller node/trace subset. Do not run desktop-level decoration or ambient effects.                          |
| Memory and CPU    | No persistent offscreen animation loop, WebGL context, canvas buffer, or polling loop. Release/stop non-essential work when out of view.                   |
| Initialization    | Static visual/semantic fallback appears immediately; interactive enhancement must fail safely without a blank surface or indefinite loading state.         |

The essential experience is the legible architecture, selection, and explanatory relationship. Decorative traces, secondary components, level-3 labels, and signal motion are optional and are the first elements removed under performance pressure.

## 14. Fallback contract

| Condition                          | Required fallback                                                                                                                        |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Reduced motion                     | Static board/system summary with selectable nodes; no propagation or ambient motion.                                                     |
| Mobile or constrained viewport     | Simplified linear system representation with one selected relationship at a time.                                                        |
| Low-power or constrained rendering | Essential nodes, primary paths, labels, and semantic panel only; omit decorative geometry and pulse effects.                             |
| Unsupported enhancement            | Native semantic controls and text-based system summary remain fully usable.                                                              |
| Initialization failure             | Render the static semantic representation and concise information panel. Never show raw errors, a blank region, or permanent loading UI. |

## 15. Future component blueprint

```text
src/features/pcb/
├── PCBSection.tsx
├── pcb.types.ts
├── pcb.constants.ts
├── pcb.motion.ts
├── index.ts
├── components/
│   ├── PCBCanvas.tsx
│   ├── PCBBoard.tsx
│   ├── PCBTrace.tsx
│   ├── PCBNode.tsx
│   ├── PCBSignal.tsx
│   ├── PCBLabel.tsx
│   ├── PCBInfoPanel.tsx
│   ├── PCBLegend.tsx
│   └── PCBSemanticSummary.tsx
├── hooks/
│   ├── usePCBInteraction.ts
│   └── usePCBVisibility.ts
└── state/
    └── PCBOrchestrator.ts
```

| Module                   | Future responsibility                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `PCBSection.tsx`         | Composes the feature, owns the section landmark, and keeps the semantic summary available.                             |
| `pcb.types.ts`           | Defines local node, trace, system, and interaction contracts.                                                          |
| `pcb.constants.ts`       | Contains the data-driven generic system model and maps to existing tokens.                                             |
| `pcb.motion.ts`          | Maps the frozen signal/selection sequence to existing motion tokens only.                                              |
| `PCBCanvas.tsx`          | Owns the chosen SVG rendering surface and its presentation boundary; it does not own relationships or global state.    |
| `PCBBoard.tsx`           | Renders board substrate, zones, and decorative structure.                                                              |
| `PCBTrace.tsx`           | Renders one declared relationship and its selected/inactive state.                                                     |
| `PCBNode.tsx`            | Renders one visible, accessible functional-node control.                                                               |
| `PCBSignal.tsx`          | Renders the optional one-time selected/entry signal propagation.                                                       |
| `PCBLabel.tsx`           | Renders concise node or trace labels within hierarchy limits.                                                          |
| `PCBInfoPanel.tsx`       | Presents the selected generic node and relationship semantically.                                                      |
| `PCBLegend.tsx`          | Explains visual path categories only where needed for comprehension.                                                   |
| `PCBSemanticSummary.tsx` | Provides the equivalent accessible, non-visual system architecture and fallback.                                       |
| `usePCBInteraction.ts`   | Connects native pointer, keyboard, touch selection, and clear-selection behavior to local state.                       |
| `usePCBVisibility.ts`    | Defers non-essential enhancement and stops it offscreen.                                                               |
| `PCBOrchestrator.ts`     | Optional local coordinator for `inactive`, `focused`, `active`, and `related` presentation state; no global ownership. |

Create only modules with a substantive implementation responsibility. Shared typography, layout, focus, motion, and token primitives remain in their established locations.

## 16. Content boundary and AI contribution rules

Client-specific content remains separate from PCB visualization logic. Future approved descriptions may replace generic node descriptions or information-panel text through the local data model, but no component may hardcode projects, employers, named devices, certification claims, technical achievements, or ownership statements.

Future AI agents must read `ARCHITECTURE.md`, `BOOT_EXPERIENCE.md`, `HERO_EXPERIENCE.md`, and this document before changing PCB work. They must preserve feature ownership, existing tokens, the SVG-first decision, generic data-driven relationships, accessible controls, reduced-motion behavior, offscreen suspension, mobile fallback, and the separation between decorative board detail and semantic system content. Do not introduce generic helpers, global state, duplicate design-system primitives, hardcoded PCB paths in rendering components, or an advanced rendering dependency without revising this specification first.

## Sprint 5B acceptance checklist

- The visual system is recognizably an engineered hardware architecture, not cyberpunk decoration.
- Node and trace relationships are generic, data-driven, directional, and conceptually meaningful.
- SVG is used unless an explicit future specification revision approves another renderer.
- Every interactive node supports pointer, touch, and keyboard use with visible focus and an equivalent semantic relationship.
- Reduced motion, mobile, low-power, offscreen, and initialization-failure fallbacks preserve the system explanation.
- No implementation introduces client-specific claims, Boot/Hero coupling, global PCB state, extra sections, or dependencies.

## Non-goals

This specification does not authorize a physically manufacturable board, client project proof, a hardware résumé, a 3D scene, Canvas/WebGL/Three.js, literal component identification, continuous ambient graphics, or any redesign of prior sprints. Sprint 5A produces this blueprint only.
