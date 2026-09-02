import { PCBBoard } from './PCBBoard';
import { PCBNode } from './PCBNode';
import { PCBTrace } from './PCBTrace';
import { focusRingClassName } from '@/lib/focus-ring';
import { cn } from '@/lib/utils';
import type { PCBSystem } from '../pcb.types';

type PCBCanvasProps = {
  activePathIds: readonly string[];
  focusedNodeId: string | null;
  isVisible: boolean;
  onFocusNode: (nodeId: string | null) => void;
  onSelectNode: (nodeId: string) => void;
  selectedNodeId: string | null;
  system: PCBSystem;
};

/** Composes the SVG board with native controls that provide its interaction layer. */
export function PCBCanvas({
  activePathIds,
  focusedNodeId,
  isVisible,
  onFocusNode,
  onSelectNode,
  selectedNodeId,
  system,
}: PCBCanvasProps) {
  const nodesById = new Map(system.nodes.map((node) => [node.id, node]));

  return (
    <>
      <div className="relative hidden aspect-[5/3] w-full rounded-lg border border-border bg-surface p-layout-sm md:block">
        <svg aria-hidden="true" className="size-full" viewBox="0 0 100 100">
          <PCBBoard />
          {system.traces.map((trace) => {
            const source = nodesById.get(trace.fromNodeId);
            const target = nodesById.get(trace.toNodeId);

            if (!source || !target) {
              return null;
            }

            return (
              <PCBTrace
                isActive={activePathIds.includes(trace.id)}
                isVisible={isVisible}
                key={trace.id}
                source={source}
                target={target}
                trace={trace}
              />
            );
          })}
        </svg>
        {system.nodes.map((node) => (
          <PCBNode
            isFocused={focusedNodeId === node.id}
            isSelected={selectedNodeId === node.id}
            key={node.id}
            node={node}
            onBlur={() => onFocusNode(null)}
            onFocus={() => onFocusNode(node.id)}
            onSelect={() => onSelectNode(node.id)}
          />
        ))}
      </div>
      <ol className="space-y-layout-sm md:hidden">
        {system.nodes.map((node, index) => (
          <li className="flex flex-col gap-layout-sm" key={node.id}>
            <button
              aria-pressed={selectedNodeId === node.id}
              className={cn(
                'min-h-layout-2xl border bg-panel px-layout-md py-layout-sm text-left font-mono text-code text-text',
                focusRingClassName,
                selectedNodeId === node.id
                  ? 'border-accent text-accent'
                  : 'border-border',
              )}
              onBlur={() => onFocusNode(null)}
              onFocus={() => onFocusNode(node.id)}
              onClick={() => onSelectNode(node.id)}
              type="button"
            >
              {node.label}
            </button>
            {index < system.nodes.length - 1 ? (
              <span aria-hidden="true" className="text-center text-signal">
                ↓
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}
