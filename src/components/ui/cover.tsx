'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

import { SparklesCore } from '@/components/ui/sparkles';

interface CoverProps {
  children?: React.ReactNode;
  className?: string;
}

export const Cover = ({
  children,
  className,
}: CoverProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group/cover relative inline-block overflow-hidden rounded-lg border border-zinc-400 bg-neutral-100 px-1 py-1 transition-colors duration-200 hover:bg-zinc-100 dark:bg-neutral-900"
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          >
            <SparklesCore
              background="transparent"
              minSize={0.5}
              maxSize={1.5}
              particleDensity={180}
              speed={0.35}
              className="absolute inset-0 h-full w-full"
              particleColor="#84cc16"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.span
        animate={{
          scale: hovered ? 0.8 : 1,
          x: hovered ? [0, -30, 30, -30, 30, 0] : 0,
          y: hovered ? [0, 30, -30, 30, -30, 0] : 0,
        }}
        transition={{
          duration: 0.2,
          x: {
            duration: 0.2,
            repeat: Infinity,
            repeatType: 'loop',
          },
          y: {
            duration: 0.2,
            repeat: Infinity,
            repeatType: 'loop',
          },
          scale: {
            duration: 0.2,
          },
        }}
        className={`relative z-20 inline-block transition duration-200 dark:text-white ${
          className ?? ''
        }`}
      >
        {children}
      </motion.span>
    </div>
  );
};

export default Cover;