import { motion } from 'framer-motion';

import { pcbSignalTransition } from '../pcb.motion';
import type { PCBNode, PCBTrace as PCBTraceModel } from '../pcb.types';

type PCBTraceProps = {
  isActive: boolean;
  isVisible: boolean;
  source: PCBNode;
  trace: PCBTraceModel;
  target: PCBNode;
};

/** Renders one declared, directional conceptual relationship. */
export function PCBTrace({
  isActive,
  isVisible,
  source,
  target,
  trace,
}: PCBTraceProps) {
  const points = `${source.position.x},${source.position.y} ${target.position.x},${target.position.y}`;
  const isPower = trace.signalType === 'power';

  return (
    <motion.polyline
      animate={isVisible && isActive ? { opacity: [0.56, 1, 0.56] } : { opacity: 0.4 }}
      className={isPower ? 'text-pcb-copper' : 'text-accent'}
      fill="none"
      points={points}
      stroke="currentColor"
      strokeLinecap="square"
      strokeWidth={isActive ? 0.8 : 0.45}
      transition={pcbSignalTransition}
    />
  );
}
