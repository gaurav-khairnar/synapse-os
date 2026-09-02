'use client';

import { Body, Container, Heading, Label, Section } from '@/components';

import { systemOverviewModel } from './system-overview.constants';
import { ArchitectureCanvas } from './components/ArchitectureCanvas';
import { ArchitectureInfo } from './components/ArchitectureInfo';
import { ArchitectureNode } from './components/ArchitectureNode';
import { ArchitectureSemanticSummary } from './components/ArchitectureSemanticSummary';
import { useArchitectureInteraction } from './hooks/useArchitectureInteraction';
import { useArchitectureVisibility } from './hooks/useArchitectureVisibility';

/** Composes the bounded, data-driven System Overview architecture experience. */
export function SystemOverview() {
  const { isVisible, sectionRef } = useArchitectureVisibility();
  const {
    activeRelationshipIds,
    clearSelection,
    focusedDomainId,
    focusDomain,
    relatedDomainIds,
    selectDomain,
    selectedDomain,
    selectedDomainId,
  } = useArchitectureInteraction(systemOverviewModel);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape' && selectedDomainId) {
      clearSelection();
    }
  };

  return (
    <div ref={sectionRef}>
      <Section
        aria-labelledby="system-overview-heading"
        id="system-overview"
        onKeyDown={handleKeyDown}
        spacing="default"
      >
        <Container size="content">
          <div className="space-y-layout-xl">
            <div className="max-w-screen-md space-y-layout-sm">
              <Label>System architecture</Label>
              <Heading id="system-overview-heading">
                {systemOverviewModel.engineeringPhilosophy}
              </Heading>
              <Body variant="muted">{systemOverviewModel.currentDirection}</Body>
            </div>
            <div className="grid gap-layout-xl lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] lg:items-start">
              <div className="space-y-layout-md">
                <ArchitectureCanvas
                  activeRelationshipIds={activeRelationshipIds}
                  focusedDomainId={focusedDomainId}
                  isVisible={isVisible}
                  model={systemOverviewModel}
                  onFocusDomain={focusDomain}
                  onSelectDomain={selectDomain}
                  relatedDomainIds={relatedDomainIds}
                  selectedDomainId={selectedDomainId}
                />
                <ol className="space-y-layout-sm md:hidden">
                  {systemOverviewModel.domains.map((domain, index) => (
                    <li className="flex flex-col gap-layout-sm" key={domain.id}>
                      <ArchitectureNode
                        isFocused={focusedDomainId === domain.id}
                        layout="linear"
                        isRelated={relatedDomainIds.includes(domain.id)}
                        isSelected={selectedDomainId === domain.id}
                        node={domain}
                        onBlur={() => focusDomain(null)}
                        onFocus={() => focusDomain(domain.id)}
                        onSelect={() => selectDomain(domain.id)}
                      />
                      {index < systemOverviewModel.domains.length - 1 ? (
                        <span aria-hidden="true" className="text-center text-signal">
                          ↓
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
              <ArchitectureInfo
                onClearSelection={clearSelection}
                relationships={systemOverviewModel.relationships}
                selectedDomain={selectedDomain}
                currentDirection={systemOverviewModel.currentDirection}
              />
            </div>
            <ArchitectureSemanticSummary model={systemOverviewModel} />
          </div>
        </Container>
      </Section>
    </div>
  );
}
