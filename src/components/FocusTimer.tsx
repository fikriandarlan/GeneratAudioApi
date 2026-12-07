import React, { useEffect, useState } from 'react';
import { Timer, RotateCcw } from 'lucide-react';

interface FocusTimerProps {
  isAudioPlaying: boolean;
  onTimerComplete: () => void;
}

export const FocusTimer: React.FC<FocusTimerProps> = ({
  isAudioPlaying,
  onTimerComplete,
}) => {
  const [durationMinutes, setDurationMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          onTimerComplete();
          return durationMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, durationMinutes, onTimerComplete]);

  const handleSelectDuration = (mins: number) => {
    setDurationMinutes(mins);
    setSecondsLeft(mins * 60);
    setIsRunning(false);
  };

  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (secondsLeft % 60).toString().padStart(2, '0');

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-900/70 border border-white/10">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
          <Timer className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xl font-mono font-bold tracking-wider text-slate-100">
            {minutes}:{seconds}
          </div>
          <div className="text-[11px] text-slate-400">
            {isRunning
              ? 'Sesi fokus berjalan...'
              : isAudioPlaying
              ? 'Siap mulai timer fokus'
              : 'Nyalakan audio & mulai timer'}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {[15, 25, 45].map((mins) => (
          <button
            key={mins}
            onClick={() => handleSelectDuration(mins)}
            className={`px-2.5 py-1 text-xs rounded-lg border transition cursor-pointer ${
              durationMinutes === mins
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                : 'bg-slate-950/50 border-white/5 text-slate-400 hover:text-slate-200'
            }`}
          >
            {mins}m
          </button>
        ))}

        <button
          onClick={() => setIsRunning((prev) => !prev)}
          className="px-3 py-1 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 border border-white/10 transition cursor-pointer"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>

        <button
          onClick={() => handleSelectDuration(durationMinutes)}
          title="Reset Timer"
          className="p-1.5 rounded-lg bg-slate-950/50 hover:bg-white/10 text-slate-400 hover:text-slate-200 border border-white/5 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};