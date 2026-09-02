'use client';

import { useReducedMotion as useFramerReducedMotion } from 'framer-motion';

/** Reports whether boot presentation should use the reduced-motion timeline. */
export function useReducedMotion() {
  return useFramerReducedMotion() ?? false;
}
