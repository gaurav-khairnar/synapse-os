import { bootSkipDelay, bootTimeline } from '../boot.constants';
import type { BootSnapshot, BootTimelineStage } from '../boot.types';

type BootOrchestratorOptions = {
  onComplete: () => void;
  reducedMotion: boolean;
};

type BootSnapshotListener = (snapshot: BootSnapshot) => void;

const initialSnapshot: BootSnapshot = {
  isSkipAvailable: false,
  message: null,
  showIndicator: false,
  state: 'Idle',
};

/** Owns all boot progression, timing, skip handling, and safe completion behavior. */
export class BootOrchestrator {
  private hasCompleted = false;
  private isRunning = false;
  private readonly listeners = new Set<BootSnapshotListener>();
  private snapshot: BootSnapshot = initialSnapshot;
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  public constructor(private readonly options: BootOrchestratorOptions) {}

  /** Begins the configured timeline and notifies subscribed presentation layers. */
  public start() {
    if (this.isRunning || this.hasCompleted) {
      return;
    }

    this.isRunning = true;
    this.runStage(0);
    this.schedule(() => this.update({ isSkipAvailable: true }), bootSkipDelay);
  }

  /** Requests the configured transition only once skipping has become available. */
  public skip() {
    if (!this.snapshot.isSkipAvailable || this.hasCompleted) {
      return;
    }

    this.clearTimers();
    this.beginHeroTransition();
  }

  /** Stops pending timers when the React owner unmounts. */
  public stop() {
    this.clearTimers();
    this.isRunning = false;
  }

  /** Subscribes a presentation owner to immutable boot snapshots. */
  public subscribe(listener: BootSnapshotListener) {
    this.listeners.add(listener);
    listener(this.snapshot);

    return () => this.listeners.delete(listener);
  }

  private beginHeroTransition() {
    const transitionStage = bootTimeline.at(-1);

    if (!transitionStage) {
      this.complete();
      return;
    }

    this.update({
      isSkipAvailable: false,
      message: null,
      showIndicator: false,
      state: 'HeroTransition',
    });
    this.schedule(() => this.complete(), this.getDuration(transitionStage));
  }

  private complete() {
    if (this.hasCompleted) {
      return;
    }

    this.hasCompleted = true;
    this.isRunning = false;
    this.clearTimers();
    this.update({
      isSkipAvailable: false,
      message: null,
      showIndicator: false,
      state: 'Completed',
    });

    try {
      this.options.onComplete();
    } catch {
      // A consumer callback must never trap a visitor on the boot surface.
    }
  }

  private getDuration(stage: BootTimelineStage) {
    return stage.duration[this.options.reducedMotion ? 'reducedMotion' : 'standard'];
  }

  private getMessageDelay(stage: BootTimelineStage) {
    if (!stage.messageDelay) {
      return 0;
    }

    return stage.messageDelay[
      this.options.reducedMotion ? 'reducedMotion' : 'standard'
    ];
  }

  private runStage(stageIndex: number) {
    try {
      const stage = bootTimeline[stageIndex];

      if (!stage) {
        this.complete();
        return;
      }

      if (stage.state === 'HeroTransition') {
        this.beginHeroTransition();
        return;
      }

      this.update({
        isSkipAvailable: this.snapshot.isSkipAvailable,
        message: null,
        showIndicator: stage.showIndicator,
        state: stage.state,
      });
      this.scheduleMessages(stage);
      this.schedule(() => this.runStage(stageIndex + 1), this.getDuration(stage));
    } catch {
      this.complete();
    }
  }

  private schedule(callback: () => void, delay: number) {
    const timer = setTimeout(() => {
      this.timers.delete(timer);
      callback();
    }, delay);

    this.timers.add(timer);
  }

  private scheduleMessages(stage: BootTimelineStage) {
    if (stage.messages.length === 0) {
      return;
    }

    const messageDelay = this.getMessageDelay(stage);
    const messageInterval =
      (this.getDuration(stage) - messageDelay) / stage.messages.length;

    stage.messages.forEach((message, index) => {
      this.schedule(
        () => this.update({ message }),
        messageDelay + messageInterval * index,
      );
    });
  }

  private clearTimers() {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers.clear();
  }

  private update(snapshot: Partial<BootSnapshot>) {
    this.snapshot = { ...this.snapshot, ...snapshot };
    this.listeners.forEach((listener) => listener(this.snapshot));
  }
}
