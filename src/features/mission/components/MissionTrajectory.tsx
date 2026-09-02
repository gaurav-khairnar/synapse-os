import { cn } from '@/lib/utils';

import { MissionRelationship } from './MissionRelationship';
import { MissionStage } from './MissionStage';
import type { MissionModel } from '../mission.types';

type MissionTrajectoryProps = {
  isVisible: boolean;
  model: MissionModel;
};

/** Lays out the bounded DOM trajectory with its decorative SVG relationship layer. */
export function MissionTrajectory({ isVisible, model }: MissionTrajectoryProps) {
  const stagesById = new Map(model.stages.map((stage) => [stage.id, stage]));
  const stageIndexById = new Map(model.stages.map((stage, index) => [stage.id, index]));
  const stagePosition = (index: number) => ((index + 0.5) / model.stages.length) * 100;

  return (
    <>
      <div
        className={cn(
          'relative hidden min-h-72 border-y border-border py-layout-xl opacity-100 transition-all motion-reduce:translate-y-0 motion-reduce:transition-none md:block',
          !isVisible && 'translate-y-layout-xs opacity-0 motion-reduce:opacity-100',
        )}
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 size-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
        >
          <defs>
            <marker
              id="mission-trajectory-arrow"
              markerHeight="5"
              markerWidth="5"
              orient="auto"
              refX="4"
              refY="2.5"
            >
              <path className="fill-border" d="M 0 0 L 5 2.5 L 0 5 z" />
            </marker>
          </defs>
          {model.relationships.map((relationship) => {
            const sourceIndex = stageIndexById.get(relationship.sourceStageId);
            const targetIndex = stageIndexById.get(relationship.targetStageId);

            if (
              sourceIndex === undefined ||
              targetIndex === undefined ||
              !stagesById.has(relationship.sourceStageId) ||
              !stagesById.has(relationship.targetStageId)
            ) {
              return null;
            }

            return (
              <MissionRelationship
                endX={stagePosition(targetIndex)}
                key={relationship.id}
                relationship={relationship}
                startX={stagePosition(sourceIndex)}
              />
            );
          })}
        </svg>
        <ol
          className="relative grid h-full items-center gap-layout-lg"
          style={{
            gridTemplateColumns: `repeat(${model.stages.length}, minmax(0, 1fr))`,
          }}
        >
          {model.stages.map((stage) => (
            <li key={stage.id}>
              <MissionStage
                className="relative bg-background px-layout-sm"
                stage={stage}
              />
            </li>
          ))}
        </ol>
      </div>
      <ol className="space-y-layout-lg md:hidden">
        {model.stages.map((stage) => {
          const outgoingRelationships = model.relationships.filter(
            (relationship) => relationship.sourceStageId === stage.id,
          );

          return (
            <li className="space-y-layout-sm" key={stage.id}>
              <MissionStage stage={stage} />
              {outgoingRelationships.map((relationship) => {
                const target = stagesById.get(relationship.targetStageId);

                if (!target) {
                  return null;
                }

                return (
                  <p
                    className="text-text-muted font-mono text-caption"
                    key={relationship.id}
                  >
                    <span aria-hidden="true" className="mr-layout-xs text-signal">
                      ↓
                    </span>
                    {relationship.label ?? target.label}
                  </p>
                );
              })}
            </li>
          );
        })}
      </ol>
    </>
  );
}
