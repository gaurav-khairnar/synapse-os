import type { PropsWithChildren } from 'react';

import { Container } from '@/components';

type HeroCanvasProps = PropsWithChildren;

/** Establishes the Hero viewport, content field, and foreground stacking context. */
export function HeroCanvas({ children }: HeroCanvasProps) {
  return (
    <Container
      className="relative z-content flex min-h-dvh items-center py-layout-3xl"
      size="wide"
    >
      <div className="w-full max-w-screen-xl">{children}</div>
    </Container>
  );
}
