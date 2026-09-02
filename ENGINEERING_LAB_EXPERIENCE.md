# SYNAPSE OS Engineering Lab Experience

## Status and scope

Frozen Sprint 9A specification. This document is the single source of truth for the Sprint 9B Engineering Lab implementation.

The Engineering Lab communicates how the engineer approaches engineering problems: observation, hypothesis, building, measurement, debugging, and iteration. It is an engineering-workflow experience, not a generic project gallery, repository grid, technology wall, résumé-project section, fake terminal, telemetry dashboard, or collection of fabricated outcomes.

Sprint 9A authorizes documentation only. It does not authorize React components, SVG, Canvas, WebGL, Three.js, state, hooks, animations, media loading, dependencies, routes, or changes to frozen experiences.

## 1. Purpose and narrative position

The Lab must answer:

> How does this engineer actually approach an engineering problem?

It follows the existing narrative:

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
Engineering Lab
  → How the engineer works
```

The Lab turns the portfolio from systems and direction toward process. It must feel like a calm engineering workspace: an experiment or prototype is observed, reasoned about, changed, and reassessed. It must not repeat Hero identity, recreate the PCB, become a career timeline, or turn experimental process into a visual gimmick.

The core loop is:

```text
Observe
  → Hypothesize
  → Build
  → Measure
  → Debug
  → Iterate
  ↺
```

The loop is a model of engineering thinking, not evidence of a particular real experiment until approved content is supplied.

## 2. Content boundary and evidence discipline

The client’s project and experience information is not finalized. Sprint 9B must begin with one minimal placeholder experiment and only this placeholder vocabulary:

```text
[EXPERIMENT]
[PROBLEM]
[HYPOTHESIS]
[BUILD]
[MEASUREMENT]
[OBSERVATION]
[ITERATION]
[RESULT]
```

Do not invent project names, hardware, boards, sensors, chips, protocols, measurements, test results, performance numbers, bugs, failures, employers, research, achievements, or engineering outcomes. In particular, never add decorative engineering numbers, fake terminal logs, fake oscilloscope captures, fake telemetry, or fake diagnostic history.

An unexpected result, failure, or debugging record is allowed only when supplied as approved experiment content. Failure must never be fabricated to make the Lab appear more credible.

Future evidence may include approved photographs, diagrams, measurements, schematics, code excerpts, test results, or documents. Evidence is optional and cannot be required for the Lab to render. Media is deferred in Sprint 9B unless a later specification explicitly authorizes it.

## 3. Experience structure and hierarchy

The section follows this sequence:

```text
Section entry
  → Lab premise
  → Experiment identity and problem
  → Ordered engineering process
  → Declared relationships and iteration
  → Optional evidence or focused-step detail
  → Result when approved
  → Quiet section exit
```

| Layer | Purpose | Required content |
| --- | --- | --- |
| Section entry | Establish the Lab as a process-focused continuation after Mission. | Section label and heading. |
| Lab premise | Explain that the section represents a repeatable engineering method, not a portfolio gallery. | Content-independent supporting statement. |
| Experiment identity | Establish one real or placeholder experiment context. | `[EXPERIMENT]` and `[PROBLEM]`. |
| Process sequence | Show the complete declared workflow in order. | Approved experiment steps. |
| Relationships and iteration | Explain progression and any declared return path. | Model relationships only. |
| Evidence | Provide optional supporting material without becoming a media gallery. | Approved evidence metadata or content only. |
| Result | State the approved outcome, if one exists. | `[RESULT]` or approved result content. |

Information hierarchy is fixed:

1. **Engineering process:** the problem-to-iteration method is immediately understandable.
2. **Experiment:** the individual experiment provides context for that method.
3. **Evidence and detail:** optional material supports the process without obscuring it.

The process must be useful without selection, hover, animation, evidence media, or a successful result.

## 4. Data model and integrity

The Lab uses one feature-local model for visual process, semantic process, future selection, evidence, status, and responsive output.

```ts
type ExperimentStepType =
  | 'observe'
  | 'hypothesize'
  | 'build'
  | 'measure'
  | 'debug'
  | 'iterate'
  | 'result';

type ExperimentStep = {
  id: string;
  type: ExperimentStepType;
  title: string;
  description: string;
};

