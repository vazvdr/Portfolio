'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import punkImage from '@/assets/punk.webp';

interface LoadingProps {
  children: React.ReactNode;
}

export default function Loading({ children }: LoadingProps) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 800;
    let frame = 0;

    const animate = (time: number) => {
      const percentage = Math.min(((time - start) / duration) * 100, 100);
      setProgress(percentage);

      if (percentage < 100) {
        frame = requestAnimationFrame(animate);
      } else {
        setLoading(false);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] flex min-h-screen w-full flex-col items-center justify-center bg-white dark:bg-black">
          <Image src={punkImage} alt="Vanderson" width={56} height={56} priority className="h-14 w-14 rounded-full object-cover" />
          <div className="mt-5 h-4 w-48 overflow-hidden border-2 border-black bg-black dark:border-lime-400 dark:bg-black">
            <div className="h-full bg-white dark:bg-lime-400" style={{ width: `${progress}%` }} />
          </div>
          <span className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-black dark:text-white">Loading</span>
        </div>
      )}
      <div className={loading ? 'invisible' : 'visible'}>{children}</div>
    </>
  );
}