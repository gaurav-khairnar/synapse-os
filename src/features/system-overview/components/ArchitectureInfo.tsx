import { Body, Button, Label } from '@/components';

import type { SystemDomain, SystemRelationship } from '../system-overview.types';

type ArchitectureInfoProps = {
  onClearSelection: () => void;
  relationships: readonly SystemRelationship[];
  selectedDomain: SystemDomain | null;
  currentDirection?: string;
};

/** Presents data-model-backed relationship detail without relying on visual paths. */
export function ArchitectureInfo({
  onClearSelection,
  relationships,
  selectedDomain,
  currentDirection,
}: ArchitectureInfoProps) {
  const visibleRelationships = selectedDomain
    ? relationships.filter(
        (relationship) =>
          selectedDomain.relationshipIds.includes(relationship.id) &&
          (relationship.sourceDomainId === selectedDomain.id ||
            relationship.targetDomainId === selectedDomain.id),
      )
    : relationships;

  return (
    <aside
      aria-labelledby="architecture-info-heading"
      className="bg-surface-alt/40 border border-border p-layout-md"
    >
      <Label id="architecture-info-heading">
        {selectedDomain ? selectedDomain.label : 'Architecture relationships'}
      </Label>
      <Body className="mt-layout-xs" variant="muted">
        {selectedDomain?.description ?? currentDirection}
      </Body>
      <ul className="mt-layout-md space-y-layout-xs" role="list">
        {visibleRelationships.map((relationship) => (
          <li className="border-l border-border pl-layout-sm" key={relationship.id}>
            <p className="font-mono text-code text-text">{relationship.label}</p>
            <p className="text-text-muted mt-layout-xs font-sans text-caption">
              {relationship.description}
            </p>
          </li>
        ))}
      </ul>
      {selectedDomain ? (
        <Button
          className="mt-layout-md"
          size="sm"
          variant="ghost"
          onClick={onClearSelection}
        >
          Return to overview
        </Button>
      ) : null}
    </aside>
  );
}