type ExperimentRelationship = {
  id: string;
  sourceStepId: string;
  targetStepId: string;
  type: 'progresses' | 'iterates';
  label?: string;
};

type ExperimentEvidence = {
  id: string;
  type: 'image' | 'diagram' | 'measurement' | 'code' | 'document';
  label: string;
  description?: string;
  source?: string;
};

type ExperimentMeasurement = {
  id: string;
  stepId: string;
  label: string;
  input?: string;
  output?: string;
  expected?: string;
  observed?: string;
  unit?: string;
};

type ExperimentDebugRecord = {
  id: string;
  stepId: string;
  observedBehavior?: string;
  suspectedCause?: string;
  test?: string;
  finding?: string;
  correction?: string;
};

type Experiment = {
  id: string;
  title: string;
  problem: string;
  domain?: string;
  steps: readonly ExperimentStep[];
  relationships: readonly ExperimentRelationship[];
  evidence?: readonly ExperimentEvidence[];
  measurements?: readonly ExperimentMeasurement[];
  debugging?: readonly ExperimentDebugRecord[];
  status?: 'active' | 'completed' | 'archived';
};
```

The Sprint 9B placeholder model contains exactly one experiment. It may contain the ordered placeholders for observation, hypothesis, build, measurement, iteration, and result; it must not add a debug step, evidence, measurement values, status, or relationship label unless those values are approved. A real experiment may omit any step type; no fake step may be inserted merely to complete a visual loop.

The ordered `steps` array defines logical process order. Every relationship source and target must exist in `steps`; IDs are unique; visual paths derive only from declared relationships. `progresses` moves through the declared process and `iterates` may return from a later step to an earlier step. Rendering must use model fields, not step-ID-specific JSX conditions, to convey engineering meaning.

Measurements and debugging records are optional future evidence structures. Their optional fields deliberately prevent placeholder or invented values. A measurement record must reference an existing step, and a debugging record must reference a declared `debug` step when content is approved.

## 5. Iteration, debugging, failure, and result

Iteration is the Lab’s central engineering concept. The model represents it through a declared `iterates` relationship from a later step to an earlier relevant step. This relation communicates that observation can lead to a change and a subsequent attempt without asserting that any particular attempt, version, or improvement occurred.

Future approved iteration content may describe an initial attempt, observation, modification, subsequent attempt, and validation. It must be presented as a bounded relationship in the experiment model, not as a generic career or chronological timeline.

Debugging is represented only by an approved `debug` step and, where warranted, an optional `ExperimentDebugRecord`:

```text
Observed behavior
  → Suspected cause
  → Test
  → Finding
  → Correction
