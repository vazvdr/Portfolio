'use client';

import { Disc3, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import useMusic from '@/hooks/useMusic';

export default function MusicPlayer() {
  const { audioRef, currentTrack, isPlaying, volume, isMuted, setIsMuted,
    togglePlayback, changeTrack, handleVolumeChange, onPlay, onPause, handleEnded } = useMusic();

  return (
    <div className="flex w-fit items-center">
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="metadata"
        onPlay={onPlay}
        onPause={onPause}
        onEnded={handleEnded}
        onError={() => console.error('Erro ao carregar áudio:', audioRef.current?.currentSrc, audioRef.current?.error)}
      />

      <div className="group flex w-full flex-col gap-1.5 rounded-2xl border border-zinc-300 bg-white/80 p-2 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950/80 dark:hover:border-zinc-400 md:w-auto md:flex-row md:items-center md:gap-2 md:rounded-full md:px-2 md:py-0 md:h-9">
        <div className="flex h-7 w-full items-center gap-1.5 md:h-auto md:w-auto">
          <button type="button" aria-label="Previous track" onClick={() => changeTrack(-1)} className="flex size-6 shrink-0 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer">
            <SkipBack size={13} strokeWidth={2.2} />
          </button>

          <button type="button" aria-label={isPlaying ? 'Pause music' : 'Play music'} onClick={togglePlayback} className="flex size-6 shrink-0 items-center justify-center rounded-full text-zinc-900 transition-colors hover:bg-zinc-200 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer">
            {isPlaying ? <Pause size={13} fill="currentColor" strokeWidth={2} /> : <Play size={13} fill="currentColor" strokeWidth={2} />}
          </button>
          <button type="button" aria-label="Next track" onClick={() => changeTrack(1)} className="flex size-6 shrink-0 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer">
            <SkipForward size={13} strokeWidth={2.2} />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-initial">
            <Disc3 size={15} className={`shrink-0 text-zinc-500 transition-transform duration-500 dark:text-zinc-400 ${isPlaying ? 'animate-spin' : 'group-hover:rotate-180'}`} />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="max-w-24 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-900 dark:text-zinc-100">{currentTrack.title}</span>
              <span className="max-w-24 truncate pt-1 text-[8px] uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-500">{currentTrack.artist}</span>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800 md:hidden" />

        <div className="flex h-7 w-full items-center gap-2 px-1 md:h-auto md:w-auto md:px-0">
          <button type="button" aria-label={isMuted || volume === 0 ? 'Unmute music' : 'Mute music'} onClick={() => setIsMuted((muted) => !muted)} className="flex size-5 shrink-0 items-center justify-center text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer">
            {isMuted || volume === 0 ? <VolumeX size={14} strokeWidth={2} /> : <Volume2 size={14} strokeWidth={2} />}
          </button>

          <input type="range" aria-label="Music volume" min="0" max="1" step="0.05" value={volume} onChange={(event) => handleVolumeChange(Number(event.target.value))} className="h-1 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-zinc-900 dark:bg-zinc-800 dark:accent-zinc-200 md:w-10 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}