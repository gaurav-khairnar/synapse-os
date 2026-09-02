import { Body, Label } from '@/components';

import type { SystemOverviewModel } from '../system-overview.types';

type ArchitectureSemanticSummaryProps = {
  model: SystemOverviewModel;
};

/** Provides the always-available textual equivalent of the visual architecture. */
export function ArchitectureSemanticSummary({
  model,
}: ArchitectureSemanticSummaryProps) {
  const domainsById = new Map(model.domains.map((domain) => [domain.id, domain]));

  return (
    <div
      aria-labelledby="architecture-summary-heading"
      className="border border-border p-layout-md"
    >
      <Label id="architecture-summary-heading">Architecture relationships</Label>
      <ul className="mt-layout-sm space-y-layout-sm" role="list">
        {model.relationships.map((relationship) => {
          const source = domainsById.get(relationship.sourceDomainId);
          const target = domainsById.get(relationship.targetDomainId);

          if (!source || !target) {
            return null;
          }

          return (
            <li key={relationship.id}>
              <Body variant="muted">
                {source.label} — {relationship.label} — {target.label}
              </Body>
              <p className="text-text-muted mt-layout-xs font-sans text-caption">
                {relationship.description}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
