import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/lib/utils';

type DividerProps = ComponentPropsWithoutRef<'hr'>;

/** Separates related content groups with a semantic horizontal rule. */
export function Divider({ className, ...props }: DividerProps) {
  return <hr className={cn('border-border', className)} {...props} />;
}
