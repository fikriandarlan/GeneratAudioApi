import { calculateBinauralFrequencies } from '../utils/audioMath';

export class BinauralSynth {
  private context: AudioContext;
  private leftOsc: OscillatorNode | null = null;
  private rightOsc: OscillatorNode | null = null;
  private gainNode: GainNode;
  private carrierHz = 180;
  private beatHz = 10; // Default: Alpha wave (10Hz)

  constructor(context: AudioContext, destination: AudioNode) {
    this.context = context;
    this.gainNode = this.context.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(destination);
  }

  public start(): void {
    if (this.leftOsc || this.rightOsc) return;

    const { leftHz, rightHz } = calculateBinauralFrequencies(this.carrierHz, this.beatHz);

    const leftPanner = this.context.createStereoPanner();
    leftPanner.pan.value = -1; // Kiri penuh

    const rightPanner = this.context.createStereoPanner();
    rightPanner.pan.value = 1; // Kanan penuh

    this.leftOsc = this.context.createOscillator();
    this.leftOsc.type = 'sine';
    this.leftOsc.frequency.value = leftHz;

    this.rightOsc = this.context.createOscillator();
    this.rightOsc.type = 'sine';
    this.rightOsc.frequency.value = rightHz;

    this.leftOsc.connect(leftPanner);
    leftPanner.connect(this.gainNode);

    this.rightOsc.connect(rightPanner);
    rightPanner.connect(this.gainNode);

    this.leftOsc.start();
    this.rightOsc.start();
  }

  public stop(): void {
    [this.leftOsc, this.rightOsc].forEach((osc) => {
      if (osc) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Abaikan jika sudah berhenti
        }
      }
    });
    this.leftOsc = null;
    this.rightOsc = null;
  }

  public setFrequencies(carrierHz: number, beatHz: number): void {
    this.carrierHz = carrierHz;
    this.beatHz = beatHz;

    if (this.leftOsc && this.rightOsc) {
      const { leftHz, rightHz } = calculateBinauralFrequencies(carrierHz, beatHz);
      const now = this.context.currentTime;
      this.leftOsc.frequency.setTargetAtTime(leftHz, now, 0.1);
      this.rightOsc.frequency.setTargetAtTime(rightHz, now, 0.1);
    }
  }

  public setVolume(gainValue: number): void {
    this.gainNode.gain.setTargetAtTime(gainValue * 0.35, this.context.currentTime, 0.08);
  }
}