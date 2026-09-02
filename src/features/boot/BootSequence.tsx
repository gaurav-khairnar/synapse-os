'use client';

import { BootOverlay } from './components/BootOverlay';
import { useBootSequence } from './hooks/useBootSequence';
import { useBootSkip } from './hooks/useBootSkip';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { BootSequenceProps } from './boot.types';

/** Runs the isolated firmware boot feature and exposes completion to its future owner. */
export function BootSequence({ onBootComplete = () => undefined }: BootSequenceProps) {
  const reducedMotion = useReducedMotion();
  const { skip, snapshot } = useBootSequence(reducedMotion, onBootComplete);

  useBootSkip(snapshot.isSkipAvailable, skip);

  if (snapshot.state === 'Completed') {
    return null;
  }

  return (
    <BootOverlay onSkip={skip} reducedMotion={reducedMotion} snapshot={snapshot} />
  );
}
