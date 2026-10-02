'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/utils';

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
}

export const SparklesCore = ({
  className,
  minSize = 0.5,
  maxSize = 1.5,
  speed = 0.5,
  particleColor = '#656663',
  particleDensity = 150,
}: ParticlesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;

      width = rect.width;
      height = rect.height;

      canvas.width = width * ratio;
      canvas.height = height * ratio;

      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      particles = Array.from(
        { length: particleDensity },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          size:
            minSize +
            Math.random() * (maxSize - minSize),
          speedX:
            (Math.random() - 0.5) * speed,
          speedY:
            (Math.random() - 0.5) * speed,
          opacity:
            0.35 + Math.random() * 0.65,
        }),
      );
    };

    const animate = () => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < -2) {
          particle.x = width + 2;
        }

        if (particle.x > width + 2) {
          particle.x = -2;
        }

        if (particle.y < -2) {
          particle.y = height + 2;
        }

        if (particle.y > height + 2) {
          particle.y = -2;
        }

        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2,
        );

        context.globalAlpha = particle.opacity;
        context.fillStyle = particleColor;
        context.fill();
      }

      context.globalAlpha = 1;

      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, [
    maxSize,
    minSize,
    particleColor,
    particleDensity,
    speed,
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 z-10 h-full w-full',
        className,
      )}
    />
  );
};

export default SparklesCore;