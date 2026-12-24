import React, { useEffect, useState } from 'react';
import { Command, Lock, Menu, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { sound } from '../lib/sound';

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' }
];

export function Navbar({ profile, onOpenAdmin, onOpenPalette, onPulse, soundEnabled, onToggleSound }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { palette, palettes, setPaletteId } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel border-white/15 shadow-2xl'
              : 'border border-white/5 bg-black/20 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent ring-1 ring-accent/40">
              {profile?.monogram || 'RV'}
            </span>
            <span>{profile?.name || 'ROHIT VAGHELA'}</span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Live Nature Scene Switcher (Coast / Forest / Lake) */}
            <div
              className="hidden items-center gap-1 rounded-full border border-white/12 bg-black/35 p-1 backdrop-blur-md sm:flex"
              title="Switch Nature Scenery Theme"
            >
              {palettes.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPaletteId(p.id);
                    onPulse?.();
                  }}
                  aria-label={`Switch theme to ${p.fullName || p.name}`}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    palette.id === p.id
                      ? palette.mode === 'light'
                        ? 'bg-emerald-700/15 text-emerald-950 shadow-sm ring-1 ring-emerald-700/30'
                        : 'bg-white/18 text-white shadow-sm ring-1 ring-white/25'
                      : palette.mode === 'light'
                        ? 'text-slate-600 hover:bg-emerald-900/10 hover:text-emerald-950'
                        : 'text-slate-300/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: p.swatch || p.accent }}
                  />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onPulse?.()}
              title="Create Ocean Wave Ripple"
              aria-label="Create Ocean Wave Ripple"
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-accent transition hover:border-accent/60 hover:bg-accent/15 sm:flex"
            >
              <Zap className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              title={soundEnabled ? 'Mute UI Audio' : 'Enable Sci-Fi Audio'}
              aria-label={soundEnabled ? 'Mute UI Audio' : 'Enable Sci-Fi Audio'}
              className={`hidden h-8 w-8 items-center justify-center rounded-full border transition sm:flex ${
                soundEnabled
                  ? 'border-accent/50 bg-accent/15 text-accent'
                  : 'border-white/10 bg-white/[0.04] text-slate-400 hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenPalette?.();
              }}
              title="Command Palette (Ctrl+K)"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-accent/50 hover:text-accent lg:flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                onOpenAdmin?.();
              }}
              className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-200 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="glass-panel mt-2 flex flex-col gap-1 rounded-3xl p-3 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-white/10 px-4 pt-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                3D Theme
              </span>
              <div className="flex items-center gap-2">
                {palettes.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaletteId(p.id)}
                    aria-label={p.name}
                    className={`h-4 w-4 rounded-full ${
                      palette.id === p.id ? 'ring-2 ring-white ring-offset-2 ring-offset-void' : ''
                    }`}
                    style={{ backgroundColor: p.accent }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
