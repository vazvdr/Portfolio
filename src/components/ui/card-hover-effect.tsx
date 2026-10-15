'use client';

import Image, { type StaticImageData } from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

type HoverEffectItem = {
  title: string;
  description: string;
  image: StaticImageData;
};

interface HoverEffectProps {
  items: HoverEffectItem[];
  className?: string;
}

export const HoverEffect = ({ items, className = '' }: HoverEffectProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className={className}>
      {items.map((item, index) => (
        <div
          key={item.title}
          className="group relative p-2"
          onPointerEnter={() => setHoveredIndex(index)}
          onPointerLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === index && (
              <motion.span
                layoutId="skills-hover-background"
                className="skills-card-hover absolute inset-0 rounded-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          <div className="skills-card relative z-10 flex flex-col overflow-hidden rounded-2xl">
            <Image
              src={item.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-500"
            />
            <div className="absolute inset-0 z-[1] bg-black/70" />
            <div className="relative z-10 p-6 md:p-7">
              <span className="mb-4 block font-semibold">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-5 font-semibold">{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};