```

This structure is available for genuine future content. It must not create fabricated failure logs or claim an unexpected result without evidence. Similarly, a result is a normal optional process step, not a fabricated success metric.

## 6. Rendering decision and visual architecture

Sprint 9B uses **semantic DOM with a bounded decorative SVG process layer**.

- DOM owns the section, experiment article, headings, problem, ordered steps, descriptions, status, evidence metadata, optional interactions, mobile sequence, and semantic relationship summary.
- SVG may provide bounded desktop/tablet directional geometry between declared step pairs and a restrained visual iteration return path.
- SVG is decorative, hidden from assistive technology, and never the only means of understanding or interacting with the process.

Canvas, WebGL, Three.js, graph libraries, physics engines, telemetry systems, and animation dependencies are rejected. The Lab has one bounded experiment and a small declared step set, so semantic DOM and SVG provide sufficient accessibility, clarity, and performance.

The visual language is an engineering notebook, test bench, experiment console, or controlled diagnostic environment. It must not resemble a hacker terminal, cyberpunk command center, spaceship cockpit, trading terminal, SaaS dashboard, project-card gallery, or generic roadmap infographic.

The visual system may use a single controlled process field with deliberate connectors and modest containment. It must not create floating-card swarms, meaningless decorative traces, fake code blocks, fake data panels, or arbitrary status indicators.

Use existing semantic colors and typography only:

| Visual intent | Token intent |
| --- | --- |
| Current or focused process step | `accent` |
| Declared direct or iteration relationship | `signal` or restrained accent treatment |
| Supporting step content and metadata | `text-muted` and existing opacity tokens |
| Process field and relationship lines | Existing border colors |

Color communicates process state, never arbitrary step types, status claims, or fake severity. Existing border, spacing, radius, shadow, glow, z-index, focus, and motion tokens must be reused.

## 7. Default state and interaction decision

The default state is a complete static experiment process. The visitor can read the problem, every declared step, each step description, and declared process relationships without hover, selection, animation, or a tooltip.

Sprint 9B starts with static semantic steps. The placeholder model has no meaningful additional information to reveal, so it must not introduce buttons, selected-step state, `aria-pressed`, a selection hook, or artificial focus targets.

Future selection is permitted only when approved step detail, evidence, or debugging records provide meaningful additional content. If that condition is met, future interaction may select a native step button, emphasize its direct declared relationships, expose normal-DOM detail, and clear through a native control or Escape while focus is within the Lab. It must never change URL, global state, page scroll position, or navigation state.

There is no drag, pinch, cursor-following behavior, carousel, hover dependency, persistent dashboard state, or generic card animation.

## 8. Responsive representation

| Viewport | Required representation |
| --- | --- |
| Desktop (`lg` and above) | A bounded spatial process field that makes declared step progression and any iteration relation clear while preserving readable experiment text. |
| Tablet (`md` through below `lg`) | Preserve experiment identity, ordered process, relationship readability, and current context. Reduce secondary decoration, spacing, and peripheral evidence treatment before compressing text. |
| Mobile (below `md`) | A normal DOM vertical sequence: problem, declared steps, each step description, and each declared outgoing relationship in document order. |

Mobile must have no horizontal overflow, drag requirement, pinch requirement, hover dependency, tiny compressed graph, or carousel. It is a first-class representation of the same Experiment model, not a separate business model.

## 9. Semantics and accessibility

The Lab’s visual and semantic process are generated from the same Experiment model. If the visual field shows `Observe → Hypothesize → Build`, normal DOM must communicate those same steps and declared relationships in the same logical order.

The semantic baseline is:

```html
<section>
  <h2>Engineering Lab</h2>
  <article>
    <h3>[EXPERIMENT]</h3>
    <ol>
      <li>…</li>
    </ol>
  </article>
</section>
```

Sprint 9B must:

- Use a labelled semantic section, experiment article, and logical heading hierarchy.
- Render problem, step titles, descriptions, relationships, status, and approved evidence metadata as normal DOM text.
- Use ordered lists for static process steps.
- Mark decorative SVG and visual-only geometry `aria-hidden="true"`.
- Keep static steps non-focusable and non-interactive.
- Use native buttons, shared visible focus treatment, Enter/Space activation, and scoped Escape only if approved interaction is later introduced.
- Avoid color-only meaning and live regions.

An SVG or visual enhancement failure must leave an understandable experiment article, ordered steps, relationships, and approved evidence metadata. No fallback may show a blank section, an inaccessible process, an indefinite loading state, or a raw error state.

## 10. Motion and visibility

Motion communicates process direction only. On first viewport entry, an implementation may use this short non-blocking order:

```text
Experiment identity resolves
  → Declared process steps resolve
  → Declared relationships resolve
  → Optional one directional signal
  → Static process state
```

Use existing motion intent tokens for opacity and subtle translation only. The complete process must be readable immediately; no multi-second sequence may delay content.

An optional signal must follow exactly one declared relationship with a known source, target, direction, beginning, and end. At most one signal may run. It cannot loop, create particles, generate random pulses, or imply perpetual engineering activity. A declared iteration relation remains static after the initial reveal; it must not become an infinite loop animation.

Use one feature-local `IntersectionObserver` or equivalent lightweight visibility mechanism. It may activate a one-time reveal on first entry and must stop non-essential visual work while offscreen. Do not use scroll polling, animation loops, continuous layout measurement, or reveal replay on every return to the viewport.

Under `prefers-reduced-motion: reduce`, render the full experiment process, declared relationships, approved evidence, and approved status immediately. Disable staged reveals, signal propagation, pointer effects, and ambient movement while preserving semantic content and any future approved interaction.

## 11. State, performance, and fallback

The placeholder Lab owns no interaction state. If a future approved enhancement requires it, only feature-local state is permitted:

```text
selectedExperimentId
selectedStepId
visibilityState
```

No global store, context, router abstraction, telemetry, polling, or changes to Boot, Hero, PCB, Navigation, System Overview, or Mission state are permitted.

Performance requirements:

- Render one bounded placeholder experiment in Sprint 9B.
- Use a small finite step and relationship set.
- Use at most one bounded SVG enhancement layer.
- Do not load media by default; evidence remains optional.
- Do not use continuous animation, polling, or repeated layout measurement.
- Keep the Lab lighter than earlier visual experiences and avoid affecting Hero LCP.

Fallback hierarchy:

```text
Semantic DOM + SVG process field
  → Simplified static process field
  → Semantic experiment article and ordered steps
  → Textual engineering process sequence
