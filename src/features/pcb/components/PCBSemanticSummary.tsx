import { Body, Label } from '@/components';

type PCBSemanticSummaryProps = {
  summary: string;
};

/** Provides the equivalent non-visual system architecture for all visitors. */
export function PCBSemanticSummary({ summary }: PCBSemanticSummaryProps) {
  return (
    <div className="bg-surface-alt/40 border border-border p-layout-md">
      <Label>System relationship</Label>
      <Body className="mt-layout-xs" variant="muted">
        {summary}
      </Body>
    </div>
  );
}
