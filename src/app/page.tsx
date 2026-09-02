'use client';

import { useCallback, useState } from 'react';

import { BootSequence } from '@/features/boot';
import { ContactSection } from '@/features/contact';
import { EngineeringLab } from '@/features/engineering-lab';
import { Hero } from '@/features/hero';
import { MissionSection } from '@/features/mission';
import { PCBSection } from '@/features/pcb';
import { ProofSection } from '@/features/proof';
import { SystemOverview } from '@/features/system-overview';
import { Navigation } from '@/components/layout/navigation';
import { Footer } from '@/components';

/** Owns the application-level handoff from frozen Boot completion to the Hero feature. */
export default function Home() {
  const [isHeroActive, setIsHeroActive] = useState(false);
  const handleBootComplete = useCallback(() => setIsHeroActive(true), []);

  return (
    <>
      <Navigation ready={isHeroActive} />
      <main
        aria-hidden={!isHeroActive}
        id="main-content"
        inert={!isHeroActive}
        tabIndex={-1}
      >
        <Hero isActive={isHeroActive} />
        <PCBSection />
        <SystemOverview />
        <MissionSection />
        <EngineeringLab />
        <ProofSection />
        <ContactSection />
      </main>
      <Footer />
      <BootSequence onBootComplete={handleBootComplete} />
    </>
  );
}
