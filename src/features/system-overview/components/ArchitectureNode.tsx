import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';

import type { SystemDomain } from '../system-overview.types';

type ArchitectureNodeProps = {
  isFocused: boolean;
  layout?: 'linear' | 'overlay';
  isRelated: boolean;
  isSelected: boolean;
  node: SystemDomain;
  onBlur: () => void;
  onFocus: () => void;
  onSelect: () => void;
};

/** Provides one native, focusable domain control over the visual topology. */
export function ArchitectureNode({
  isFocused,
  isRelated,
  isSelected,
  layout = 'overlay',
  node,
  onBlur,
  onFocus,
  onSelect,
}: ArchitectureNodeProps) {
  return (
    <button
      {...(isSelected ? { 'aria-pressed': true } : {})}
      className={cn(
        'min-h-layout-2xl border bg-panel px-layout-sm font-mono text-code text-text transition-colors motion-reduce:transition-none',
        layout === 'overlay'
          ? 'absolute -translate-x-1/2 -translate-y-1/2'
          : 'w-full text-left',
        isSelected
          ? 'border-accent text-accent shadow-accent'
          : isRelated
            ? 'border-signal text-text'
            : 'border-border hover:border-signal',
        isFocused && 'ring-2 ring-accent ring-offset-2 ring-offset-background',
        focusRingClassName,
      )}
      onBlur={onBlur}
      onClick={onSelect}
      onFocus={onFocus}
      style={
        layout === 'overlay'
          ? { left: `${node.position.x}%`, top: `${node.position.y}%` }
          : undefined
      }
      type="button"
    >
      {node.label}
    </button>
  );
}
