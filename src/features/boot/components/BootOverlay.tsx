import { Button } from '@/components';

import { BootCursor } from './BootCursor';
import { BootIndicator } from './BootIndicator';
import { BootScreen } from './BootScreen';
import { BootTimeline } from './BootTimeline';
import { BootTransition } from './BootTransition';
import type { BootSnapshot } from '../boot.types';

type BootOverlayProps = {
  onSkip: () => void;
  reducedMotion: boolean;
  snapshot: BootSnapshot;
};

/** Composes presentational boot elements from the orchestrator-owned snapshot. */
export function BootOverlay({ onSkip, reducedMotion, snapshot }: BootOverlayProps) {
  const isReady = snapshot.state === 'Ready';

  return (
    <BootTransition state={snapshot.state}>
      <section aria-label="SYNAPSE OS firmware boot sequence" className="min-h-dvh">
        <BootScreen>
          <BootIndicator isVisible={snapshot.showIndicator} />
          <div className="flex min-h-dvh items-center px-layout-lg md:px-layout-2xl">
            <div className="flex w-full max-w-screen-md flex-col gap-layout-sm">
              <BootTimeline isReady={isReady} message={snapshot.message} />
              {isReady ? <BootCursor reducedMotion={reducedMotion} /> : null}
            </div>
          </div>
          {snapshot.isSkipAvailable ? (
            <div className="absolute bottom-layout-lg right-layout-lg">
              <Button
                aria-label="Skip boot sequence"
                size="sm"
                variant="ghost"
                onClick={onSkip}
              >
                Skip Boot
              </Button>
            </div>
          ) : null}
        </BootScreen>
      </section>
    </BootTransition>
  );
}
