import { Body, Label } from '@/components';

import type { MissionModel } from '../mission.types';

type MissionSemanticSummaryProps = {
  model: MissionModel;
};

/** Provides the always-available textual relationship equivalent of the trajectory. */
export function MissionSemanticSummary({ model }: MissionSemanticSummaryProps) {
  const stagesById = new Map(model.stages.map((stage) => [stage.id, stage]));

  return (
    <div
      aria-labelledby="mission-relationships-heading"
      className="border border-border p-layout-md"
    >
      <Label id="mission-relationships-heading">Trajectory relationships</Label>
      <ul className="mt-layout-sm space-y-layout-sm" role="list">
        {model.relationships.map((relationship) => {
          const source = stagesById.get(relationship.sourceStageId);
          const target = stagesById.get(relationship.targetStageId);

          if (!source || !target) {
            return null;
          }

          return (
            <li key={relationship.id}>
              <Body variant="muted">
                {source.label} &rarr;{' '}
                {relationship.label ? `${relationship.label} → ` : null}
                {target.label}
              </Body>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
