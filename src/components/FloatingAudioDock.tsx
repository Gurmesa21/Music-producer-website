import { Pause, Play, X } from 'lucide-react';
import { formatTime, useAudio } from '../context/AudioContext';
import { Locale } from '../types/content';
import { getUiCopy } from '../data/uiCopy';

interface FloatingAudioDockProps {
  locale: Locale;
}

export function FloatingAudioDock({ locale }: FloatingAudioDockProps) {
  const ui = getUiCopy(locale).audio;
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    seekTo,
    closePlayer,
  } = useAudio();

  if (!currentTrack) return null;

  return (
    <div
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-white/[0.14] bg-[#0b0d14]/95 backdrop-blur-xl px-4 py-2.5 shadow-2xl shadow-black/70"
      role="region"
      aria-label={`${ui.nowPlaying}: ${currentTrack.title}`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `${ui.pauseLabel} ${currentTrack.title}` : `${ui.playLabel} ${currentTrack.title}`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e89d3c] text-[#07080b] hover:bg-[#f2af57] transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#f3f1ed] truncate">
              {currentTrack.title}
              <span className="text-[#9fa3b2] font-normal"> · {currentTrack.artist}</span>
            </p>
            <span className="font-mono text-xs text-[#9fa3b2] tabular-nums shrink-0">
              {formatTime(currentTime)} / {formatTime(duration || 0)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 10}
            step={0.1}
            value={Math.min(currentTime, duration || 10)}
            onChange={(e) => seekTo(Number(e.target.value))}
            aria-label={ui.dockProgress}
            className="studio-range w-full block h-3"
          />
        </div>

        <button
          type="button"
          onClick={closePlayer}
          aria-label={ui.closePlayer}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#9fa3b2] hover:text-[#f3f1ed] hover:bg-white/[0.06] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
