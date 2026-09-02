export type MissionStagePhase = 'foundation' | 'direction' | 'future';

export type MissionStage = {
  description: string;
  id: string;
  label: string;
  phase: MissionStagePhase;
};

export type MissionRelationship = {
  id: string;
  label?: string;
  sourceStageId: string;
  targetStageId: string;
};

export type MissionModel = {
  aspiration?: string;
  missionStatement: string;
  relationships: readonly MissionRelationship[];
  stages: readonly MissionStage[];
};
