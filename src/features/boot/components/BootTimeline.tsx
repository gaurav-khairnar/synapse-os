import { AnimatePresence } from 'framer-motion';

import { BootMessage } from './BootMessage';

type BootTimelineProps = {
  isReady: boolean;
  message: string | null;
};

/** Announces and displays the latest deliberate firmware message without terminal spam. */
export function BootTimeline({ isReady, message }: BootTimelineProps) {
  return (
    <div aria-atomic="true" aria-live="polite" className="min-h-layout-3xl">
      <AnimatePresence mode="wait">
        {message ? (
          <BootMessage key={message} isReady={isReady} message={message} />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
