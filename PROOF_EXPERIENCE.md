# SYNAPSE OS Proof Experience

## Status and scope

Frozen Sprint 10A specification. This document is the single source of truth for
the Sprint 10B Proof implementation.

The Proof experience is the portfolio's evidence layer. It communicates what the
engineer has actually built, investigated, designed, tested, or contributed to.
It turns approved work into concise, attributable technical evidence rather than
claims about capability.

Sprint 10A authorizes documentation only. It does not authorize React components,
SVG, media, state, hooks, animations, dependencies, routes, project content, or
changes to frozen experiences.

## 1. Purpose and narrative position

Proof must answer:

> What has this engineer actually done?

It follows the established portfolio narrative:

```text
Hero
  -> Who the engineer is
PCB
  -> Hardware system
System Overview
  -> Engineering domains
Mission
  -> Where the engineer is going
Engineering Lab
  -> How the engineer works and iterates
Proof
  -> What the engineer has actually done
```

Engineering Lab is process-oriented. Proof is evidence-oriented. Proof must not
repeat the Lab's abstract workflow or collapse into a conceptual diagram. It must
feel like a focused engineering evidence board, technical case file, prototype
record, or design review: calm, factual, and directly useful.

Proof is not a generic project-card grid, repository list, technology-logo wall,
resume project list, screenshot carousel, image gallery, case-study blog, fake
metrics dashboard, testimonial section, cyberpunk terminal, or dashboard UI.

## 2. Evidence over claims

The governing principle is:

> Evidence over claims.

Every future proof unit must make the following reasoning available when approved
content supports it:

```text
Problem
  -> Approach
  -> Engineering decision
  -> Implementation
  -> Evidence
  -> Outcome
```

The title identifies a work item; it is not the proof by itself. Information
priority is always:

1. Problem.
2. Engineering approach.
3. Important engineering decisions and their rationale.
4. Evidence.
5. Outcome.

The client has not yet supplied finalized work or profile data. Sprint 10B may use
only the following conceptual placeholder vocabulary until approved content exists:

```text
[PROJECT]
[PROBLEM]
[APPROACH]
[ENGINEERING DECISION]
[IMPLEMENTATION]
[EVIDENCE]
[OUTCOME]
```

Do not invent project names, employers, organizations, technologies, boards,
chips, protocols, measurements, performance, awards, certifications, users,
deployments, repositories, production systems, research results, dates, team
sizes, client outcomes, screenshots, diagrams, links, or status. No placeholder
URL may be created when an evidence source does not exist.

## 3. Proof model and content boundary

All Proof content must live in one feature-local data module, such as
`proof.constants.ts`. Rendering modules must consume the model and must never
contain client-specific claims.

```ts
type ProofStatus = 'completed' | 'ongoing' | 'archived';

type ProofEvidenceType =
  'image' | 'diagram' | 'measurement' | 'code' | 'document' | 'link';

type EngineeringDecision = {
  id: string;
  decision: string;
  rationale: string;
  tradeOff?: {
    alternatives: readonly string[];
    chosen: string;
    reason: string;
  };
};

type ProofEvidence = {
  id: string;
  type: ProofEvidenceType;
  label: string;
  description?: string;
  source?: string;
  alt?: string;
};

type WorkProof = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  implementation?: string;
  decisions: readonly EngineeringDecision[];
  evidence?: readonly ProofEvidence[];
  outcome?: string;
  domain?: string;
  status?: ProofStatus;
};
```

This is the smallest meaningful proof unit. `problem`, `approach`, and at least
one approved engineering decision establish the core explanation. Evidence and
outcome are optional so a genuine project may remain useful without media or a
measurable result. `implementation` is optional because implementation detail must
only appear when approved.

Each ID is unique. Evidence IDs are unique within their proof. Any evidence source
must refer only to the approved asset, document, code location, or URL that it
describes. A future renderer must show a field only when content for it exists.

The model supports multiple proof units from the start, without introducing fake
projects now. Approved Project A, Project B, and Project C can later be added to
the same data module without changing the rendering architecture.

## 4. Decisions, trade-offs, evidence, outcome, and status

Engineering decisions are Proof's primary differentiator. A decision must render
the decision and its rationale together:

```text
Decision
  -> Why it was chosen
```

When approved content justifies it, an optional trade-off may additionally state:

```text
Option A vs Option B

Chosen: [A]
Reason: [RATIONALE]
```

Trade-offs are not mandatory and must never be invented to make a project look
more technical.

