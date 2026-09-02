import { Heading, Label } from '@/components';

type MissionStatementProps = {
  statement: string;
};

/** Renders the Mission's dominant approved statement. */
export function MissionStatement({ statement }: MissionStatementProps) {
  return (
    <div className="max-w-screen-md space-y-layout-sm">
      <Label>Mission direction</Label>
      <Heading id="mission-heading">{statement}</Heading>
    </div>
  );
}
