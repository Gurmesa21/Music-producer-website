import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { AudioTrack, formatTime, useAudio } from '../context/AudioContext';

interface AudioPlayerProps {
  track: AudioTrack;
  durationHint?: string;
  variant?: 'compact' | 'full';
}

export function AudioPlayer({
  track,
  durationHint = '0:09',
  variant = 'compact',
}: AudioPlayerProps) {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    hasError,
    playTrack,
    seekTo,
    setVolume,
    toggleMute,
  } = useAudio();

  const isActive = currentTrack?.id === track.id;
  const activePlaying = isActive && isPlaying;
  const shownTime = isActive ? currentTime : 0;
  const shownDuration = isActive && duration > 0 ? duration : 0;

  return (
    <div
      className={
        variant === 'full'
          ? 'glass-panel rounded-2xl p-5 sm:p-6'
          : 'pt-4 mt-4 border-t border-white/[0.08]'
      }
      aria-label={`Audio preview player for ${track.title}`}
    >
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={() => playTrack(track)}
          aria-label={activePlaying ? `Pause ${track.title}` : `Play ${track.title} demo preview`}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e89d3c] text-[#07080b] transition-colors hover:bg-[#f2af57] cursor-pointer"
        >
          {activePlaying ? (
            <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <span className="text-sm font-medium text-[#f3f1ed] truncate">
              {track.title}
            </span>
            <span className="font-mono text-xs text-[#9fa3b2] tabular-nums shrink-0">
              {formatTime(shownTime)} / {shownDuration > 0 ? formatTime(shownDuration) : durationHint}
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={shownDuration > 0 ? shownDuration : 10}
            step={0.1}
            value={isActive ? Math.min(shownTime, shownDuration || 10) : 0}
            onChange={(e) => {
              if (!isActive) {
                playTrack(track);
                return;
              }
              seekTo(Number(e.target.value));
            }}
            aria-label={`Seek position for ${track.title}`}
            className="studio-range w-full block h-4"
          />

          {hasError && isActive ? (
            <p className="text-xs text-[#f29f6d] mt-1">
              Audio preview could not be loaded. Please try again.
            </p>
          ) : (
            <p className="text-xs text-[#7c8192] mt-1">
              Original synthetic demo loop · Click play to listen
            </p>
          )}
        </div>

        {variant === 'full' && (
          <div className="hidden sm:flex items-center gap-2 shrink-0 pl-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] text-[#a4a8b6] hover:text-[#f3f1ed] hover:border-white/[0.2] transition-colors cursor-pointer"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="studio-range w-20"
            />
          </div>
        )}
      </div>
    </div>
  );
}
