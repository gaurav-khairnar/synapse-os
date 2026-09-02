export type PCBNodeType =
  'communication' | 'mcu' | 'output' | 'power' | 'processing' | 'sensor';

export type PCBSignalType = 'control' | 'data' | 'input' | 'output' | 'power';

export type PCBNode = {
  description: string;
  id: string;
  label: string;
  position: { x: number; y: number };
  relatedNodeIds: readonly string[];
  signalPathIds: readonly string[];
  type: PCBNodeType;
};

export type PCBTrace = {
  direction: 'forward';
  fromNodeId: string;
  id: string;
  signalType: PCBSignalType;
  toNodeId: string;
};

export type PCBSystem = {
  nodes: readonly PCBNode[];
  primaryPathIds: readonly string[];
  semanticSummary: string;
  traces: readonly PCBTrace[];
};
