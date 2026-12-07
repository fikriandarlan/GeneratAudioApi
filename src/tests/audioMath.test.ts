import { describe, expect, it } from 'vitest';
import {
  calculateBinauralFrequencies,
  linearToLogGain,
  midiToFrequency,
  PENTATONIC_MIDI_NOTES,
} from '../utils/audioMath';

describe('Audio Math & DSP Utilities', () => {
  it('converts MIDI note 69 (A4) to 440 Hz accurately', () => {
    expect(midiToFrequency(69)).toBe(440);
    expect(midiToFrequency(60)).toBe(261.63); // Middle C (C4)
  });

  it('calculates symmetric stereo frequencies for Binaural Beats', () => {
    const result = calculateBinauralFrequencies(200, 10);
    expect(result.leftHz).toBe(195);
    expect(result.rightHz).toBe(205);
    expect(result.rightHz - result.leftHz).toBe(10);
  });

  it('clamps out-of-range carrier and beat frequencies safely', () => {
    const lowClamp = calculateBinauralFrequencies(10, 0.1);
    expect(lowClamp.leftHz).toBe(59.75);
    expect(lowClamp.rightHz).toBe(60.25);

    const highClamp = calculateBinauralFrequencies(1000, 99);
    expect(highClamp.beatHz).toBe(40);
  });

  it('converts linear slider input to logarithmic gain curve', () => {
    expect(linearToLogGain(0)).toBe(0);
    expect(linearToLogGain(0.5)).toBe(0.25);
    expect(linearToLogGain(1)).toBe(1);
    expect(linearToLogGain(-0.5)).toBe(0);
    expect(linearToLogGain(1.5)).toBe(1);
  });

  it('contains valid MIDI notes in the pentatonic scale', () => {
    expect(PENTATONIC_MIDI_NOTES.length).toBeGreaterThan(0);
    PENTATONIC_MIDI_NOTES.forEach((note) => {
      expect(midiToFrequency(note)).toBeGreaterThan(0);
    });
  });
});