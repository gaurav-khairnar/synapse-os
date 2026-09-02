import type { Experiment } from './engineering-lab.types';

export const engineeringLabExperiment: Experiment = {
  id: 'smart-grid-monitoring-process',
  title: 'Smart Grid Monitoring System',
  problem:
    'Develop a practical way to observe electrical and environmental conditions continuously and identify abnormal conditions remotely.',
  steps: [
    {
      id: 'observation',
      type: 'observe',
      title: 'OBSERVE',
      description:
        'Observe voltage, current, power consumption, temperature, and load status as important monitoring parameters.',
    },
    {
      id: 'hypothesis',
      type: 'hypothesize',
      title: 'HYPOTHESIZE',
      description:
        'A sensor-based system with wireless communication can make energy use and abnormal conditions easier to observe remotely.',
    },
    {
      id: 'build',
      type: 'build',
      title: 'BUILD',
      description:
        'Connect electrical and environmental sensors to an ESP32 and plan the web-based monitoring interface.',
    },
    {
      id: 'measurement',
      type: 'measure',
      title: 'MEASURE',
      description:
        'Acquire real-time measurements and make voltage, current, power, temperature, and load readings available for observation.',
    },
    {
      id: 'iteration',
      type: 'iterate',
      title: 'ITERATE',
      description:
        'Refine the monitoring approach around remote visibility, overload awareness, overheating awareness, and energy consumption.',
    },
    {
      id: 'result',
      type: 'result',
      title: 'RESULT',
      description:
        'The project direction provides a practical basis for real-time electrical monitoring and energy-management observation.',
    },
  ],
  relationships: [
    {
      id: 'observation-to-hypothesis',
      sourceStepId: 'observation',
      targetStepId: 'hypothesis',
      type: 'progresses',
    },
    {
      id: 'hypothesis-to-build',
      sourceStepId: 'hypothesis',
      targetStepId: 'build',
      type: 'progresses',
    },
    {
      id: 'build-to-measurement',
      sourceStepId: 'build',
      targetStepId: 'measurement',
      type: 'progresses',
    },
    {
      id: 'measurement-to-iteration',
      sourceStepId: 'measurement',
      targetStepId: 'iteration',
      type: 'progresses',
    },
    {
      id: 'iteration-to-result',
      sourceStepId: 'iteration',
      targetStepId: 'result',
      type: 'progresses',
    },
  ],
};

function assertExperimentModels(models: readonly Experiment[]) {
  const experimentIds = new Set(models.map((model) => model.id));

  if (experimentIds.size !== models.length) {
    throw new Error('Engineering Lab experiment IDs must be unique.');
  }

  models.forEach(assertExperimentModel);
}

function assertExperimentModel(model: Experiment) {
  const stepIds = new Set(model.steps.map((step) => step.id));
  const relationshipIds = new Set(
    model.relationships.map((relationship) => relationship.id),
  );
  const measurementIds = new Set(
    model.measurements?.map((measurement) => measurement.id) ?? [],
  );
  const debuggingIds = new Set(model.debugging?.map((record) => record.id) ?? []);

  if (
    stepIds.size !== model.steps.length ||
    relationshipIds.size !== model.relationships.length ||
    measurementIds.size !== (model.measurements?.length ?? 0) ||
    debuggingIds.size !== (model.debugging?.length ?? 0) ||
    model.relationships.some(
      (relationship) =>
        !stepIds.has(relationship.sourceStepId) ||
        !stepIds.has(relationship.targetStepId),
    ) ||
    model.measurements?.some((measurement) => !stepIds.has(measurement.stepId)) ||
    model.debugging?.some(
      (record) =>
        !stepIds.has(record.stepId) ||
        model.steps.find((step) => step.id === record.stepId)?.type !== 'debug',
    )
  ) {
    throw new Error('Engineering Lab experiment contains invalid process data.');
  }
}

assertExperimentModels([engineeringLabExperiment]);
