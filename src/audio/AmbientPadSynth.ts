import { getRandomPentatonicFreq, midiToFrequency } from '../utils/audioMath';

export class AmbientPadSynth {
  private context: AudioContext;
  private gainNode: GainNode;
  private filterNode: BiquadFilterNode;
  private oscillators: OscillatorNode[] = [];
  private chordTimer: number | null = null;

  constructor(context: AudioContext, destination: AudioNode) {
    this.context = context;
    this.gainNode = this.context.createGain();
    this.gainNode.gain.value = 0;

    this.filterNode = this.context.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.value = 650;

    this.filterNode.connect(this.gainNode);
    this.gainNode.connect(destination);
  }

  public start(): void {
    if (this.oscillators.length > 0) return;

    // 3 suara oscillator membentuk akor lembut
    const initialNotes = [midiToFrequency(48), midiToFrequency(55), midiToFrequency(64)];

    initialNotes.forEach((freq, idx) => {
      const osc = this.context.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1) * 6; // Efek chorus hangat
      osc.connect(this.filterNode);
      osc.start();
      this.oscillators.push(osc);
    });

    // Ubah salah satu nada secara algoritmik setiap 6 detik
    this.chordTimer = window.setInterval(() => {
      if (this.oscillators.length === 0) return;
      const targetIndex = Math.floor(Math.random() * this.oscillators.length);
      const nextFreq = getRandomPentatonicFreq();
      this.oscillators[targetIndex].frequency.setTargetAtTime(
        nextFreq,
        this.context.currentTime,
        1.5 // Transisi glide lambat 1.5 detik
      );
    }, 6000);
  }

  public stop(): void {
    if (this.chordTimer !== null) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }

    this.oscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Abaikan
      }
    });
    this.oscillators = [];
  }

  public setVolume(gainValue: number): void {
    this.gainNode.gain.setTargetAtTime(gainValue * 0.25, this.context.currentTime, 0.15);
  }
}