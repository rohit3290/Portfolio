import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Database, Sparkles, Terminal, Zap } from 'lucide-react';
import { ScrambleText } from './ScrambleText';

export function HeroSection({ profile, health, onPulse, onOpenPalette }) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Subtle architectural grid removed for clean open-ocean feel */}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Live availability pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-black/45 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
              {profile?.availability || 'Available for Projects'}
            </span>
          </motion.div>

          {/* Monumental display headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]"
          >
            <ScrambleText text={profile?.headlineLine1 || 'CRAFTING DIGITAL'} />
            <br />
            <span className="text-accent-gradient">
              <ScrambleText text={profile?.headlineLine2 || 'DIMENSIONS'} />
            </span>
          </motion.h1>

          {/* Role & subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            <span className="font-semibold text-white">{profile?.role || 'Full-Stack & 3D Creative Developer'}</span>{' '}
            — {profile?.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-void shadow-[0_0_35px_-5px_rgba(var(--accent-rgb)/0.6)] transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_50px_-5px_rgba(var(--accent-rgb)/0.85)]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="glass-panel inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:border-accent/50 hover:text-accent"
            >
              <span>Get in Touch</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onPulse?.()}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/40 px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-slate-300 backdrop-blur-md transition hover:border-accent/60 hover:text-accent"
            >
              <Zap className="h-3.5 w-3.5 text-accent" />
              Make Wave
            </button>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => onOpenPalette?.()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-6 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500 transition hover:text-accent sm:inline-flex"
          >
            Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-slate-300">Ctrl+K</kbd> for Command Palette
          </motion.button>

          {/* Live full-stack telemetry strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="mt-14 grid max-w-xl grid-cols-3 gap-3"
          >
            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <Sparkles className="h-3 w-3 text-accent" />
                Engine
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                WebGL 3D · 60 FPS
              </div>
            </div>

            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <Terminal className="h-3 w-3 text-accent2" />
                Backend
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                {health?.ok ? `API ${health.dbLatencyMs}ms` : 'Node + Express'}
              </div>
            </div>

            <div className="glass-panel rounded-2xl px-4 py-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <Database className="h-3 w-3 text-accent" />
                Database
              </div>
              <div className="mt-1 truncate font-display text-sm font-semibold text-white">
                {health?.driver?.includes('MongoDB') ? 'MongoDB Atlas' : 'SQLite / MongoDB'}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#projects"
        aria-label="Scroll down to projects"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-accent sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-1.5 w-1 animate-bounce rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
