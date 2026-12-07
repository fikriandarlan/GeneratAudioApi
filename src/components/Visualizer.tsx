import React, { useEffect, useRef } from 'react';

interface VisualizerProps {
  analyser: AnalyserNode | null;
  isPlaying: boolean;
}

export const Visualizer: React.FC<VisualizerProps> = ({ analyser, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const bufferLength = analyser ? analyser.frequencyBinCount : 64;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      animationFrameId = requestAnimationFrame(render);

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        dataArray.fill(4); // Garis gelombang tenang saat idle
      }

      const barCount = 48;
      const barWidth = (width / barCount) * 0.65;
      const gap = (width / barCount) * 0.35;

      for (let i = 0; i < barCount; i++) {
        const value = dataArray[i] || 4;
        const normalized = value / 255;
        const barHeight = Math.max(6, normalized * (height * 0.85));

        const x = i * (barWidth + gap) + gap / 2;
        const y = (height - barHeight) / 2;

        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#38bdf8');
        gradient.addColorStop(0.5, '#818cf8');
        gradient.addColorStop(1, '#2dd4bf');

        ctx.fillStyle = isPlaying ? gradient : 'rgba(148, 163, 184, 0.2)';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 4);
        ctx.fill();
      }
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [analyser, isPlaying]);

  return (
    <div className="relative w-full h-32 rounded-2xl bg-slate-950/60 border border-white/10 overflow-hidden flex items-center justify-center p-4 shadow-inner">
      <canvas
        ref={canvasRef}
        width={640}
        height={120}
        className="w-full h-full object-contain"
      />
      {!isPlaying && (
        <span className="absolute text-xs tracking-widest uppercase text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-white/10">
          Audio Engine Standby
        </span>
      )}
    </div>
  );
};