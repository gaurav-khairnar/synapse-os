import type { TargetAndTransition, Transition, Variants } from 'framer-motion';

import {
  motionDurationTokens,
  motionEasingTokens,
  spacingTokens,
} from '@/constants/tokens';

function millisecondsToSeconds(duration: string) {
  return Number.parseInt(duration, 10) / 1000;
}

function cubicBezierToEasing(value: string): [number, number, number, number] {
  const values = value.match(/[\d.]+/g)?.map(Number);

  if (!values || values.length !== 4) {
    return [0.2, 0, 0, 1];
  }

  return [values[0], values[1], values[2], values[3]];
}

const mechanicalTransition: Transition = {
  duration: millisecondsToSeconds(motionDurationTokens.normal),
  ease: cubicBezierToEasing(motionEasingTokens.standard),
};

/** Framer Motion variants for mechanical boot UI transitions. */
export const bootMessageMotion: Variants = {
  hidden: { opacity: 0, y: spacingTokens['layout-xs'] },
  visible: { opacity: 1, y: 0, transition: mechanicalTransition },
};

/** Controls the overlay fade that reveals the future Hero surface. */
export const bootOverlayMotion: Variants = {
  active: { opacity: 1 },
  exiting: {
    opacity: 0,
    transition: {
      duration: millisecondsToSeconds(motionDurationTokens.cinematic),
      ease: cubicBezierToEasing(motionEasingTokens.standard),
    },
  },
};

/** Supplies restrained opacity values for the ready-state terminal cursor. */
export const bootCursorMotion: {
  animate: TargetAndTransition;
  transition: Transition;
} = {
  animate: { opacity: [1, 0, 1] },
  transition: {
    duration: millisecondsToSeconds(motionDurationTokens.signal),
    ease: 'linear',
    repeat: Number.POSITIVE_INFINITY,
  },
};
