export type NoiseType = 'white' | 'pink' | 'brown';

export class NoiseGenerator {
  private context: AudioContext;
  private gainNode: GainNode;
  private filterNode: BiquadFilterNode;
  private sourceNode: AudioBufferSourceNode | null = null;
  private currentType: NoiseType = 'pink';

  constructor(context: AudioContext, destination: AudioNode) {
    this.context = context;
    this.gainNode = this.context.createGain();
    this.gainNode.gain.value = 0;

    // Low-pass filter untuk menghaluskan frekuensi tinggi agar nyaman di telinga
    this.filterNode = this.context.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.value = 1200;

    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(destination);
  }

  private createNoiseBuffer(type: NoiseType): AudioBuffer {
    const bufferSize = this.context.sampleRate * 4; // Loop 4 detik
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const output = buffer.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;

      if (type === 'white') {
        output[i] = white * 0.25;
      } else if (type === 'pink') {
        // Paul Kellet's refined Pink Noise filter
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      } else {
        // Brown Noise (Red Noise)
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 1.8;
      }
    }

    return buffer;
  }

  public start(type: NoiseType = this.currentType): void {
    this.stop();
    this.currentType = type;

    const buffer = this.createNoiseBuffer(type);
    this.sourceNode = this.context.createBufferSource();
    this.sourceNode.buffer = buffer;
    this.sourceNode.loop = true;
    this.sourceNode.connect(this.filterNode);
    this.sourceNode.start();
  }

  public stop(): void {
    if (this.sourceNode) {
      try {
        this.sourceNode.stop();
        this.sourceNode.disconnect();
      } catch {
        // Abaikan jika node sudah berhenti
      }
      this.sourceNode = null;
    }
  }

  public setNoiseType(type: NoiseType): void {
    if (this.currentType !== type) {
      this.currentType = type;
      if (this.sourceNode) {
        this.start(type);
      }
    }
  }

  public setVolume(gainValue: number): void {
    this.gainNode.gain.setTargetAtTime(gainValue, this.context.currentTime, 0.08);
  }
}