import { motion } from 'framer-motion';

import { bootCursorMotion } from '../boot.motion';

type BootCursorProps = {
  reducedMotion: boolean;
};

/** Displays the ready-state cursor and suppresses its blink for reduced motion. */
export function BootCursor({ reducedMotion }: BootCursorProps) {
  return (
    <motion.span
      aria-hidden
      animate={reducedMotion ? undefined : bootCursorMotion.animate}
      className="text-terminal-green font-mono text-terminal"
      transition={bootCursorMotion.transition}
    >
      ▌
    </motion.span>
  );
}
