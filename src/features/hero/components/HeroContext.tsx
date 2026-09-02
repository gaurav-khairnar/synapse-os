import { motion } from 'framer-motion';

import { Body, Label } from '@/components';

import { heroRevealMotion } from '../hero.motion';

type HeroContextProps = {
  currentDirection: string;
  reveal: boolean;
  supportingStatement: string;
};

/** Supplies concise supporting context beneath the primary statement. */
export function HeroContext({
  currentDirection,
  reveal,
  supportingStatement,
}: HeroContextProps) {
  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      className="max-w-screen-sm space-y-layout-md"
      initial="hidden"
      variants={heroRevealMotion.context}
    >
      <Body variant="muted">{supportingStatement}</Body>
      <div className="border-l border-accent pl-layout-sm">
        <Label>{currentDirection}</Label>
      </div>
    </motion.div>
  );
}
