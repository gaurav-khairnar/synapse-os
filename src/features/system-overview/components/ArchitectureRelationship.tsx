import { cn } from '@/lib/utils';

import type { SystemDomain, SystemRelationship } from '../system-overview.types';

type ArchitectureRelationshipProps = {
  isActive: boolean;
  relationship: SystemRelationship;
  source: SystemDomain;
  target: SystemDomain;
};

/** Renders one declared decorative connection between two valid domain endpoints. */
export function ArchitectureRelationship({
  isActive,
  relationship,
  source,
  target,
}: ArchitectureRelationshipProps) {
  return (
    <line
      className={cn(
        'transition-colors motion-reduce:transition-none',
        isActive ? 'stroke-accent' : 'stroke-border',
      )}
      data-relationship={relationship.id}
      strokeWidth={isActive ? 1.25 : 0.65}
      x1={source.position.x}
      x2={target.position.x}
      y1={source.position.y}
      y2={target.position.y}
    />
  );
}
