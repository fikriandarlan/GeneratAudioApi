import { AmbientPadSynth } from './AmbientPadSynth';
import { BinauralSynth } from './BinauralSynth';
import { NoiseGenerator, type NoiseType } from './NoiseGenerator';
import { linearToLogGain } from '../utils/audioMath';

export class AudioEngine {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;

  private noiseGen: NoiseGenerator | null = null;
  private binauralSynth: BinauralSynth | null = null;
  private padSynth: AmbientPadSynth | null = null;

  private isPlaying = false;

  private initContext(): void {
    if (this.context) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.context = new AudioCtx();

    this.masterGain = this.context.createGain();
    this.masterGain.gain.value = 0.8;

    this.compressor = this.context.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 20;
    this.compressor.ratio.value = 6;

    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = 256;

    // Rantai sinyal: Generators -> MasterGain -> Compressor -> Analyser -> Speakers
    this.masterGain.connect(this.compressor);
    this.compressor.connect(this.analyser);
    this.analyser.connect(this.context.destination);

    this.noiseGen = new NoiseGenerator(this.context, this.masterGain);
    this.binauralSynth = new BinauralSynth(this.context, this.masterGain);
    this.padSynth = new AmbientPadSynth(this.context, this.masterGain);
  }

  public async togglePlay(initialState?: {
    noiseVol: number;
    noiseType: NoiseType;
    binauralVol: number;
    beatHz: number;
    padVol: number;
    masterVol: number;
  }): Promise<boolean> {
    this.initContext();
    if (!this.context) return false;

    if (this.context.state === 'suspended') {
      await this.context.resume();
    }

    if (!this.isPlaying) {
      this.noiseGen?.start(initialState?.noiseType ?? 'pink');
      this.binauralSynth?.start();
      this.padSynth?.start();

      if (initialState) {
        this.setNoiseVolume(initialState.noiseVol);
        this.setBinauralVolume(initialState.binauralVol);
        this.setBinauralBeat(initialState.beatHz);
        this.setPadVolume(initialState.padVol);
        this.setMasterVolume(initialState.masterVol);
      }

      this.isPlaying = true;
    } else {
      this.noiseGen?.stop();
      this.binauralSynth?.stop();
      this.padSynth?.stop();
      this.isPlaying = false;
    }

    return this.isPlaying;
  }

  public setMasterVolume(sliderVal: number): void {
    if (!this.masterGain || !this.context) return;
    this.masterGain.gain.setTargetAtTime(linearToLogGain(sliderVal), this.context.currentTime, 0.08);
  }

  public setNoiseVolume(sliderVal: number): void {
    this.noiseGen?.setVolume(linearToLogGain(sliderVal));
  }

  public setNoiseType(type: NoiseType): void {
    this.noiseGen?.setNoiseType(type);
  }

  public setBinauralVolume(sliderVal: number): void {
    this.binauralSynth?.setVolume(linearToLogGain(sliderVal));
  }

  public setBinauralBeat(beatHz: number): void {
    this.binauralSynth?.setFrequencies(180, beatHz);
  }

  public setPadVolume(sliderVal: number): void {
    this.padSynth?.setVolume(linearToLogGain(sliderVal));
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}