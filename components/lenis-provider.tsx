'use client';

import { useEffect } from 'react';

interface LenisProviderProps {
  children: React.ReactNode;
}

export default function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    try {
      // Dynamically import Lenis to avoid SSR issues
      import('lenis').then(({ default: Lenis }) => {
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: 'vertical',
          gestureDirection: 'vertical',
          lerp: 0.1,
          wheelMultiplier: 1,
          touchMultiplier: 2,
          infinite: false,
        });

        let animationFrameId: number;

        const raf = (time: number) => {
          lenis.raf(time);
          animationFrameId = requestAnimationFrame(raf);
        };

        animationFrameId = requestAnimationFrame(raf);

        // Cleanup function
        const cleanup = () => {
          cancelAnimationFrame(animationFrameId);
          lenis.destroy();
        };

        // Store cleanup for later
        (window as any).__lenisCleanup = cleanup;
      });
    } catch (error) {
      console.error('Failed to load Lenis:', error);
    }

    return () => {
      if ((window as any).__lenisCleanup) {
        (window as any).__lenisCleanup();
      }
    };
  }, []);

  return <>{children}</>;
}
