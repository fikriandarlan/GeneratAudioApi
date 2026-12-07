import { useRef, useState } from 'react';
import { Play, Square, Headphones, Radio } from 'lucide-react';
import { AudioEngine } from './audio/AudioEngine';
import type { NoiseType } from './audio/NoiseGenerator';
import { SOUND_PRESETS, type SoundPreset } from './data/presets';
import { Visualizer } from './components/Visualizer';
import { PresetSelector } from './components/PresetSelector';
import { MixerPanel } from './components/MixerPanel';
import { FocusTimer } from './components/FocusTimer';

export function App() {
  const engineRef = useRef<AudioEngine | null>(null);
  if (!engineRef.current) {
    engineRef.current = new AudioEngine();
  }

  const defaultPreset = SOUND_PRESETS[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [activePresetId, setActivePresetId] = useState(defaultPreset.id);
  const [noiseType, setNoiseType] = useState<NoiseType>(defaultPreset.noiseType);
  const [noiseVol, setNoiseVol] = useState(defaultPreset.noiseVol);
  const [binauralVol, setBinauralVol] = useState(defaultPreset.binauralVol);
  const [beatHz, setBeatHz] = useState(defaultPreset.beatHz);
  const [padVol, setPadVol] = useState(defaultPreset.padVol);
  const [masterVol, setMasterVol] = useState(0.8);

  const handleTogglePlay = async () => {
    if (!engineRef.current) return;
    const playing = await engineRef.current.togglePlay({
      noiseVol,
      noiseType,
      binauralVol,
      beatHz,
      padVol,
      masterVol,
    });
    setIsPlaying(playing);
  };

  const handleSelectPreset = (preset: SoundPreset) => {
    setActivePresetId(preset.id);
    setNoiseType(preset.noiseType);
    setNoiseVol(preset.noiseVol);
    setBinauralVol(preset.binauralVol);
    setBeatHz(preset.beatHz);
    setPadVol(preset.padVol);

    engineRef.current?.setNoiseType(preset.noiseType);
    engineRef.current?.setNoiseVolume(preset.noiseVol);
    engineRef.current?.setBinauralVolume(preset.binauralVol);
    engineRef.current?.setBinauralBeat(preset.beatHz);
    engineRef.current?.setPadVolume(preset.padVol);
  };

  const handleTimerComplete = () => {
    // Turunkan volume master secara halus saat sesi fokus selesai
    setMasterVol(0.25);
    engineRef.current?.setMasterVolume(0.25);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 relative overflow-hidden selection:bg-cyan-500/30">
      {/* Ambient Aurora Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-teal-500/20 blur-3xl rounded-full" />

      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-6">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 shadow-lg shadow-cyan-500/20">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                GeneratAudioApi
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Algorithmic Focus Soundscape &amp; Web Audio Synthesizer
            </p>
          </div>

          <button
            onClick={handleTogglePlay}
            className={`flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 cursor-pointer shadow-lg ${
              isPlaying
                ? 'bg-rose-500/20 text-rose-200 border border-rose-500/40 hover:bg-rose-500/30 shadow-rose-500/10'
                : 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:opacity-95 shadow-cyan-500/25'
            }`}
          >
            {isPlaying ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>Stop Synthesizer</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Start Soundscape</span>
              </>
            )}
          </button>
        </header>

        {/* Visualizer */}
        <Visualizer
          analyser={engineRef.current.getAnalyser()}
          isPlaying={isPlaying}
        />

        {/* Focus Timer */}
        <FocusTimer
          isAudioPlaying={isPlaying}
          onTimerComplete={handleTimerComplete}
        />

        {/* Mood Presets */}
        <PresetSelector
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
        />

        {/* Mixer Sliders */}
        <MixerPanel
          noiseType={noiseType}
          noiseVol={noiseVol}
          binauralVol={binauralVol}
          beatHz={beatHz}
          padVol={padVol}
          masterVol={masterVol}
          onNoiseTypeChange={(type) => {
            setActivePresetId('custom');
            setNoiseType(type);
            engineRef.current?.setNoiseType(type);
          }}
          onNoiseVolChange={(val) => {
            setActivePresetId('custom');
            setNoiseVol(val);
            engineRef.current?.setNoiseVolume(val);
          }}
          onBinauralVolChange={(val) => {
            setActivePresetId('custom');
            setBinauralVol(val);
            engineRef.current?.setBinauralVolume(val);
          }}
          onBeatHzChange={(hz) => {
            setActivePresetId('custom');
            setBeatHz(hz);
            engineRef.current?.setBinauralBeat(hz);
          }}
          onPadVolChange={(val) => {
            setActivePresetId('custom');
            setPadVol(val);
            engineRef.current?.setPadVolume(val);
          }}
          onMasterVolChange={(val) => {
            setMasterVol(val);
            engineRef.current?.setMasterVolume(val);
          }}
        />

        {/* Footer Tip */}
        <footer className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 border-t border-white/5">
          <div className="flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 text-cyan-400" />
            <span>Gunakan headphone stereo untuk efek Binaural Beats optimal.</span>
          </div>
          <span>100% Pure Web Audio API • Zero External MP3</span>
        </footer>
      </main>
    </div>
  );
}

export default App;