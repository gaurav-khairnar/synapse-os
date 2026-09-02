import { motion } from 'framer-motion';

import { Button } from '@/components';
import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

import { heroRevealMotion } from '../hero.motion';
import type { HeroAction } from '../hero.types';

type HeroActionsProps = {
  primaryAction: HeroAction;
  reveal: boolean;
  secondaryAction: HeroAction;
};

const linkClassNames = {
  primary: 'bg-accent text-background hover:bg-glow',
  secondary: 'border border-border bg-surface text-text hover:bg-surface-alt',
};

function HeroActionControl({
  action,
  variant,
}: {
  action: HeroAction;
  variant: keyof typeof linkClassNames;
}) {
  if (!action.href) {
    return (
      <Button disabled size="md" variant={variant}>
        {action.label}
      </Button>
    );
  }

  return (
    <a
      className={cn(
        'inline-flex min-h-layout-2xl items-center justify-center rounded-md px-layout-md text-body font-medium',
        focusRingClassName,
        linkClassNames[variant],
      )}
      href={action.href}
    >
      {action.label}
    </a>
  );
}

/** Presents native CTA controls once approved destinations are supplied. */
export function HeroActions({
  primaryAction,
  reveal,
  secondaryAction,
}: HeroActionsProps) {
  return (
    <motion.div
      animate={reveal ? 'visible' : 'hidden'}
      className="flex flex-col gap-layout-sm sm:flex-row"
      initial="hidden"
      variants={heroRevealMotion.actions}
    >
      <HeroActionControl action={primaryAction} variant="primary" />
      <HeroActionControl action={secondaryAction} variant="secondary" />
    </motion.div>
  );
}
