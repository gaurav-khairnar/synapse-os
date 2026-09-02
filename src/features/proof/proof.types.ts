export type ProofStatus = 'completed' | 'ongoing' | 'archived';

export type ProofEvidenceType =
  'image' | 'diagram' | 'measurement' | 'code' | 'document' | 'link';

export type EngineeringDecision = {
  id: string;
  decision: string;
  rationale: string;
  tradeOff?: {
    alternatives: readonly string[];
    chosen: string;
    reason: string;
  };
};

export type ProofEvidence = {
  id: string;
  type: ProofEvidenceType;
  label: string;
  description?: string;
  source?: string;
  alt?: string;
};

export type WorkProof = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  approach: string;
  implementation?: string;
  decisions: readonly EngineeringDecision[];
  evidence?: readonly ProofEvidence[];
  outcome?: string;
  domain?: string;
  status?: ProofStatus;
};
