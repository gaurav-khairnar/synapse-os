'use client';

import { useEffect } from 'react';

/** Connects the available boot skip action to the Escape keyboard shortcut. */
export function useBootSkip(isAvailable: boolean, onSkip: () => void) {
  useEffect(() => {
    if (!isAvailable) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAvailable, onSkip]);
}
