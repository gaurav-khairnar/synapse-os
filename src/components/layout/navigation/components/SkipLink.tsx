import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

/** Provides the keyboard-first native anchor to the primary content landmark. */
export function SkipLink() {
  return (
    <a
      className={cn(
        'sr-only rounded-md bg-accent px-layout-md py-layout-sm text-body font-medium text-background focus:not-sr-only focus:absolute focus:left-layout-lg focus:top-layout-lg focus:z-toast',
        focusRingClassName,
      )}
      href="#main-content"
    >
      Skip to main content
    </a>
  );
}
