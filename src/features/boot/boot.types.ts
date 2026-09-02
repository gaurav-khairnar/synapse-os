/** The frozen boot states from the Firmware Boot Experience specification. */
export type BootState =
  | 'Idle'
  | 'PowerOn'
  | 'FirmwareValidation'
  | 'HardwareInitialization'
  | 'RuntimeInitialization'
  | 'SystemServices'
  | 'Ready'
  | 'HeroTransition'
  | 'Completed';

export type BootTiming = {
  reducedMotion: number;
  standard: number;
};

export type BootTimelineStage = {
  duration: BootTiming;
  messageDelay?: BootTiming;
  messages: readonly string[];
  showIndicator: boolean;
  state: BootState;
};

export type BootSnapshot = {
  isSkipAvailable: boolean;
  message: string | null;
  showIndicator: boolean;
  state: BootState;
};

export type BootAudioCue = 'confirmation' | 'powerRelay' | 'startupHum';

export type BootSequenceProps = {
  onBootComplete?: () => void;
};