Supported future evidence types are image, diagram, measurement, code, document,
and link. Evidence is optional, contextual, real, and attributable. It must not
be represented by fabricated screenshots, benchmark numbers, diagrams, repository
links, deployment URLs, or measurements.

Outcome is optional. It may describe an approved validated prototype, measured
improvement, completed implementation, deployment, research finding, or user
impact. Do not create a success metric or an outcome if approved material does not
support one.

Status is optional and limited to `completed`, `ongoing`, or `archived`. If status
is absent, render nothing. Do not substitute unsupported labels such as `LIVE`,
`ONLINE`, `98%`, `OPTIMAL`, or `VERIFIED`.

## 5. Presentation and interaction

Sprint 10B should use a focused, static evidence composition for placeholder-only
content. A proof article should make its ordered evidence story easy to scan:

```text
[PROJECT]
  -> Problem
  -> Approach
  -> Engineering decisions
  -> Optional implementation
  -> Optional evidence
  -> Optional outcome
```

The composition must favor a readable document-like record over a dense project
wall. Project identity remains visible, but problem and approach carry more visual
weight than decorative framing.

Project selection, filters, carousels, expandable detail, routing, and global
state are explicitly deferred. They are unjustified while only placeholder data
exists. Future selection may be considered only when several approved proof units
and genuinely additional detail make it useful; it must not hide essential content
or become an interaction added for sophistication alone.

Filtering is deferred until enough approved projects make it useful. Do not add
domain tabs or labels such as `All`, `IoT`, `Embedded`, `EV`, `AI`, or `Web` merely
to produce a dashboard-like interface.

Evidence should remain inline with its related decision or proof context whenever
possible. An approved external source uses a native accessible anchor with a
meaningful destination label. An evidence viewer, lightbox, or expandable display
is deferred unless approved media and its context require one.

## 6. Media, semantics, and accessibility

Media is optional. Future image, diagram, code, and document support must not be
required for a proof unit to render. Do not build media infrastructure during
Sprint 10B until approved content requires it.

The semantic baseline is:

```html
<section>
  <h2>Proof</h2>
  <article>
    <h3>[PROJECT]</h3>
    <section>
      <h4>Problem</h4>
      <p>[PROBLEM]</p>
    </section>
    <!-- Approach, decisions, optional evidence, and optional outcome. -->
  </article>
</section>
```

Use a labelled semantic section, articles for proof units, a logical heading
hierarchy, paragraphs for explanatory text, and lists for decisions or evidence.
All essential meaning must be readable as normal DOM content. No proof meaning may
exist only in an image, hover state, icon, visual connector, or animation.

Approved meaningful images require accurate alternative text and, where useful, a
contextual caption and source attribution. Decorative images must be explicitly
decorative. Do not write alt text that asserts technical details not visible or
approved. Links must communicate their destination without using raw URLs as the
primary label unless a raw URL is genuinely useful.

## 7. Responsive behavior

| Viewport                         | Required behavior                                                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | A focused evidence composition with project identity, problem, approach, decisions, and supporting evidence or outcome in a clear hierarchy. |
| Tablet (`md` through below `lg`) | Preserve identity, problem, approach, decisions, and evidence; reduce secondary decoration before compressing readable content.              |
| Mobile (below `md`)              | A linear normal-DOM sequence: project, problem, approach, decisions, evidence, and outcome.                                                  |

Mobile must not require horizontal scrolling, a visual graph, hover, drag, pinch,
or a carousel. It is the same WorkProof model rendered in a clear linear order.

## 8. Motion, visibility, state, and performance

Proof is information-first. DOM is the primary rendering technology. SVG may be a
small decorative enhancement for an approved relationship or subtle connector only
when it improves comprehension; Canvas, WebGL, and Three.js are not required and
must not be used.

Motion is optional and restrained. A future implementation may use a one-time
section or proof appearance and subtle evidence emphasis, then settle quickly. It
must not use cinematic loading, continuously animated cards, moving screenshots,
parallax galleries, or infinite loops.

If a reveal exists, use one feature-local `IntersectionObserver` only when needed.
It may activate a one-time reveal and must not use scroll polling,
`requestAnimationFrame` loops, continuous layout measurement, or repeated reveal
replay.

Under `prefers-reduced-motion: reduce`, render all approved content immediately.
Disable reveals, nonessential transitions, image movement, and pointer effects;
preserve normal semantic content and links.

Placeholder content owns no interaction state. If later approved interaction is
meaningful, state remains feature-local and limited to values such as:

```text
selectedProofId
expandedEvidenceId
visibilityState
```

