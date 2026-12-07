import React from 'react';
import { Sparkles } from 'lucide-react';
import { SOUND_PRESETS, type SoundPreset } from '../data/presets';

interface PresetSelectorProps {
  activePresetId: string;
  onSelectPreset: (preset: SoundPreset) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({
  activePresetId,
  onSelectPreset,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Mood Presets</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SOUND_PRESETS.map((preset) => {
          const isActive = preset.id === activePresetId;
          return (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-white/10 border-cyan-400/60 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900/50 border-white/5 hover:bg-white/5 hover:border-white/15'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-sm text-slate-100">
                  {preset.name}
                </span>
                <span
                  className={`w-2 h-2 rounded-full bg-gradient-to-r ${preset.accentColor}`}
                />
              </div>
              <p className="text-xs text-slate-400 line-clamp-1">
                {preset.tagline}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};