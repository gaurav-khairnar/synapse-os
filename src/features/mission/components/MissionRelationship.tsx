import type { MissionRelationship as MissionRelationshipModel } from '../mission.types';

type MissionRelationshipProps = {
  endX: number;
  relationship: MissionRelationshipModel;
  startX: number;
};

/** Renders one declared decorative directional trajectory relationship. */
export function MissionRelationship({
  endX,
  relationship,
  startX,
}: MissionRelationshipProps) {
  return (
    <line
      className="stroke-border"
      data-relationship={relationship.id}
      markerEnd="url(#mission-trajectory-arrow)"
      strokeWidth="0.75"
      x1={startX}
      x2={endX}
      y1="50"
      y2="50"
    />
  );
}
