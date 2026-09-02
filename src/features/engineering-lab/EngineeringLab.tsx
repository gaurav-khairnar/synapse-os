import { Body, Container, Section, SubHeading } from '@/components';

import { ExperimentProcess } from './components/ExperimentProcess';
import { LabHeader } from './components/LabHeader';
import { LabSemanticSummary } from './components/LabSemanticSummary';
import { engineeringLabExperiment } from './engineering-lab.constants';

/** Renders the static, data-driven Engineering Lab process. */
export function EngineeringLab() {
  const experiment = engineeringLabExperiment;

  return (
    <Section aria-labelledby="engineering-lab-heading" id="engineering-lab">
      <Container size="content">
        <div className="space-y-layout-2xl">
          <LabHeader />
          <article aria-labelledby="experiment-heading" className="space-y-layout-xl">
            <header className="max-w-2xl space-y-layout-xs">
              <SubHeading id="experiment-heading">{experiment.title}</SubHeading>
              <Body variant="muted">{experiment.problem}</Body>
            </header>
            <ExperimentProcess experiment={experiment} />
            <LabSemanticSummary experiment={experiment} />
          </article>
        </div>
      </Container>
    </Section>
  );
}
