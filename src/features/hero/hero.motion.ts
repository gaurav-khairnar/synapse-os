import type { Transition, Variants } from 'framer-motion';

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

const standardTransition: Transition = {
  duration: millisecondsToSeconds(motionDurationTokens.normal),
  ease: cubicBezierToEasing(motionEasingTokens.standard),
};

const emphasisTransition: Transition = {
  duration: millisecondsToSeconds(motionDurationTokens.slow),
  ease: cubicBezierToEasing(motionEasingTokens.emphasized),
};

/** Hero reveal stages preserve the frozen information hierarchy without new timing values. */
export const heroRevealMotion = {
  actions: {
    hidden: { opacity: 0, y: spacingTokens['layout-xs'] },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ...standardTransition,
        delay: millisecondsToSeconds(motionDurationTokens.slow),
      },
    },
  },
  context: {
    hidden: { opacity: 0, y: spacingTokens['layout-xs'] },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ...standardTransition,
        delay: millisecondsToSeconds(motionDurationTokens.normal),
      },
    },
  },
  identity: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: standardTransition },
  },
  statement: {
    hidden: { opacity: 0, y: spacingTokens['layout-sm'] },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ...emphasisTransition,
        delay: millisecondsToSeconds(motionDurationTokens.fast),
      },
    },
  },
  status: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        ...standardTransition,
        delay: millisecondsToSeconds(motionDurationTokens.cinematic),
      },
    },
  },
} satisfies Record<string, Variants>;
