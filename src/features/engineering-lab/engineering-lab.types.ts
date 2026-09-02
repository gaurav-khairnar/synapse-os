export type ExperimentStepType =
  'observe' | 'hypothesize' | 'build' | 'measure' | 'debug' | 'iterate' | 'result';

export type ExperimentStep = {
  id: string;
  type: ExperimentStepType;
  title: string;
  description: string;
};

export type ExperimentRelationship = {
  id: string;
  sourceStepId: string;
  targetStepId: string;
  type: 'progresses' | 'iterates';
  label?: string;
};

export type ExperimentEvidence = {
  id: string;
  type: 'image' | 'diagram' | 'measurement' | 'code' | 'document';
  label: string;
  description?: string;
  source?: string;
};

export type ExperimentMeasurement = {
  id: string;
  stepId: string;
  label: string;
  input?: string;
  output?: string;
  expected?: string;
  observed?: string;
  unit?: string;
};

export type ExperimentDebugRecord = {
  id: string;
  stepId: string;
  observedBehavior?: string;
  suspectedCause?: string;
  test?: string;
  finding?: string;
  correction?: string;
};

export type Experiment = {
  id: string;
  title: string;
  problem: string;
  domain?: string;
  steps: readonly ExperimentStep[];
  relationships: readonly ExperimentRelationship[];
  evidence?: readonly ExperimentEvidence[];
  measurements?: readonly ExperimentMeasurement[];
  debugging?: readonly ExperimentDebugRecord[];
  status?: 'active' | 'completed' | 'archived';
};
