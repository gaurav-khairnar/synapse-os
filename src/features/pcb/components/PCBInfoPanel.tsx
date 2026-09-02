import { Body, Label, SubHeading } from '@/components';

import type { PCBNode, PCBSystem } from '../pcb.types';

type PCBInfoPanelProps = {
  selectedNode: PCBNode | null;
  system: PCBSystem;
};

/** Explains the currently selected generic system relationship. */
export function PCBInfoPanel({ selectedNode, system }: PCBInfoPanelProps) {
  const title = selectedNode?.label ?? 'SYSTEM OVERVIEW';
  const description = selectedNode?.description ?? system.semanticSummary;

  return (
    <div className="border-l border-accent bg-panel/70 p-layout-lg">
      <Label>Selected system relationship</Label>
      <SubHeading className="mt-layout-sm">{title}</SubHeading>
      <Body className="mt-layout-sm" variant="muted">
        {description}
      </Body>
    </div>
  );
}
