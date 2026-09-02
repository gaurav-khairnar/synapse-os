import { Body, Caption, Label, SubHeading } from '@/components';

import { ProofDecisions } from './ProofDecisions';
import { ProofEvidence } from './ProofEvidence';
import type { WorkProof } from '../proof.types';

type ProofItemProps = {
  proof: WorkProof;
};

/** Renders one complete proof record, omitting every absent optional field. */
export function ProofItem({ proof }: ProofItemProps) {
  const proofHeadingId = `proof-${proof.id}-heading`;

  return (
    <article
      aria-labelledby={proofHeadingId}
      className="max-w-4xl border-y border-border py-layout-xl"
    >
      <div className="space-y-layout-xl">
        <header className="max-w-2xl space-y-layout-xs">
          <SubHeading id={proofHeadingId}>{proof.title}</SubHeading>
          <Caption>{proof.summary}</Caption>
        </header>

        <div className="grid gap-layout-xl md:grid-cols-2 md:gap-layout-2xl">
          <section
            aria-labelledby={`proof-${proof.id}-problem`}
            className="space-y-layout-xs"
          >
            <Label id={`proof-${proof.id}-problem`}>Problem</Label>
            <Body>{proof.problem}</Body>
          </section>
          <section
            aria-labelledby={`proof-${proof.id}-approach`}
            className="space-y-layout-xs"
          >
            <Label id={`proof-${proof.id}-approach`}>Approach</Label>
            <Body>{proof.approach}</Body>
          </section>
        </div>

        <ProofDecisions decisions={proof.decisions} />

        {proof.implementation ? (
          <section
            aria-labelledby={`proof-${proof.id}-implementation`}
            className="space-y-layout-xs"
          >
            <Label id={`proof-${proof.id}-implementation`}>Implementation</Label>
            <Body>{proof.implementation}</Body>
          </section>
        ) : null}

        {proof.evidence?.length ? <ProofEvidence evidence={proof.evidence} /> : null}

        {proof.outcome ? (
          <section
            aria-labelledby={`proof-${proof.id}-outcome`}
            className="space-y-layout-xs"
          >
            <Label id={`proof-${proof.id}-outcome`}>Outcome</Label>
            <Body>{proof.outcome}</Body>
          </section>
        ) : null}
      </div>
    </article>
  );
}
