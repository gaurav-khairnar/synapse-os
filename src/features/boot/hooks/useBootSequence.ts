'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { BootOrchestrator } from '../state/BootOrchestrator';
import type { BootSnapshot } from '../boot.types';

const idleSnapshot: BootSnapshot = {
  isSkipAvailable: false,
  message: null,
  showIndicator: false,
  state: 'Idle',
};

/** Bridges the BootOrchestrator snapshot stream into the React component lifecycle. */
export function useBootSequence(reducedMotion: boolean, onComplete: () => void) {
  const completionCallbackRef = useRef(onComplete);
  const orchestratorRef = useRef<BootOrchestrator | null>(null);
  const [snapshot, setSnapshot] = useState<BootSnapshot>(idleSnapshot);

  useEffect(() => {
    completionCallbackRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const orchestrator = new BootOrchestrator({
      onComplete: () => completionCallbackRef.current(),
      reducedMotion,
    });
    const unsubscribe = orchestrator.subscribe(setSnapshot);

    orchestratorRef.current = orchestrator;
    orchestrator.start();

    return () => {
      unsubscribe();
      orchestrator.stop();
      orchestratorRef.current = null;
    };
  }, [reducedMotion]);

  const skip = useCallback(() => orchestratorRef.current?.skip(), []);

  return { skip, snapshot };
}
