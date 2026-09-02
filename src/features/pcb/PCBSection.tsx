'use client';

import { useEffect } from 'react';

import { Body, Button, Container, Heading, Label, Section } from '@/components';

import { pcbSystem } from './pcb.constants';
import { PCBCanvas } from './components/PCBCanvas';
import { PCBInfoPanel } from './components/PCBInfoPanel';
import { PCBSemanticSummary } from './components/PCBSemanticSummary';
import { usePCBInteraction } from './hooks/usePCBInteraction';
import { usePCBVisibility } from './hooks/usePCBVisibility';

/** Implements the local, data-driven hardware-layer experience after the Hero. */
export function PCBSection() {
  const { isVisible, sectionRef } = usePCBVisibility();
  const {
    activePathIds,
    clearSelection,
    focusedNodeId,
    focusNode,
    selectNode,
    selectedNode,
    selectedNodeId,
  } = usePCBInteraction(pcbSystem);

  useEffect(() => {
    const clearOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedNodeId) {
        clearSelection();
      }
    };

    window.addEventListener('keydown', clearOnEscape);
    return () => window.removeEventListener('keydown', clearOnEscape);
  }, [clearSelection, selectedNodeId]);

  return (
    <div ref={sectionRef}>
      <Section aria-labelledby="pcb-heading" id="pcb" spacing="default">
        <Container size="content">
          <div className="grid gap-layout-xl lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)] lg:items-start">
            <div className="space-y-layout-lg">
              <div className="space-y-layout-sm">
                <Label>Hardware layer</Label>
                <Heading id="pcb-heading">Engineering system relationships</Heading>
                <Body className="max-w-screen-sm" variant="muted">
                  A conceptual hardware architecture from input to output.
                </Body>
              </div>
              <PCBCanvas
                activePathIds={activePathIds}
                focusedNodeId={focusedNodeId}
                isVisible={isVisible}
                onFocusNode={focusNode}
                onSelectNode={selectNode}
                selectedNodeId={selectedNodeId}
                system={pcbSystem}
              />
            </div>
            <div className="space-y-layout-md">
              <PCBInfoPanel selectedNode={selectedNode} system={pcbSystem} />
              <PCBSemanticSummary summary={pcbSystem.semanticSummary} />
              {selectedNode ? (
                <Button variant="ghost" onClick={clearSelection}>
                  Clear selection
                </Button>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
