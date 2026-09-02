import { Body, Heading, Label } from '@/components';

/** Introduces Proof without making an unsupported client-specific claim. */
export function ProofHeader() {
  return (
    <header className="max-w-2xl space-y-layout-sm">
      <Label>PROOF</Label>
      <Heading id="proof-heading">Proof</Heading>
      <Body variant="muted">Engineering evidence, kept in context.</Body>
    </header>
  );
}
