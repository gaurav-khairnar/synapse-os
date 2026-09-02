# SYNAPSE OS Contact Experience

## Status and scope

Frozen Sprint 11A specification. This document is the single source of truth for
the Sprint 11B Contact implementation.

Contact is SYNAPSE OS's final connection layer. It gives a visitor a calm, direct
way to meaningfully connect with the engineer after the portfolio has established
identity, systems, direction, process, and proof.

Sprint 11A authorizes documentation only. It does not authorize React components,
styling, animations, forms, APIs, routes, server actions, email services, state,
hooks, dependencies, page integration, or contact data.

## 1. Purpose and narrative position

Contact must answer:

> How can someone meaningfully connect with this engineer?

It concludes the established narrative:

```text
Hero
  -> Who the engineer is
PCB
  -> What the engineer builds
System Overview
  -> How systems connect
Mission
  -> Where the engineer is going
Engineering Lab
  -> How the engineer engineers
Proof
  -> What the engineer has actually done
Contact / Connection
  -> How to connect
```

Contact is the endpoint after Proof, before a future quiet footer. It must feel
like a professional handoff or clean system endpoint, not another technical
visualization. The visual density decreases at this point in the experience: the
portfolio has already demonstrated engineering depth, and Contact should
communicate confidence through simplicity.

The governing principle is:

> Clear over cinematic.

Do not make Contact compete with Hero. It must not become a dramatic shutdown,
command center, terminal email client, communication network, radar, giant CTA
wall, social-media wall, chatbot, booking system, newsletter, recruitment
dashboard, or CRM.

## 2. Content boundary and data model

Final contact information is not approved. Until approved values arrive, only this
conceptual vocabulary is permitted:

```text
[ENGINEER_NAME]
[CONTACT_EMAIL]
[LINKEDIN_URL]
[GITHUB_URL]
[OTHER_APPROVED_CHANNEL]
[CONTACT_CONTEXT]
[AVAILABILITY]
```

Do not populate fabricated emails, phone numbers, locations, availability,
profiles, handles, URLs, employers, titles, or social accounts. Do not add example
URLs that could accidentally become production content.

All Contact content belongs in one feature-local module, such as
`contact.constants.ts`. Components consume that model and must not hardcode
contact information in JSX.

```ts
type ContactChannelType = 'email' | 'linkedin' | 'github' | 'website' | 'other';

type ContactChannel = {
  id: string;
  type: ContactChannelType;
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

type ContactModel = {
  heading: string;
  statement: string;
  channels: readonly ContactChannel[];
  availability?: string;
};
```

The sanctioned initial state is an empty channel collection:

```ts
channels: [];
```

This is intentional. A section must not require fabricated channels to look
complete. Approved content can later populate the same model without restructuring
the rendering system.

Each channel ID must be unique. A rendered channel must have an approved,
non-empty `href`, a meaningful visible `label`, and a channel type appropriate to
its destination. `external` describes destination behavior; it does not make a
link open in a new tab by default.

## 3. Channel hierarchy and link behavior

When approved data exists, Contact uses a clear hierarchy:

```text
Primary
  -> Approved email or explicitly designated primary channel
Secondary
  -> LinkedIn, GitHub, and other approved professional channels
```

The primary action is obvious and maps directly to the approved primary channel.
Do not create multiple competing primary CTAs. Structural labels such as `Contact`,
`Email`, `Connect`, or `View profile` may be selected only when they accurately
describe the approved destination.

Only render a channel that exists in `ContactModel.channels`. When a channel,
availability value, statement, or optional description is absent, render nothing:

```text
No channel
  -> No link, icon, empty container, or placeholder state
No availability
  -> No availability treatment
```

Do not render `Coming soon`, `Unavailable`, `TBD`, `Not available`, `N/A`, or
empty social icons.

For approved email, use a native `mailto:` anchor. Do not use a button, click
handler, form, email API, SMTP service, Resend, Formspree, server action, or
database. The visible label must identify the action, such as `Email` or `Contact
by email`; never use ambiguous labels such as `Click here`.

For approved LinkedIn, GitHub, website, and other channels, use native anchors
with meaningful visible labels. Do not expose raw URLs as primary UI unless a raw
URL is genuinely useful. Preserve ordinary keyboard behavior. Opening a destination
in a new tab is optional and needs a genuine reason; if used, add
`target="_blank"` and `rel="noopener noreferrer"` and make that behavior clear.
Normal navigation is preferred by default.

