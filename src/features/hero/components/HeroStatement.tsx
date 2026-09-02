import { motion } from 'framer-motion';

import { Display } from '@/components';

import { heroRevealMotion } from '../hero.motion';

type HeroStatementProps = {
  statement: string;
  reveal: boolean;
};

/** Renders the Hero's sole primary heading. */
export function HeroStatement({ reveal, statement }: HeroStatementProps) {
  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      initial="hidden"
      variants={heroRevealMotion.statement}
    >
      <Display className="max-w-screen-lg">{statement}</Display>
    </motion.div>
  );
}
