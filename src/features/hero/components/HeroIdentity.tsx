import { motion } from 'framer-motion';

import { TerminalText } from '@/components';

import { heroRevealMotion } from '../hero.motion';

type HeroIdentityProps = {
  engineerName: string;
  reveal: boolean;
};

/** States the engineer identity before the primary engineering statement. */
export function HeroIdentity({ engineerName, reveal }: HeroIdentityProps) {
  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      initial="hidden"
      variants={heroRevealMotion.identity}
    >
      <TerminalText className="text-text">{engineerName}</TerminalText>
    </motion.div>
  );
}
