import { motion } from 'framer-motion';

import { bootMessageMotion } from '../boot.motion';

type BootMessageProps = {
  message: string;
  isReady: boolean;
};

/** Renders the current firmware message with a restrained mechanical entrance. */
export function BootMessage({ isReady, message }: BootMessageProps) {
  return (
    <motion.p
      className={
        isReady
          ? 'font-display text-display-section font-medium tracking-[-0.035em] text-text'
          : 'text-terminal-green font-mono text-terminal'
      }
      initial="hidden"
      variants={bootMessageMotion}
      animate="visible"
    >
      {message}
    </motion.p>
  );
}
