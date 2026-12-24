import React, { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return undefined;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let hovering = false;
    let raf = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target.closest('a, button, input, textarea, select, [data-cursor="interactive"]');
      hovering = Boolean(target);
    };

    const render = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(${hovering ? 0.5 : 1})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${hovering ? 1.65 : 1})`;
        ringRef.current.style.borderColor = hovering
          ? 'rgba(var(--accent-rgb) / 0.85)'
          : 'rgba(255, 255, 255, 0.35)';
        ringRef.current.style.backgroundColor = hovering
          ? 'rgba(var(--accent-rgb) / 0.08)'
          : 'transparent';
      }
      raf = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[150] h-2 w-2 rounded-full bg-accent shadow-[0_0_16px_rgba(var(--accent-rgb)/0.9)] transition-transform duration-75"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[149] h-9 w-9 rounded-full border border-white/30 transition-[border-color,background-color] duration-200"
      />
    </>
  );
}
