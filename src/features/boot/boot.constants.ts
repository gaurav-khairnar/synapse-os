import type { BootTimelineStage } from './boot.types';

/** Defines the frozen, data-driven boot timeline and its reduced-motion timings. */
export const bootTimeline: readonly BootTimelineStage[] = [
  {
    state: 'Idle',
    duration: { standard: 300, reducedMotion: 100 },
    messages: [],
    showIndicator: false,
  },
  {
    state: 'PowerOn',
    duration: { standard: 1160, reducedMotion: 320 },
    messageDelay: { standard: 400, reducedMotion: 120 },
    messages: ['Power rail stabilized', 'Voltage regulation nominal'],
    showIndicator: true,
  },
  {
    state: 'FirmwareValidation',
    duration: { standard: 1140, reducedMotion: 300 },
    messages: [
      'Verifying firmware integrity',
      'Secure boot enabled',
      'Hardware signature verified',
    ],
    showIndicator: true,
  },
  {
    state: 'HardwareInitialization',
    duration: { standard: 1900, reducedMotion: 500 },
    messages: [
      'Memory controller online',
      'PCIe bus detected',
      'Sensor interface initialized',
      'Signal matrix synchronized',
      'Communication channels ready',
    ],
    showIndicator: true,
  },
  {
    state: 'RuntimeInitialization',
    duration: { standard: 1900, reducedMotion: 500 },
    messages: [
      'Loading neural runtime',
      'Initializing inference engine',
      'Allocating runtime memory',
      'Loading decision graph',
      'Synchronizing execution context',
    ],
    showIndicator: true,
  },
  {
    state: 'SystemServices',
    duration: { standard: 1520, reducedMotion: 400 },
    messages: [
      'Diagnostics service ready',
      'Rendering pipeline ready',
      'Interaction layer online',
      'System health nominal',
    ],
    showIndicator: true,
  },
  {
    state: 'Ready',
    duration: { standard: 800, reducedMotion: 500 },
    messages: ['SYNAPSE OS READY'],
    showIndicator: true,
  },
  {
    state: 'HeroTransition',
    duration: { standard: 300, reducedMotion: 100 },
    messages: [],
    showIndicator: false,
  },
];

/** Delays skip affordance visibility to preserve the initial firmware experience. */
export const bootSkipDelay = 2000;
