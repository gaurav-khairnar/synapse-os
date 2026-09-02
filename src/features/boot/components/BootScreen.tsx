import type { PropsWithChildren } from 'react';

/** Establishes the stable, pure-black visual surface for the boot experience. */
export function BootScreen({ children }: PropsWithChildren) {
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-background">
      {children}
    </div>
  );
}
