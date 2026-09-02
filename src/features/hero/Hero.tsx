'use client';

import { useReducedMotion } from 'framer-motion';

import { heroPlaceholderContent } from './hero.constants';
import { HeroActions } from './components/HeroActions';
import { HeroBackground } from './components/HeroBackground';
import { HeroCanvas } from './components/HeroCanvas';
import { HeroContext } from './components/HeroContext';
import { HeroDomains } from './components/HeroDomains';
import { HeroIdentity } from './components/HeroIdentity';
import { HeroScrollCue } from './components/HeroScrollCue';
import { HeroStatement } from './components/HeroStatement';
import { HeroStatus } from './components/HeroStatus';
import type { HeroProps } from './hero.types';

/** Composes the feature-local Hero after the application receives Boot completion. */
export function Hero({ content = heroPlaceholderContent, isActive }: HeroProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const reveal = isActive || reducedMotion;

  return (
    <section
      aria-hidden={!isActive}
      className="relative isolate min-h-dvh overflow-hidden"
      id="hero"
      inert={!isActive}
    >
      <HeroBackground isActive={isActive} reducedMotion={reducedMotion} />
      <HeroCanvas>
        <div className="flex flex-col gap-layout-xl">
          <HeroIdentity engineerName={content.engineerName} reveal={reveal} />
          <HeroStatement
            reveal={reveal}
            statement={content.primaryEngineeringStatement}
          />
          <HeroContext
            currentDirection={content.currentDirection}
            reveal={reveal}
            supportingStatement={content.supportingStatement}
          />
          <HeroDomains domains={content.coreDomains} reveal={reveal} />
          <HeroActions
            primaryAction={content.primaryCta}
            reveal={reveal}
            secondaryAction={content.secondaryCta}
          />
          <HeroStatus label={content.statusLabel} reveal={reveal} />
          <HeroScrollCue />
        </div>
      </HeroCanvas>
    </section>
  );
}
