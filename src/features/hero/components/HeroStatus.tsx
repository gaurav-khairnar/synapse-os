import { motion } from 'framer-motion';

import { SignalDot, StatusBadge } from '@/components';

import { heroRevealMotion } from '../hero.motion';

type HeroStatusProps = {
  label?: string;
  reveal: boolean;
};

/** Renders optional factual status without live-region behavior. */
export function HeroStatus({ label, reveal }: HeroStatusProps) {
  if (!label) {
    return null;
  }

  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      initial="hidden"
      variants={heroRevealMotion.status}
    >
      <StatusBadge status="signal">
        <SignalDot className="mr-layout-xs" size="sm" tone="signal" />
        {label}
      </StatusBadge>
    </motion.div>
  );
}
