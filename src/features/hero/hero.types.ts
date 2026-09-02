export type HeroAction = {
  href?: string;
  label: string;
};

/** Content remains local and replaceable until approved profile data is available. */
export type HeroContent = {
  coreDomains: readonly string[];
  currentDirection: string;
  engineerName: string;
  primaryCta: HeroAction;
  primaryEngineeringStatement: string;
  secondaryCta: HeroAction;
  statusLabel?: string;
  supportingStatement: string;
};

export type HeroProps = {
  content?: HeroContent;
  isActive: boolean;
};
