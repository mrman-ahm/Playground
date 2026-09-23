import React from 'react';
import { useOperations } from '../../../context/OperationalContext';
import { Play, Pause, RotateCcw, X, FastForward, Clock, History } from 'lucide-react';

export const ReplayController: React.FC = () => {
  const {
    isReplayActive,
    replayTimeHours,
    isReplayPlaying,
    replaySpeed,
    toggleReplayPlay,
    setReplayTimeHours,
    setReplaySpeed,
    enableReplayMode
  } = useOperations();

  if (!isReplayActive) return null;

  // Format decimal hour to "HH:MM"
  const formatTime = (hourDec: number) => {
    const hours = Math.floor(hourDec);
    const minutes = Math.floor((hourDec - hours) * 60);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReplayTimeHours(parseFloat(e.target.value));
  };

  return (
    <div className="sticky bottom-0 z-40 w-full bg-[#0b0f17]/95 backdrop-blur-md border-t border-blue-500/40 p-3 shadow-2xl animate-in slide-in-from-bottom-3 duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        {/* Left Status */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-blue-500/20 border border-blue-500/40 text-blue-300 font-mono text-xs font-semibold">
            <History className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>REPLAY MODE ACTIVE</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 font-mono text-slate-300">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-white font-bold text-sm">{formatTime(replayTimeHours)} CET</span>
            <span className="text-[10px] text-slate-400">/ 14:30 Today</span>
          </div>
        </div>

        {/* Center: Interactive Scrubber Slider */}
        <div className="flex-1 w-full max-w-2xl px-2 flex items-center gap-3">
          <span className="font-mono text-[11px] text-slate-400">08:00</span>
          <div className="relative flex-1 flex items-center">
            {/* Key incident marker indicator on timeline */}
            <div 
              className="absolute w-2 h-2 rounded-full bg-red-500 -top-1 pointer-events-none z-10" 
              style={{ left: `${((9.8 - 8) / (14.5 - 8)) * 100}%` }}
              title="09:48 A3 Congestion Disruption"
            />
            <input
              type="range"
              min="8.0"
              max="14.5"
              step="0.02"
              value={replayTimeHours}
              onChange={handleSliderChange}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 z-0"
              aria-label="Replay timeline scrubber"
            />
          </div>
          <span className="font-mono text-[11px] text-slate-400">14:30</span>
        </div>

        {/* Right: Playback Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setReplayTimeHours(8.0)}
            title="Reset to 08:00"
            className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={toggleReplayPlay}
            className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isReplayPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play</span>
              </>
            )}
          </button>

          {/* Speed Toggles */}
          <div className="flex rounded bg-slate-800 border border-slate-700 overflow-hidden font-mono text-[11px]">
            {[1, 2, 5].map(spd => (
              <button
                key={spd}
                onClick={() => setReplaySpeed(spd)}
                className={`px-2 py-1 ${replaySpeed === spd ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {spd}x
              </button>
            ))}
          </div>

          <button
            onClick={() => enableReplayMode(false)}
            title="Exit Replay Mode"
            className="ml-2 p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
