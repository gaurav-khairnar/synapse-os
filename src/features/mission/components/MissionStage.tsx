import { Caption, SubHeading } from '@/components';
import { cn } from '@/lib/utils';

import type { MissionStage as MissionStageModel } from '../mission.types';

type MissionStageProps = {
  className?: string;
  stage: MissionStageModel;
};

/** Renders one non-interactive Mission stage from the approved model. */
export function MissionStage({ className, stage }: MissionStageProps) {
  return (
    <div className={cn('space-y-layout-xs', className)}>
      <SubHeading>{stage.label}</SubHeading>
      <Caption>{stage.description}</Caption>
    </div>
  );
}
