import type { ComponentPropsWithoutRef } from 'react';

import { createVariantClassName } from '@/lib/create-variant-class-name';
import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

const buttonVariantClassNames = {
  primary: 'bg-accent text-background hover:bg-glow',
  secondary: 'border border-border bg-surface text-text hover:bg-surface-alt',
  ghost: 'text-text hover:bg-surface-alt',
};

const buttonSizeClassNames = {
  sm: 'min-h-layout-xl px-layout-sm text-label',
  md: 'min-h-layout-2xl px-layout-md text-body',
};

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  size?: keyof typeof buttonSizeClassNames;
  variant?: keyof typeof buttonVariantClassNames;
};

/** Provides an accessible native button with semantic variants. Use it for actions that remain within the current context. */
export function Button({
  className,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md font-medium disabled:pointer-events-none disabled:opacity-disabled',
        focusRingClassName,
        createVariantClassName(variant, buttonVariantClassNames),
        createVariantClassName(size, buttonSizeClassNames),
        className,
      )}
      type={type}
      {...props}
    />
  );
}
