import { motion } from 'framer-motion';

import { motionDurationTokens } from '@/constants/tokens';

type HeroBackgroundProps = {
  isActive: boolean;
  reducedMotion: boolean;
};

function millisecondsToSeconds(duration: string) {
  return Number.parseInt(duration, 10) / 1000;
}

/** Renders non-interactive control-console atmosphere behind the Hero content. */
export function HeroBackground({ isActive, reducedMotion }: HeroBackgroundProps) {
  const ambientTransition = {
    duration: reducedMotion ? 0 : millisecondsToSeconds(motionDurationTokens.cinematic),
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        animate={isActive ? { opacity: 1 } : { opacity: 0 }}
        className="absolute inset-0 bg-gradient-to-br from-background via-surface to-background"
        initial={{ opacity: 0 }}
        transition={ambientTransition}
      />
      <div className="absolute inset-layout-lg border border-border/60 md:inset-layout-2xl" />
      <div className="absolute left-0 top-1/4 h-px w-1/3 bg-border/70" />
      <div className="absolute right-0 top-2/3 h-px w-1/4 bg-border/70" />
      <div className="absolute bottom-0 left-1/4 h-1/3 w-px bg-border/70" />
      <div className="absolute right-1/4 top-0 h-1/4 w-px bg-border/70" />
      <motion.div
        animate={
          isActive && !reducedMotion
            ? { opacity: [0.24, 0.5, 0.24] }
            : { opacity: 0.24 }
        }
        className="absolute left-[33%] top-1/4 size-layout-sm rounded-full bg-signal shadow-signal"
        transition={{
          duration: millisecondsToSeconds(motionDurationTokens.signal),
        }}
      />
      <div className="absolute bottom-layout-lg right-layout-lg hidden h-layout-2xl w-layout-3xl border border-border/60 bg-panel/70 md:block" />
    </div>
  );
}
