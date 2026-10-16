'use client';

import type { PointerEvent, SVGProps } from 'react';
import { cn } from '@/lib/utils';

interface EvervaultCardProps {
  text?: string;
  className?: string;
}

export const EvervaultCard = ({ text, className }: EvervaultCardProps) => {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;

    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn('pointer-events-auto absolute -inset-[1px] z-0', className)}
    >
      <div className="group/evervault relative h-full w-full">
        <CardPattern />
        {text && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold text-black">
            {text}
          </span>
        )}
      </div>
    </div>
  );
};

export function CardPattern() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 rounded-[1rem] border-2 border-transparent" />
      <div
        className="absolute inset-0 rounded-[1rem] bg-lime-400 p-[2px] opacity-0 transition-opacity duration-500 group-hover/evervault:opacity-100"
        style={{
          maskImage: 'radial-gradient(400px at var(--mouse-x, 50%) var(--mouse-y, 50%), white, transparent)',
          WebkitMaskImage: 'radial-gradient(400px at var(--mouse-x, 50%) var(--mouse-y, 50%), white, transparent)',
        }}
      >
        <div className="h-full w-full rounded-[0.9rem] bg-lime-400" />
      </div>
    </div>
  );
}

export const Icon = ({ className, ...rest }: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className={className} {...rest}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);