Icons are optional. They may reinforce a visible label but must remain decorative
when redundant. Icon-only social controls are not permitted.

## 4. Form, security, and privacy decision

The initial experience is outbound-link based. A contact form is explicitly
deferred because it would introduce validation, spam protection, privacy concerns,
submission and error states, delivery reliability, backend/API work, and additional
accessibility requirements without an approved need.

Do not collect name, email, message, phone, or other personal information. Do not
create a backend, API route, service, database, email integration, analytics
workflow, or contact database for Sprint 11B.

If a future product requirement needs a form, it requires a new specification that
defines privacy, validation, spam prevention, delivery, error handling,
accessibility, and state ownership before implementation begins.

## 5. Experience structure and presentation

The compact evidence-to-connection sequence is:

```text
Contact / Connection
  -> Short approved context
  -> Primary approved action
  -> Secondary approved professional channels
  -> Quiet endpoint
```

The section must be useful when it contains only approved structural content and
no channels. It should be document-like and restrained, with hierarchy, spacing,
subtle borders, existing typography, and semantic colors doing the organizational
work. Avoid floating-card stacks, dense panels, terminal treatments, fake system
statuses, or decorative visual density.

Use existing design-system primitives and tokens: `Section`, `Container`, `Stack`,
`Heading`, `SubHeading`, `Body`, `Label`, existing link and focus treatment,
spacing, borders, radius, color, and motion tokens. A native anchor is preferred
over `Button` because a contact destination is navigation, not a state-changing
action.

The future semantic baseline is:

```html
<section>
  <h2>Contact</h2>
  <p>[CONTACT_CONTEXT]</p>
  <nav aria-label="Contact channels">
    <a href="[APPROVED_HREF]">[APPROVED_CHANNEL]</a>
  </nav>
</section>
```

The example is structural only; `[APPROVED_HREF]` is not approved content. All
contact meaning must exist as normal DOM text. Do not place essential channel
meaning in icons, hover states, images, animation, or custom click handlers.

## 6. Accessibility

Sprint 11B must:

- Use a labelled semantic Contact section and logical heading hierarchy.
- Render approved statement, availability, channel labels, and descriptions as
  normal DOM text.
- Use native anchors for every destination and no custom link behavior.
- Give each anchor a meaningful accessible name that identifies its destination.
- Reuse the shared visible keyboard-focus treatment and provide sufficient tap
  target size.
- Avoid hover-only information, color-only meaning, icon-only links, and hidden
  channel destinations.
- Keep absent content absent rather than exposing empty controls or unavailable
  states.

An implementation without decorative styling must remain a readable Contact
section with normal links. No fallback may leave an inaccessible endpoint, a blank
form shell, a fake loading state, or a raw error state.

## 7. Responsive behavior

| Viewport                         | Required representation                                                                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop (`lg` and above)         | A compact, calm endpoint with heading, approved context, one clear primary action, and secondary professional channels in readable proximity. |
| Tablet (`md` through below `lg`) | Preserve the primary action, approved channels, and readable context; reduce secondary decoration before compressing content.                 |
| Mobile (below `md`)              | A simple vertical order: Contact, statement, primary action, then secondary channels.                                                         |

Mobile must not use a cramped horizontal social-icon row, horizontal scrolling,
hover dependency, drag, pinch, or a carousel. Every approved anchor must remain
comfortable to tap.

## 8. Motion, state, and performance

Motion is optional and the preferred initial implementation is minimal or none.
If a future implementation introduces a one-time reveal, it may use this short
order:

```text
Section enters
  -> Heading appears
  -> Primary action appears
  -> Secondary links settle
  -> Static endpoint
```

It must not loop, create ambient movement, or delay access to contact information.
Under `prefers-reduced-motion: reduce`, show complete approved content immediately
and disable reveal movement, pointer effects, and decorative transitions.

No visibility observer is required unless real reveal motion is introduced. Do not
create `useContactVisibility` merely because another feature has a visibility hook.

The initial Contact experience owns no state. Do not add Zustand, Context, Redux,
selected-channel state, modal state, form state, submission state, router state,
telemetry, or an event bus.

Performance requirements:

