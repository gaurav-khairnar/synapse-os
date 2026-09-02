export type ArchitecturePosition = {
  x: number;
  y: number;
};

export type SystemDomain = {
  category: string;
  description: string;
  id: string;
  label: string;
  position: ArchitecturePosition;
  relatedDomainIds: readonly string[];
  relationshipIds: readonly string[];
};

export type SystemRelationship = {
  description: string;
  id: string;
  label: string;
  sourceDomainId: string;
  targetDomainId: string;
  type: 'supports' | 'connects' | 'enables' | 'informs';
};

export type SystemOverviewModel = {
  domains: readonly SystemDomain[];
  engineeringPhilosophy: string;
  relationships: readonly SystemRelationship[];
  currentDirection?: string;
};