```

## 12. Sprint 9B feature boundary

Sprint 9B may create only genuinely necessary modules under `src/features/engineering-lab/`:

```text
src/features/engineering-lab/
├── EngineeringLab.tsx
├── engineering-lab.types.ts
├── engineering-lab.constants.ts
├── engineering-lab.motion.ts
├── index.ts
├── components/
│   ├── LabHeader.tsx
│   ├── Experiment.tsx
│   ├── ExperimentStep.tsx
│   ├── ExperimentEvidence.tsx
│   ├── ExperimentLoop.tsx
│   └── LabSemanticSummary.tsx
└── hooks/
    ├── useExperimentInteraction.ts
    └── useLabVisibility.ts
```

| Module | Single responsibility |
| --- | --- |
| `EngineeringLab.tsx` | Compose the semantic Lab section and feature-local model. |
| `engineering-lab.types.ts` | Define experiment, step, relationship, evidence, measurement, and debugging contracts. |
| `engineering-lab.constants.ts` | Hold placeholder or approved experiment content and declared layout intent. |
| `engineering-lab.motion.ts` | Map approved reveal and process intents to existing motion tokens. |
| `LabHeader.tsx` | Render Lab identity and content-independent premise. |
| `Experiment.tsx` | Render one semantic experiment article and process composition. |
| `ExperimentStep.tsx` | Render one static or future native selectable process step. |
| `ExperimentEvidence.tsx` | Render optional approved evidence metadata or content. |
| `ExperimentLoop.tsx` | Lay out the bounded process field and decorative declared relationship geometry. |
| `LabSemanticSummary.tsx` | Render the always-available textual process and relationships. |
| `useExperimentInteraction.ts` | Own future local selection only when approved details justify it. |
| `useLabVisibility.ts` | Own lightweight one-time viewport activation. |

Files must be created only when they have a real responsibility. Do not create empty modules, speculative interaction architecture, generic helpers, global state, or media infrastructure.

## 13. Sprint 9B contribution rules

Before implementation, contributors must read `ARCHITECTURE.md`, `CONTRIBUTING.md`, `BOOT_EXPERIENCE.md`, `HERO_EXPERIENCE.md`, `PCB_EXPERIENCE.md`, `NAVIGATION_EXPERIENCE.md`, `SYSTEM_OVERVIEW_EXPERIENCE.md`, `MISSION_EXPERIENCE.md`, and this document.

Future contributors must preserve feature ownership, the single Experiment model, semantic DOM, data-driven relationships, token reuse, content boundaries, reduced-motion behavior, lightweight visibility handling, and optional evidence.

They must not fabricate projects, measurements, failures, hardware, results, telemetry, statuses, media, or engineering claims; add generic project cards, company branding, technology walls, dependencies, Canvas, WebGL, Three.js, global state, a scroll engine, a route, or changes to frozen experiences.

## Sprint 9A acceptance checklist

- [x] Lab purpose and narrative position are defined.
- [x] The engineering loop, experiment, step, and relationship models are defined.
- [x] Evidence, measurement, debugging, iteration, failure, and result boundaries are defined without fabricated content.
- [x] Static placeholder behavior and the future interaction boundary are defined.
- [x] Semantic DOM plus bounded decorative SVG is selected and heavyweight rendering is rejected.
- [x] Accessibility, semantic structure, desktop, tablet, mobile, motion, reduced-motion, and visibility behavior are defined.
- [x] State ownership, performance, fallback, content boundary, feature ownership, and AI contribution rules are defined.
- [x] No Engineering Lab implementation was added.
