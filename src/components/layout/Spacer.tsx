import { createVariantClassName } from '@/lib/create-variant-class-name';
import { cn } from '@/lib/utils';

const spacerClassNames = {
  xs: 'h-layout-xs',
  sm: 'h-layout-sm',
  md: 'h-layout-md',
  lg: 'h-layout-lg',
  xl: 'h-layout-xl',
  '2xl': 'h-layout-2xl',
  '3xl': 'h-layout-3xl',
};

type SpacerProps = {
  className?: string;
  size?: keyof typeof spacerClassNames;
};

/** Inserts intentional token-based vertical space. Use it only when a Stack cannot express the required gap. */
export function Spacer({ className, size = 'md' }: SpacerProps) {
  return (
    <div
      aria-hidden
      className={cn(createVariantClassName(size, spacerClassNames), className)}
    />
  );
}
