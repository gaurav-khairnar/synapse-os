'use client';

import { Container, Label, Section } from '@/components';

import { MissionSemanticSummary } from './components/MissionSemanticSummary';
import { MissionStatement } from './components/MissionStatement';
import { MissionTrajectory } from './components/MissionTrajectory';
import { missionModel } from './mission.constants';
import { useMissionVisibility } from './hooks/useMissionVisibility';

/** Composes the static, data-driven Mission trajectory after System Overview. */
export function MissionSection() {
  const { isVisible, sectionRef } = useMissionVisibility();

  return (
    <div ref={sectionRef}>
      <Section aria-labelledby="mission-heading" id="mission" spacing="default">
        <Container size="content">
          <div className="space-y-layout-xl">
            <MissionStatement statement={missionModel.missionStatement} />
            <MissionTrajectory isVisible={isVisible} model={missionModel} />
            <MissionSemanticSummary model={missionModel} />
            {missionModel.aspiration ? (
              <div className="space-y-layout-xs">
                <Label>Aspiration</Label>
                <p className="text-text-muted font-sans text-caption">
                  {missionModel.aspiration}
                </p>
              </div>
            ) : null}
          </div>
        </Container>
      </Section>
    </div>
  );
}
