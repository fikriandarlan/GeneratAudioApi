export type BrainwavePreset = 'delta' | 'theta' | 'alpha' | 'beta';

export interface BinauralFrequencies {
  leftHz: number;
  rightHz: number;
  beatHz: number;
}

/**
 * Mengonversi nomor nada MIDI menjadi frekuensi dalam Hertz (A4 = 440Hz).
 */
export function midiToFrequency(midiNote: number): number {
  return Number((440 * Math.pow(2, (midiNote - 69) / 12)).toFixed(2));
}

/**
 * Menghitung frekuensi telinga kiri & kanan untuk menghasilkan efek Binaural Beat.
 * Otak mempersepsikan selisih frekuensi antara telinga kiri dan kanan.
 */
export function calculateBinauralFrequencies(
  carrierHz: number,
  beatHz: number
): BinauralFrequencies {
  const safeCarrier = Math.max(60, Math.min(500, carrierHz));
  const safeBeat = Math.max(0.5, Math.min(40, beatHz));
  const halfBeat = safeBeat / 2;

  return {
    leftHz: Number((safeCarrier - halfBeat).toFixed(2)),
    rightHz: Number((safeCarrier + halfBeat).toFixed(2)),
    beatHz: safeBeat,
  };
}

/**
 * Mengonversi nilai slider linear (0 - 1) menjadi kurva gain logaritmik
 * agar perubahan volume terasa natural bagi pendengaran manusia.
 */
export function linearToLogGain(sliderValue: number): number {
  const clamped = Math.max(0, Math.min(1, sliderValue));
  if (clamped === 0) return 0;
  return Number(Math.pow(clamped, 2).toFixed(4));
}

/**
 * Skala C Major Pentatonic (oktaf 3 & 4) untuk generasi akor ambient yang selalu harmonis.
 */
export const PENTATONIC_MIDI_NOTES = [48, 50, 52, 55, 57, 60, 62, 64, 67, 69];

export function getRandomPentatonicFreq(): number {
  const randomIndex = Math.floor(Math.random() * PENTATONIC_MIDI_NOTES.length);
  return midiToFrequency(PENTATONIC_MIDI_NOTES[randomIndex]);
}