import { Container, Section } from '@/components';

import { ProofHeader } from './components/ProofHeader';
import { ProofItem } from './components/ProofItem';
import { workProofs } from './proof.constants';

/** Composes the static, evidence-first Proof section after Engineering Lab. */
export function ProofSection() {
  return (
    <Section aria-labelledby="proof-heading" id="proof">
      <Container size="content">
        <div className="space-y-layout-2xl">
          <ProofHeader />
          <div className="space-y-layout-xl">
            {workProofs.map((proof) => (
              <ProofItem key={proof.id} proof={proof} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
