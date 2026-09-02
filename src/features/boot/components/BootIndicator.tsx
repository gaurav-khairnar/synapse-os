import { motion } from 'framer-motion';

import { bootMessageMotion } from '../boot.motion';

type BootIndicatorProps = {
  isVisible: boolean;
};

/** Renders the steady bottom-left power signal once the system is powered. */
export function BootIndicator({ isVisible }: BootIndicatorProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <motion.span
      aria-label="Power active"
      className="absolute bottom-layout-lg left-layout-lg block size-layout-xs rounded-full bg-signal shadow-[0_0_16px_hsl(var(--color-signal)_/_0.45)]"
      initial="hidden"
      variants={bootMessageMotion}
      animate="visible"
    />
  );
}
