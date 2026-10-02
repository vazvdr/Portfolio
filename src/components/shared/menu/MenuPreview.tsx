'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';

import type { MenuItem } from '@/constants/menuItems';

interface MenuPreviewProps {
  item: MenuItem;
  active: boolean;
  variant: 'desktop' | 'mobile';
}

export function MenuPreview({
  item,
  active,
  variant,
}: MenuPreviewProps) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={
            variant === 'desktop'
              ? {
                  opacity: 0,
                  y: -8,
                  scale: 0.94,
                }
              : {
                  opacity: 0,
                  x: 12,
                  scale: 0.94,
                }
          }
          animate={{
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
          }}
          exit={
            variant === 'desktop'
              ? {
                  opacity: 0,
                  y: -6,
                  scale: 0.96,
                }
              : {
                  opacity: 0,
                  x: 8,
                  scale: 0.96,
                }
          }
          transition={{
            duration: 0.2,
            ease: 'easeOut',
          }}
          className={
            variant === 'desktop'
              ? 'pointer-events-none absolute left-1/2 top-[calc(100%+1rem)] z-[60] w-64 -translate-x-1/2'
              : 'pointer-events-none absolute right-4 top-1/2 z-50 w-40 -translate-y-1/2'
          }
        >
          <div
            className={
              variant === 'desktop'
                ? 'overflow-hidden rounded-2xl border border-zinc-300/60 bg-white/90 p-1 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-zinc-700/60 dark:bg-zinc-950/90 dark:shadow-black/40'
                : 'overflow-hidden rounded-xl border border-zinc-300/60 bg-white/90 p-1 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-zinc-700/60 dark:bg-zinc-950/90 dark:shadow-black/40'
            }
          >
            <div
              className={
                variant === 'desktop'
                  ? 'relative aspect-[16/10] overflow-hidden rounded-xl'
                  : 'relative aspect-[16/10] overflow-hidden rounded-lg'
              }
            >
              <Image
                src={item.preview}
                alt={`Preview ${item.label}`}
                fill
                sizes={
                  variant === 'desktop'
                    ? '256px'
                    : '160px'
                }
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <span
                className={
                  variant === 'desktop'
                    ? 'absolute bottom-3 left-3 text-xs font-semibold uppercase tracking-[0.18em] text-white'
                    : 'absolute bottom-2 left-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-white'
                }
              >
                {item.label}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MenuPreview;