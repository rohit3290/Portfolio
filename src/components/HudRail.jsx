import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: '00' },
  { id: 'projects', label: '01' },
  { id: 'skills', label: '02' },
  { id: 'about', label: '03' },
  { id: 'contact', label: '04' }
];

export function HudRail() {
  const [active, setActive] = useState('top');
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setPct(Math.round((window.scrollY / max) * 100));

      let current = 'top';
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) current = s.id;
        }
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Section indicator"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3.5 xl:flex"
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            title={s.id.toUpperCase()}
            className="group flex items-center gap-2"
          >
            <span
              className={`font-mono text-[10px] tracking-widest transition ${
                isActive ? 'text-accent opacity-100' : 'text-slate-500 opacity-0 group-hover:opacity-100'
              }`}
            >
              {s.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-6 w-1.5 bg-accent shadow-[0_0_12px_rgba(var(--accent-rgb)/0.9)]'
                  : 'h-1.5 w-1.5 bg-white/25 group-hover:bg-white/60'
              }`}
            />
          </a>
        );
      })}
      <div className="mt-2 font-mono text-[9px] tabular-nums text-slate-500">
        {String(pct).padStart(2, '0')}%
      </div>
    </aside>
  );
}