Do not add Context, Zustand, Redux, router state, telemetry, polling, or changes
to Boot, Hero, PCB, Navigation, System Overview, Mission, or Engineering Lab.

Performance requirements:

- Render only approved proof data; do not preload hypothetical projects or media.
- Lazy-load future media only when approved and needed.
- Avoid large SVG, unnecessary client components, and new dependencies.
- Do not create continuous animations, layout measurement, or background work.
- Keep Proof lightweight so it does not affect earlier experiences or Hero LCP.

The fallback is always the semantic proof section and readable proof articles. A
visual enhancement failure must never leave a blank, loading, or inaccessible proof
experience.

## 9. Sprint 10B implementation blueprint

When implementation is authorized, modules may be introduced under
`src/features/proof/` only when each has a real responsibility:

```text
src/features/proof/
|- ProofSection.tsx
|- proof.types.ts
|- proof.constants.ts
|- proof.motion.ts
|- index.ts
|- components/
|  |- ProofHeader.tsx
|  |- ProofItem.tsx
|  |- ProofProblem.tsx
|  |- ProofApproach.tsx
|  |- ProofDecisions.tsx
|  |- ProofEvidence.tsx
|  |- ProofOutcome.tsx
|  `- ProofSemanticSummary.tsx
`- hooks/
   `- useProofVisibility.ts
```

| Module                     | Single responsibility                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------ |
| `ProofSection.tsx`         | Compose the semantic Proof section from the feature-local model.                           |
| `proof.types.ts`           | Define WorkProof, decision, evidence, trade-off, and status contracts.                     |
| `proof.constants.ts`       | Hold only approved or sanctioned placeholder content.                                      |
| `proof.motion.ts`          | Map optional bounded reveal intent to existing motion tokens.                              |
| `ProofHeader.tsx`          | Render Proof identity and content-independent premise.                                     |
| `ProofItem.tsx`            | Render one semantic proof article in evidence order.                                       |
| `ProofProblem.tsx`         | Render the approved problem.                                                               |
| `ProofApproach.tsx`        | Render the approved approach and optional implementation.                                  |
| `ProofDecisions.tsx`       | Render approved decisions, rationale, and optional trade-offs.                             |
| `ProofEvidence.tsx`        | Render contextual approved evidence metadata, content, or links.                           |
| `ProofOutcome.tsx`         | Render an approved outcome only when supplied.                                             |
| `ProofSemanticSummary.tsx` | Preserve an always-readable textual evidence sequence if visual enhancement is introduced. |
| `useProofVisibility.ts`    | Own the lightweight one-time viewport activation, only if a reveal exists.                 |

Do not create empty modules, speculative selection hooks, generic helpers, media
infrastructure, or state architecture. A future proof renderer must add approved
content to the model, not reinvent its architecture.

## 10. Contribution rules and acceptance

Before implementing or modifying Proof, contributors must read `ARCHITECTURE.md`,
`CONTRIBUTING.md`, `BOOT_EXPERIENCE.md`, `HERO_EXPERIENCE.md`,
`PCB_EXPERIENCE.md`, `NAVIGATION_EXPERIENCE.md`,
`SYSTEM_OVERVIEW_EXPERIENCE.md`, `MISSION_EXPERIENCE.md`,
`ENGINEERING_LAB_EXPERIENCE.md`, and this document.

Contributors must preserve feature ownership, data-driven rendering, content
boundaries, semantic DOM, accessibility, reduced-motion behavior, token reuse, and
lightweight performance. They must distinguish aspiration from experience and
claims from proof.

They must not fabricate work, metrics, evidence, URLs, media, technical details,
status, or outcomes; add generic project cards, filters, dependencies, Canvas,
WebGL, Three.js, global state, routes, or changes to frozen experiences.

Before adding anything, ask:

> Is this evidence of actual engineering work, or merely decoration?

If it is decoration, do not build it. If a metric, project, URL, screenshot, or
interaction is invented or unsupported, stop.

## Sprint 10A acceptance checklist

- [x] Proof purpose and narrative position are defined.
- [x] Evidence-over-claims principle is defined.
- [x] Proof, engineering-decision, evidence, outcome, status, and trade-off models are defined.
- [x] Content boundary and future multiple-project support are defined.
- [x] Project interaction and filtering are explicitly deferred.
- [x] Media, accessibility, responsive behavior, motion, reduced motion, and visibility are defined.
- [x] State ownership, performance, fallback, feature ownership, and extension guidance are defined.
- [x] AI contribution guidance and an implementation blueprint are defined.
- [x] No implementation or fake project data was added.
