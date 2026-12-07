import React from 'react';
import { Waves, Brain, Music, Volume2 } from 'lucide-react';
import type { NoiseType } from '../audio/NoiseGenerator';

interface MixerPanelProps {
  noiseType: NoiseType;
  noiseVol: number;
  binauralVol: number;
  beatHz: number;
  padVol: number;
  masterVol: number;
  onNoiseTypeChange: (type: NoiseType) => void;
  onNoiseVolChange: (val: number) => void;
  onBinauralVolChange: (val: number) => void;
  onBeatHzChange: (hz: number) => void;
  onPadVolChange: (val: number) => void;
  onMasterVolChange: (val: number) => void;
}

const BRAINWAVE_MODES = [
  { label: 'Delta (2.5Hz)', hz: 2.5 },
  { label: 'Theta (7Hz)', hz: 7 },
  { label: 'Alpha (10Hz)', hz: 10 },
  { label: 'Beta (18Hz)', hz: 18 },
];

export const MixerPanel: React.FC<MixerPanelProps> = ({
  noiseType,
  noiseVol,
  binauralVol,
  beatHz,
  padVol,
  masterVol,
  onNoiseTypeChange,
  onNoiseVolChange,
  onBinauralVolChange,
  onBeatHzChange,
  onPadVolChange,
  onMasterVolChange,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Layer 1: Procedural Noise */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
            <Waves className="w-4 h-4 text-teal-400" />
            <span>Procedural Noise</span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(noiseVol * 100)}%
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={noiseVol}
          onChange={(e) => onNoiseVolChange(parseFloat(e.target.value))}
          className="w-full accent-teal-400 cursor-pointer"
        />

        <div className="flex gap-2 pt-1">
          {(['white', 'pink', 'brown'] as NoiseType[]).map((type) => (
            <button
              key={type}
              onClick={() => onNoiseTypeChange(type)}
              className={`flex-1 py-1 text-xs capitalize rounded-lg border transition cursor-pointer ${
                noiseType === type
                  ? 'bg-teal-500/20 border-teal-400/50 text-teal-200'
                  : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Layer 2: Binaural Beats */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
            <Brain className="w-4 h-4 text-indigo-400" />
            <span>Binaural Brainwaves</span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(binauralVol * 100)}%
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={binauralVol}
          onChange={(e) => onBinauralVolChange(parseFloat(e.target.value))}
          className="w-full accent-indigo-400 cursor-pointer"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
          {BRAINWAVE_MODES.map((mode) => (
            <button
              key={mode.hz}
              onClick={() => onBeatHzChange(mode.hz)}
              className={`py-1 px-1.5 text-[11px] rounded-lg border transition cursor-pointer ${
                beatHz === mode.hz
                  ? 'bg-indigo-500/20 border-indigo-400/50 text-indigo-200'
                  : 'bg-slate-950/40 border-white/5 text-slate-400 hover:text-slate-200'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layer 3: Generative Ambient Pad */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
            <Music className="w-4 h-4 text-cyan-400" />
            <span>Generative Ambient Pad</span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(padVol * 100)}%
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={padVol}
          onChange={(e) => onPadVolChange(parseFloat(e.target.value))}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <p className="text-[11px] text-slate-400">
          Akor pentatonik otomatis bergeser setiap 6 detik
        </p>
      </div>

      {/* Master Output */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
            <Volume2 className="w-4 h-4 text-amber-400" />
            <span>Master Limiter Output</span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {Math.round(masterVol * 100)}%
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={masterVol}
          onChange={(e) => onMasterVolChange(parseFloat(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
        <p className="text-[11px] text-slate-400">
          Dilindungi DynamicsCompressor anti-clipping
        </p>
      </div>
    </div>
  );
};