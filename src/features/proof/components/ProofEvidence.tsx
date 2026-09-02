import { Caption, Label } from '@/components';

import type { ProofEvidence } from '../proof.types';

type ProofEvidenceProps = {
  evidence: readonly ProofEvidence[];
};

/** Renders only approved evidence and uses native links when an approved source exists. */
export function ProofEvidence({ evidence }: ProofEvidenceProps) {
  return (
    <section aria-labelledby="proof-evidence-heading" className="space-y-layout-md">
      <Label id="proof-evidence-heading">Evidence</Label>
      <ul className="space-y-layout-sm">
        {evidence.map((item) => {
          const isVisualEvidence = item.type === 'image' || item.type === 'diagram';
          const canRenderImage = isVisualEvidence && item.source && item.alt;

          return (
            <li className="border-l border-border pl-layout-md" key={item.id}>
              {canRenderImage ? (
                <figure className="space-y-layout-sm">
                  <img
                    alt={item.alt}
                    className="max-w-full border border-border"
                    src={item.source}
                  />
                  <figcaption className="font-sans text-body font-medium text-text">
                    {item.label}
                  </figcaption>
                </figure>
              ) : item.source ? (
                <a
                  className="font-sans text-body font-medium text-accent underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  href={item.source}
                >
                  {item.label}
                </a>
              ) : (
                <p className="font-sans text-body font-medium text-text">
                  {item.label}
                </p>
              )}
              {item.description ? (
                <Caption className="mt-layout-xs">{item.description}</Caption>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
