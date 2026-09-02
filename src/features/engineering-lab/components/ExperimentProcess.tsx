import { Body, SubHeading } from '@/components';

import type { Experiment } from '../engineering-lab.types';

type ExperimentProcessProps = {
  experiment: Experiment;
};

export function ExperimentProcess({ experiment }: ExperimentProcessProps) {
  const stepIndexes = new Map(experiment.steps.map((step, index) => [step.id, index]));

  return (
    <div className="relative">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        preserveAspectRatio="none"
        viewBox={`0 0 100 ${experiment.steps.length * 100}`}
      >
        {experiment.relationships.map((relationship) => {
          const sourceIndex = stepIndexes.get(relationship.sourceStepId);
          const targetIndex = stepIndexes.get(relationship.targetStepId);

          if (sourceIndex === undefined || targetIndex === undefined) return null;

          const sourceY = sourceIndex * 100 + 72;
          const targetY = targetIndex * 100 + 28;
          const isIteration = relationship.type === 'iterates';
          const path = isIteration
            ? `M 52 ${sourceY} C 92 ${sourceY}, 92 ${targetY}, 52 ${targetY}`
            : `M 50 ${sourceY} L 50 ${targetY}`;

          return (
            <path
              d={path}
              fill="none"
              key={relationship.id}
              stroke="hsl(var(--color-signal) / 0.7)"
              strokeDasharray={isIteration ? '2 3' : undefined}
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>

      <ol className="relative space-y-layout-md md:space-y-0">
        {experiment.steps.map((step, index) => (
          <li
            className="relative flex min-h-24 items-start gap-layout-md border-l border-border pl-layout-lg md:min-h-24 md:border-l-0 md:pl-0"
            key={step.id}
          >
            <div className="relative z-10 max-w-xl border border-border bg-surface/90 px-layout-md py-layout-sm md:mx-auto md:w-3/4">
              <SubHeading className="text-accent">{step.title}</SubHeading>
              <Body className="mt-layout-xs" variant="muted">
                {step.description}
              </Body>
              <span className="sr-only">Process step {index + 1}.</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
