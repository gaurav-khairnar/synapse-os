import { cn } from '@/lib/utils';

import { ArchitectureNode } from './ArchitectureNode';
import { ArchitectureRelationship } from './ArchitectureRelationship';
import type { SystemOverviewModel } from '../system-overview.types';

type ArchitectureCanvasProps = {
  activeRelationshipIds: readonly string[];
  focusedDomainId: string | null;
  isVisible: boolean;
  model: SystemOverviewModel;
  onFocusDomain: (domainId: string | null) => void;
  onSelectDomain: (domainId: string) => void;
  relatedDomainIds: readonly string[];
  selectedDomainId: string | null;
};

/** Composes DOM domain controls with an accessibility-hidden SVG topology layer. */
export function ArchitectureCanvas({
  activeRelationshipIds,
  focusedDomainId,
  isVisible,
  model,
  onFocusDomain,
  onSelectDomain,
  relatedDomainIds,
  selectedDomainId,
}: ArchitectureCanvasProps) {
  const domainsById = new Map(model.domains.map((domain) => [domain.id, domain]));

  return (
    <div
      className={cn(
        'relative hidden aspect-[5/3] w-full border border-border bg-surface p-layout-sm opacity-100 transition-opacity motion-reduce:transition-none md:block',
        !isVisible && 'opacity-0 motion-reduce:opacity-100',
      )}
    >
      <svg aria-hidden="true" className="size-full" viewBox="0 0 100 100">
        {model.relationships.map((relationship) => {
          const source = domainsById.get(relationship.sourceDomainId);
          const target = domainsById.get(relationship.targetDomainId);

          if (!source || !target) {
            return null;
          }

          return (
            <ArchitectureRelationship
              isActive={activeRelationshipIds.includes(relationship.id)}
              key={relationship.id}
              relationship={relationship}
              source={source}
              target={target}
            />
          );
        })}
      </svg>
      {model.domains.map((domain) => (
        <ArchitectureNode
          isFocused={focusedDomainId === domain.id}
          isRelated={relatedDomainIds.includes(domain.id)}
          isSelected={selectedDomainId === domain.id}
          key={domain.id}
          node={domain}
          onBlur={() => onFocusDomain(null)}
          onFocus={() => onFocusDomain(domain.id)}
          onSelect={() => onSelectDomain(domain.id)}
        />
      ))}
    </div>
  );
}
