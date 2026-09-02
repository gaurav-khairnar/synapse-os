import { cn } from '@/lib/utils';

import type { PCBNode as PCBNodeModel } from '../pcb.types';

type PCBNodeProps = {
  isFocused: boolean;
  isSelected: boolean;
  node: PCBNodeModel;
  onBlur: () => void;
  onFocus: () => void;
  onSelect: () => void;
};

/** Native node control layered over the SVG for pointer, touch, and keyboard access. */
export function PCBNode({
  isFocused,
  isSelected,
  node,
  onBlur,
  onFocus,
  onSelect,
}: PCBNodeProps) {
  return (
    <button
      aria-pressed={isSelected}
      className={cn(
        'absolute min-h-layout-2xl -translate-x-1/2 -translate-y-1/2 border bg-panel px-layout-sm font-mono text-code text-text transition-colors',
        isSelected
          ? 'border-accent text-accent shadow-accent'
          : 'border-border hover:border-signal',
        isFocused && 'ring-2 ring-accent ring-offset-2 ring-offset-background',
      )}
      onBlur={onBlur}
      onClick={onSelect}
      onFocus={onFocus}
      style={{ left: `${node.position.x}%`, top: `${node.position.y}%` }}
      type="button"
    >
      {node.label}
    </button>
  );
}
