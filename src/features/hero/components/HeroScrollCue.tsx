import { Caption } from '@/components';

/** Provides a quiet, non-interactive indication that more document content follows. */
export function HeroScrollCue() {
  return (
    <Caption aria-hidden="true" className="text-label">
      ↓
    </Caption>
  );
}
