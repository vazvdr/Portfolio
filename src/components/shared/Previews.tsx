'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import type { PreviewItem } from '@/constants/previews';

interface MenuPreviewProps {
  item: PreviewItem;
  active: boolean;
  variant: 'desktop' | 'mobile';
}

interface CursorPosition {
  x: number;
  y: number;
}

export function MenuPreview({ item, active, variant }: MenuPreviewProps) {
  const [cursor, setCursor] = useState<CursorPosition>({ x: 0, y: 0 });

  useEffect(() => {
    if (variant !== 'desktop') return;

    const handleMouseMove = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [variant]);

  const previewStyle =
    variant === 'desktop'
      ? {
          left: cursor.x + 20,
          top: cursor.y + 20,
        }
      : undefined;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={
            variant === 'desktop'
              ? { opacity: 0, scale: 0.94 }
              : { opacity: 0, x: 12, scale: 0.94 }
          }
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={
            variant === 'desktop'
              ? { opacity: 0, scale: 0.96 }
              : { opacity: 0, x: 8, scale: 0.96 }
          }
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={previewStyle}
          className={
            variant === 'desktop'
              ? 'pointer-events-none fixed z-[60] w-64'
              : 'pointer-events-none absolute right-2 top-1/2 z-50 w-56 -translate-y-1/2'
          }
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-300/60 bg-white/90 p-1 shadow-2xl shadow-black/10 backdrop-blur-xl dark:border-zinc-700/60 dark:bg-zinc-950/90 dark:shadow-black/40">
            <div
              className={`relative overflow-hidden rounded-xl ${
                variant === 'desktop' ? 'aspect-[16/10]' : 'aspect-[4/3]'
              }`}
            >
              <Image
                src={item.preview}
                alt={`Preview ${item.label}`}
                fill
                sizes={variant === 'desktop' ? '256px' : '224px'}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-3 text-xs font-semibold uppercase tracking-[0.15em] text-white">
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