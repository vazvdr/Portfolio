'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
}

export default function HyperdriveHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    let animationFrameId = 0;
    let animationStarted = false;
    let speed = 2;

    const isLight = resolvedTheme === 'light';
    const backgroundColor = isLight ? '#ffffff' : '#000000';
    const particleColor = isLight ? '0,0,0' : '255,255,255';

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const isSmallMobile = window.matchMedia('(max-width: 480px)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const maxDpr = isSmallMobile ? 1 : isMobile ? 1.25 : 1.5;
    const devicePixelRatio = Math.min(
      window.devicePixelRatio || 1,
      maxDpr,
    );

    const particleCount = isSmallMobile ? 60 : isMobile ? 90 : 120;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let centerX = width / 2;
    let centerY = height / 2;

    const stars: Star[] = [];

    const createStar = (): Star => ({
      x: Math.random() * width - centerX,
      y: Math.random() * height - centerY,
      z: Math.random() * width,
      pz: width,
    });

    const initStars = () => {
      stars.length = 0;

      for (let i = 0; i < particleCount; i++) {
        stars.push(createStar());
      }
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      centerX = width / 2;
      centerY = height / 2;

      canvas.width = Math.floor(width * devicePixelRatio);
      canvas.height = Math.floor(height * devicePixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0,
      );

      initStars();

      if (!animationStarted) {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const animate = () => {
      if (document.hidden) return;

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        star.z -= speed;

        if (star.z < 1) {
          star.x = Math.random() * width - centerX;
          star.y = Math.random() * height - centerY;
          star.z = width;
          star.pz = star.z;
        }

        const perspective = centerX / star.z;
        const previousPerspective = centerX / star.pz;

        const sx = star.x * perspective + centerX;
        const sy = star.y * perspective + centerY;
        const px = star.x * previousPerspective + centerX;
        const py = star.y * previousPerspective + centerY;

        const depth = 1 - star.z / width;
        const radius = Math.max(0.1, depth * 2.5);
        const opacity = Math.min(1, Math.max(0, depth));

        star.pz = star.z;

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.lineWidth = radius * 2;
        ctx.strokeStyle = `rgba(${particleColor},${opacity})`;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (animationStarted || prefersReducedMotion) return;

      animationStarted = true;
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const distance = Math.abs(event.clientX - centerX);
      speed = 2 + (1 - distance / centerX) * 20;
    };

    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;

      const distance = Math.abs(touch.clientX - centerX);
      speed = 2 + (1 - distance / centerX) * 20;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
        return;
      }

      if (animationStarted) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    resizeCanvas();

    window.addEventListener('resize', resizeCanvas, {
      passive: true,
    });

    window.addEventListener('mousemove', handleMouseMove, {
      passive: true,
    });

    window.addEventListener('touchmove', handleTouchMove, {
      passive: true,
    });

    document.addEventListener(
      'visibilitychange',
      handleVisibilityChange,
    );

    const idleCallback = window.requestIdleCallback;

    if (idleCallback) {
      const idleId = idleCallback(startAnimation, {
        timeout: 1500,
      });

      return () => {
        cancelIdleCallback(idleId);
        cancelAnimationFrame(animationFrameId);

        window.removeEventListener('resize', resizeCanvas);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener(
          'visibilitychange',
          handleVisibilityChange,
        );
      };
    }

    const timeoutId = window.setTimeout(startAnimation, 300);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);

      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange,
      );
    };
  }, [resolvedTheme]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="hero-background absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
}