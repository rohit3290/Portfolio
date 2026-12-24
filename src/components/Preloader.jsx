import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-white/10" />
              <div className="absolute inset-0 rounded-full border-t-2 border-accent animate-spin" />
              <div className="absolute inset-2.5 rounded-full border-b-2 border-accent2 animate-spin-slow" />
              <span className="font-display text-xl font-bold tracking-tight text-white">RV</span>
            </div>

            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-slate-400">
                Loading Portfolio
              </p>
              <div className="mt-3 font-display text-5xl font-bold tabular-nums text-accent-gradient">
                {String(progress).padStart(3, '0')}%
              </div>
            </div>

            <div className="h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent via-white to-accent2 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
