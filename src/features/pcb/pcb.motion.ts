import { motionDurationTokens, motionEasingTokens } from '@/constants/tokens';

function millisecondsToSeconds(duration: string) {
  return Number.parseInt(duration, 10) / 1000;
}

function cubicBezierToEasing(value: string): [number, number, number, number] {
  const values = value.match(/[\d.]+/g)?.map(Number);

  if (!values || values.length !== 4) {
    return [0.2, 0, 0, 1];
  }

  return [values[0], values[1], values[2], values[3]];
}

/** Token-derived motion for one-time selected-path acknowledgement. */
export const pcbSignalTransition = {
  duration: millisecondsToSeconds(motionDurationTokens.signal),
  ease: cubicBezierToEasing(motionEasingTokens.standard),
};