- Use native DOM and lightweight static rendering.
- Do not load images, video, external widgets, or icon libraries unless approved.
- Do not use Canvas, WebGL, Three.js, animation loops, scroll polling, or layout
  measurement.
- Do not add dependencies.
- Keep Contact lighter than preceding experiences and independent of Hero LCP.

## 9. Footer and navigation boundary

Contact owns primary connection. A future footer is a quiet endpoint for minimal
metadata, such as approved engineer name, copyright, small professional links, or
an approved status. It must not duplicate every Contact channel without a clear
reason or become a second Contact section.

Navigation is frozen. Sprint 11B must not add Contact or `#contact` to navigation,
modify navigation configuration, or alter earlier features.

Page integration is deferred to Sprint 11B. When authorized, Contact appears after
Proof and before a footer:

```tsx
<Hero />
<PCBSection />
<SystemOverview />
<MissionSection />
<EngineeringLab />
<ProofSection />
<ContactSection />
<Footer />
```

`page.tsx` must remain composition-only. No Contact data or rendering logic belongs
there.

## 10. Sprint 11B implementation blueprint

When implementation is authorized, introduce only modules with an actual
responsibility under `src/features/contact/`:

```text
src/features/contact/
|- ContactSection.tsx
|- contact.types.ts
|- contact.constants.ts
|- index.ts
`- components/
   |- ContactHeader.tsx
   |- ContactPrimary.tsx
   |- ContactChannels.tsx
   `- ContactFooter.tsx
```

| Module                 | Single responsibility                                                           |
| ---------------------- | ------------------------------------------------------------------------------- |
| `ContactSection.tsx`   | Compose the semantic Contact section from the feature-local model.              |
| `contact.types.ts`     | Define ContactModel and ContactChannel contracts.                               |
| `contact.constants.ts` | Hold only approved contact content or the sanctioned empty state.               |
| `ContactHeader.tsx`    | Render Contact identity and approved context.                                   |
| `ContactPrimary.tsx`   | Render the one approved primary channel, only when present.                     |
| `ContactChannels.tsx`  | Render approved secondary native anchors.                                       |
| `ContactFooter.tsx`    | Render only approved quiet endpoint metadata when a real responsibility exists. |

These files are conceptual, not required. Do not create empty modules,
form components, API services, validators, hooks, stores, or animations. Future
approved content must be added to the feature-local model rather than requiring an
architectural redesign.

## 11. Contribution rules and acceptance

Before implementing or modifying Contact, contributors must read
`ARCHITECTURE.md`, `CONTRIBUTING.md`, `BOOT_EXPERIENCE.md`,
`HERO_EXPERIENCE.md`, `PCB_EXPERIENCE.md`, `NAVIGATION_EXPERIENCE.md`,
`SYSTEM_OVERVIEW_EXPERIENCE.md`, `MISSION_EXPERIENCE.md`,
`ENGINEERING_LAB_EXPERIENCE.md`, `PROOF_EXPERIENCE.md`, and this document.

Future contributors must preserve feature ownership, data-driven channels, native
anchors, semantic DOM, visible focus treatment, reduced-motion behavior, token
reuse, privacy boundaries, no-form decision, and the restrained final-section
character.

They must not invent contact details, availability, profiles, URLs, social handles,
or client information; add a form, backend, API, email service, database,
dependency, widget, navigation change, or modifications to frozen experiences.

Before adding anything, ask:

> Does this make it easier for a real person to contact the engineer?

If not, do not build it. If it is decorative, creates an unsupported channel,
availability claim, form, backend, navigation change, or dependency, stop.

## Sprint 11A acceptance checklist

- [x] Contact purpose and narrative position are defined.
- [x] Data model, contact channels, and primary-channel hierarchy are defined.
- [x] Email and external-link behavior are defined.
- [x] Availability is optional and absent channels render nothing.
- [x] Form, security, and privacy boundaries are explicitly defined.
- [x] CTA strategy, accessibility, desktop, tablet, and mobile behavior are defined.
- [x] Motion, reduced motion, visibility, state, and performance strategies are defined.
- [x] Footer relationship, frozen navigation boundary, and future-proofing are defined.
- [x] AI contribution guidance and a Sprint 11B implementation blueprint exist.
- [x] No implementation or fake contact information was added.
