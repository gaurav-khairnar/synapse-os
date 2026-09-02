import { SubHeading } from '@/components';

import type { Experiment } from '../engineering-lab.types';

type LabSemanticSummaryProps = {
  experiment: Experiment;
};

export function LabSemanticSummary({ experiment }: LabSemanticSummaryProps) {
  const stepsById = new Map(experiment.steps.map((step) => [step.id, step]));

  return (
    <aside
      aria-label="Process relationships"
      className="border-t border-border pt-layout-lg"
    >
      <SubHeading>Process relationships</SubHeading>
      <ul className="text-text-muted mt-layout-md space-y-layout-sm font-sans text-body">
        {experiment.relationships.map((relationship) => {
          const sourceStep = stepsById.get(relationship.sourceStepId);
          const targetStep = stepsById.get(relationship.targetStepId);

          if (!sourceStep || !targetStep) return null;

          return (
            <li key={relationship.id}>
              <span className="text-text">{sourceStep.title}</span>{' '}
              <span>
                {relationship.type === 'iterates' ? 'iterates to' : 'progresses to'}
              </span>{' '}
              <span className="text-text">{targetStep.title}</span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
