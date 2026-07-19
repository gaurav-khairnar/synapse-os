import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const statusClassNames = {
  neutral: 'border-border bg-surface text-text-muted',
  success: 'border-success/40 bg-success/10 text-success',
  warning: 'border-warning/40 bg-warning/10 text-warning',
  error: 'border-error/40 bg-error/10 text-error',
  signal: 'border-signal/40 bg-signal/10 text-signal',
};

type StatusBadgeProps = ComponentPropsWithoutRef<'span'> & {
  status?: keyof typeof statusClassNames;
};

/** Communicates a concise non-interactive status. Use it when state should be readable without an action. */
export function StatusBadge({
  className,
  status = 'neutral',
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-layout-sm py-layout-xs font-sans text-label font-medium uppercase',
        createVariantClassName(status, statusClassNames),
        className,
      )}
      {...props}
    />
  );
}
