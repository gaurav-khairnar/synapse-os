import type { PropsWithChildren } from 'react';

import { motion } from 'framer-motion';

import { bootOverlayMotion } from '../boot.motion';
import type { BootState } from '../boot.types';

type BootTransitionProps = PropsWithChildren<{
  state: BootState;
}>;

/** Fades the boot surface during the frozen Hero transition state. */
export function BootTransition({ children, state }: BootTransitionProps) {
  return (
    <motion.div
      animate={state === 'HeroTransition' ? 'exiting' : 'active'}
      className="fixed inset-0 z-modal bg-background"
      initial="active"
      variants={bootOverlayMotion}
    >
      {children}
    </motion.div>
  );
}
