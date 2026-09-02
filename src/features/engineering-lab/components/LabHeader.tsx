import { Body, Heading, Label } from '@/components';

export function LabHeader() {
  return (
    <header className="max-w-2xl space-y-layout-sm">
      <Label>ENGINEERING LAB</Label>
      <Heading id="engineering-lab-heading">Engineering Lab</Heading>
      <Body variant="muted">A repeatable engineering process.</Body>
    </header>
  );
}
