import type { NoiseType } from '../audio/NoiseGenerator';

export interface SoundPreset {
  id: string;
  name: string;
  tagline: string;
  noiseType: NoiseType;
  noiseVol: number;
  binauralVol: number;
  beatHz: number;
  brainwaveLabel: string;
  padVol: number;
  accentColor: string;
}

export const SOUND_PRESETS: SoundPreset[] = [
  {
    id: 'deep-work',
    name: 'Deep Work',
    tagline: 'Fokus tinggi untuk coding & analisis',
    noiseType: 'brown',
    noiseVol: 0.55,
    binauralVol: 0.4,
    beatHz: 18,
    brainwaveLabel: 'Beta (18 Hz)',
    padVol: 0.35,
    accentColor: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'rainy-cafe',
    name: 'Rainy Cafe',
    tagline: 'Suasana hujan lembut yang menenangkan',
    noiseType: 'pink',
    noiseVol: 0.65,
    binauralVol: 0.25,
    beatHz: 10,
    brainwaveLabel: 'Alpha (10 Hz)',
    padVol: 0.5,
    accentColor: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'night-coding',
    name: 'Night Coding',
    tagline: 'Aliran kreatif tanpa gangguan',
    noiseType: 'brown',
    noiseVol: 0.4,
    binauralVol: 0.45,
    beatHz: 7,
    brainwaveLabel: 'Theta (7 Hz)',
    padVol: 0.6,
    accentColor: 'from-violet-500 to-indigo-600',
  },
  {
    id: 'power-nap',
    name: 'Power Nap',
    tagline: 'Pemulihan cepat & relaksasi dalam',
    noiseType: 'pink',
    noiseVol: 0.5,
    binauralVol: 0.5,
    beatHz: 2.5,
    brainwaveLabel: 'Delta (2.5 Hz)',
    padVol: 0.3,
    accentColor: 'from-amber-500 to-orange-600',
  },
];