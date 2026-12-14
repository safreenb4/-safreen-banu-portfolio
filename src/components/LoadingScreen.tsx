import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease out cubic for crisp percentage acceleration then precision settle
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-[#05060A] flex flex-col items-center justify-center px-6 select-none"
          aria-label="Loading portfolio"
        >
          <div className="w-full max-w-sm space-y-6">
            <div className="flex items-baseline justify-between gap-4">
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold tracking-tight text-slate-100">
                  {PROFILE.name}
                </p>
                <p className="text-xs font-mono text-blue-400">{PROFILE.role}</p>
              </div>
              <span className="font-mono text-3xl sm:text-4xl font-medium tracking-tight text-slate-100 tabular-nums">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>

            <div className="h-[2px] w-full bg-slate-800/80 overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-blue-600 via-blue-400 to-slate-200 origin-left transition-transform duration-75"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
