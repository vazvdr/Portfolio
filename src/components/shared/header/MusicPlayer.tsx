'use client';
import { Disc3, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react';

export default function MusicPlayer() {
  return (
    <div className="flex items-center gap-2">
      <div className="group flex h-9 items-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-2 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-zinc-500 dark:border-zinc-700 dark:bg-zinc-950/80 dark:hover:border-zinc-400">
        <button
          type="button"
          aria-label="Previous track"
          className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
        >
          <SkipBack size={13} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          aria-label="Play music"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-white transition-transform duration-200 hover:scale-105 dark:bg-white dark:text-zinc-950"
        >
          <Play size={13} fill="currentColor" strokeWidth={2} />
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <Disc3
            size={15}
            className="shrink-0 text-zinc-500 transition-transform duration-500 group-hover:rotate-180 dark:text-zinc-400"
          />

          <div className="flex min-w-0 flex-col leading-none">
            <span className="max-w-24 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-900 dark:text-zinc-100">
              Punk//01
            </span>
            <span className="max-w-24 truncate pt-1 text-[8px] uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-500">
              Underground
            </span>
          </div>
        </div>

        <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800" />

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Volume"
            className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
          >
            <Volume2 size={14} strokeWidth={2} />
          </button>

          <div className="h-1 w-10 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div className="h-full w-7 rounded-full bg-zinc-900 dark:bg-zinc-200" />
          </div>
        </div>

        <button
          type="button"
          aria-label="Next track"
          className="flex h-7 w-7 items-center justify-center rounded-full text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
        >
          <SkipForward size={13} strokeWidth={2.2} />
        </button>
      </div>
    </div>
  );
}