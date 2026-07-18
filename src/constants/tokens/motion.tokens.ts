export const motionDurationTokens = {
  fast: '120ms',
  normal: '200ms',
  slow: '360ms',
  cinematic: '700ms',
  boot: '900ms',
  signal: '480ms',
  hover: '160ms',
  pageTransition: '520ms',
} as const;

export const motionEasingTokens = {
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  emphasized: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;
