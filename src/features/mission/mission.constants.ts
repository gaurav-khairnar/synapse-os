import type { MissionModel } from './mission.types';

export const missionModel: MissionModel = {
  missionStatement:
    'Build practical engineering experience in Embedded Systems, IoT, and hardware design through hands-on project work.',
  stages: [
    {
      id: 'current-foundation',
      label: 'CURRENT FOUNDATION',
      description:
        'Bachelor of Technology in Electronics and Telecommunication at Matoshri College of Engineering and Research Centre, Eklhare, Nashik (August 2024 - July 2028).',
      phase: 'foundation',
    },
    {
      id: 'engineering-interest',
      label: 'ENGINEERING INTEREST',
      description: 'Interested in Embedded Systems, IoT, and hardware design.',
      phase: 'direction',
    },
    {
      id: 'problem-space',
      label: 'PRACTICAL PROBLEM SPACES',
      description:
        'Exploring monitoring and energy-management applications for homes, laboratories, institutions, workshops, and equipment rooms.',
      phase: 'direction',
    },
    {
      id: 'future-direction',
      label: 'FUTURE SCOPE',
      description:
        'Cloud analytics, predictive maintenance, and automated control are future possibilities for the project direction.',
      phase: 'future',
    },
  ],
  relationships: [
    {
      id: 'foundation-to-interest',
      sourceStageId: 'current-foundation',
      targetStageId: 'engineering-interest',
    },
    {
      id: 'interest-to-problem-space',
      sourceStageId: 'engineering-interest',
      targetStageId: 'problem-space',
    },
    {
      id: 'problem-space-to-future',
      sourceStageId: 'problem-space',
      targetStageId: 'future-direction',
    },
  ],
  aspiration: 'Open to internships and opportunities to gain industry experience.',
};

function assertMissionModel(model: MissionModel) {
  const stageIds = new Set(model.stages.map((stage) => stage.id));
  const stageIndexes = new Map(model.stages.map((stage, index) => [stage.id, index]));
  const relationshipIds = new Set(
    model.relationships.map((relationship) => relationship.id),
  );
  const futureStageCount = model.stages.filter(
    (stage) => stage.phase === 'future',
  ).length;

  if (
    stageIds.size !== model.stages.length ||
    relationshipIds.size !== model.relationships.length ||
    futureStageCount !== 1 ||
    model.relationships.some((relationship) => {
      const sourceIndex = stageIndexes.get(relationship.sourceStageId);
      const targetIndex = stageIndexes.get(relationship.targetStageId);

      return (
        !stageIds.has(relationship.sourceStageId) ||
        !stageIds.has(relationship.targetStageId) ||
        sourceIndex === undefined ||
        targetIndex === undefined ||
        sourceIndex >= targetIndex
      );
    })
  ) {
    throw new Error('Mission model contains invalid trajectory data.');
  }
}

assertMissionModel(missionModel);
