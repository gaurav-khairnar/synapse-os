import { Body, Label } from '@/components';

import type { EngineeringDecision } from '../proof.types';

type ProofDecisionsProps = {
  decisions: readonly EngineeringDecision[];
};

/** Renders approved engineering decisions with their rationale and optional trade-offs. */
export function ProofDecisions({ decisions }: ProofDecisionsProps) {
  return (
    <section aria-labelledby="proof-decisions-heading" className="space-y-layout-md">
      <Label id="proof-decisions-heading">Engineering decisions</Label>
      <ol className="divide-y divide-border border-y border-border">
        {decisions.map((decision) => (
          <li className="space-y-layout-xs py-layout-md" key={decision.id}>
            <h5 className="font-sans text-body font-medium text-text">
              {decision.decision}
            </h5>
            <Body variant="muted">{decision.rationale}</Body>
            {decision.tradeOff ? (
              <dl className="text-text-muted grid gap-layout-sm border-l border-border pl-layout-md text-caption md:grid-cols-3">
                <div>
                  <dt className="font-medium text-text">Alternatives</dt>
                  <dd>{decision.tradeOff.alternatives.join(' vs ')}</dd>
                </div>
                <div>
                  <dt className="font-medium text-text">Chosen</dt>
                  <dd>{decision.tradeOff.chosen}</dd>
                </div>
                <div>
                  <dt className="font-medium text-text">Reason</dt>
                  <dd>{decision.tradeOff.reason}</dd>
                </div>
              </dl>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
