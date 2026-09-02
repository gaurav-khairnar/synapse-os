'use client';

import { useCallback, useMemo, useState } from 'react';

import type { PCBSystem } from '../pcb.types';

/** Owns local node selection and the corresponding declared path relationships. */
export function usePCBInteraction(system: PCBSystem) {
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const selectedNode = useMemo(
    () => system.nodes.find((node) => node.id === selectedNodeId) ?? null,
    [selectedNodeId, system.nodes],
  );
  const activePathIds = selectedNode?.signalPathIds ?? system.primaryPathIds;

  const selectNode = useCallback((nodeId: string) => {
    setSelectedNodeId((currentNodeId) => (currentNodeId === nodeId ? null : nodeId));
  }, []);
  const clearSelection = useCallback(() => setSelectedNodeId(null), []);
  const focusNode = useCallback(
    (nodeId: string | null) => setFocusedNodeId(nodeId),
    [],
  );

  return {
    activePathIds,
    clearSelection,
    focusedNodeId,
    focusNode,
    selectNode,
    selectedNode,
    selectedNodeId,
  };
}
