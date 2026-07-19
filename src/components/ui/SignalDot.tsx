import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const signalClassNames = {
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  signal: 'bg-signal',
};

const sizeClassNames = {
  sm: 'size-layout-xs',
  md: 'size-layout-sm',
};

type SignalDotProps = {
  className?: string;
  label?: string;
  size?: keyof typeof sizeClassNames;
  tone?: keyof typeof signalClassNames;
};

/** Represents a compact status signal with optional accessible text. Use it beside concise state metadata. */
export function SignalDot({
  className,
  label,
  size = 'sm',
  tone = 'signal',
}: SignalDotProps) {
  return (
    <span
      aria-hidden={label === undefined}
      aria-label={label}
      className={cn(
        'inline-block rounded-full',
        createVariantClassName(size, sizeClassNames),
        createVariantClassName(tone, signalClassNames),
        className,
      )}
    />
  );
}
