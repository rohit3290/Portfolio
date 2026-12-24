import React from 'react';
import { ArrowUp } from 'lucide-react';

export function Footer({ profile, health }) {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-black/40 py-10 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 font-display text-xs font-bold text-accent ring-1 ring-accent/40">
          {profile?.monogram || 'RV'}
        </span>
        <div>
          <div className="font-display text-sm font-bold text-white">
            {profile?.name || 'ROHIT VAGHELA'}
          </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              React · Three.js · Node/Express · {health?.driver?.includes('MongoDB') ? 'MongoDB' : 'SQLite/MongoDB'}
            </div>
          </div>
        </div>

        <p className="text-center font-mono text-[11px] text-slate-500">
          © {new Date().getFullYear()} {profile?.fullName || 'Rohit'}. Crafted in 3D WebGL.
        </p>

        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-300 transition hover:border-accent/50 hover:text-accent"
        >
          Top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
