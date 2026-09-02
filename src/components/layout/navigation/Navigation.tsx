'use client';

import { Container } from '@/components';
import { cn } from '@/lib/utils';

import { systemNavigationItems } from './navigation.constants';
import { NavigationBrand } from './components/NavigationBrand';
import { NavigationLinks } from './components/NavigationLinks';
import { NavigationStatus } from './components/NavigationStatus';
import { SkipLink } from './components/SkipLink';
import { useActiveSection } from './hooks/useActiveSection';
import type { NavigationProps } from './navigation.types';

/** Composes the application-level system control layer after Boot completion. */
export function Navigation({ ready }: NavigationProps) {
  const activeSectionId = useActiveSection(systemNavigationItems, ready);

  return (
    <nav
      aria-hidden={!ready}
      aria-label="System navigation"
      className={cn(
        'sticky top-0 z-overlay border-b border-border/70 bg-background/90 shadow-panel',
        !ready && 'pointer-events-none invisible',
      )}
      inert={!ready}
    >
      <SkipLink />
      <Container
        className="flex min-h-layout-2xl flex-wrap items-center gap-x-layout-lg gap-y-layout-sm py-layout-sm md:gap-x-layout-xl"
        size="content"
      >
        <NavigationBrand />
        <NavigationLinks
          activeSectionId={activeSectionId}
          items={systemNavigationItems}
        />
        {ready ? <NavigationStatus /> : null}
      </Container>
    </nav>
  );
}
