import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Command,
  FolderKanban,
  Lock,
  Palette,
  Search,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  Zap
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { sound } from '../lib/sound';

export function CommandPalette({
  open,
  onClose,
  projects = [],
  onSelectProject,
  onOpenAdmin,
  onPulse,
  soundEnabled,
  onToggleSound
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const { palettes, setPaletteId } = useTheme();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = useMemo(() => {
    const base = [
      {
        id: 'nav-top',
        group: 'Navigate',
        label: 'Go to Hero / Home',
        icon: ArrowRight,
        run: () => {
          document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Explore Projects',
        icon: FolderKanban,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Open 3D Skill Orbit',
        icon: Sparkles,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'nav-terminal',
        group: 'Navigate',
        label: 'Launch Live API Terminal',
        icon: Terminal,
        run: () => {
          document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Send a Contact Message',
        icon: ArrowRight,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
      {
        id: 'fx-pulse',
        group: '3D Controls',
        label: 'Trigger 3D Core Hyper-Pulse Shockwave',
        icon: Zap,
        run: () => onPulse?.()
      },
      {
        id: 'fx-sound',
        group: '3D Controls',
        label: soundEnabled ? 'Mute Sci-Fi UI Audio' : 'Enable Sci-Fi UI Audio',
        icon: soundEnabled ? VolumeX : Volume2,
        run: () => onToggleSound?.()
      },
      {
        id: 'admin',
        group: 'System',
        label: 'Open Admin CMS Dashboard',
        icon: Lock,
        run: () => onOpenAdmin?.()
      },
      ...palettes.map((p) => ({
        id: `theme-${p.id}`,
        group: '3D Theme',
        label: `Switch Palette → ${p.name}`,
        icon: Palette,
        color: p.accent,
        run: () => {
          setPaletteId(p.id);
          onPulse?.();
        }
      })),
      ...projects.slice(0, 6).map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Inspect: ${p.title}`,
        icon: FolderKanban,
        color: p.accentColor,
        run: () => onSelectProject?.(p)
      }))
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [query, projects, palettes, setPaletteId, onOpenAdmin, onSelectProject, onPulse, soundEnabled, onToggleSound]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-start justify-center bg-black/75 p-4 pt-[14vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-xl overflow-hidden rounded-3xl border-white/15 shadow-[0_32px_120px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 text-accent" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or 3D theme..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <kbd className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <div className="p-8 text-center font-mono text-xs text-slate-500">
                  No matching commands found.
                </div>
              ) : (
                actions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        sound.click();
                        item.run();
                        onClose();
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left transition hover:bg-white/[0.07]"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-black/40"
                          style={{ color: item.color || 'var(--accent-hex)' }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm text-slate-200">{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-black/35 px-5 py-2.5 font-mono text-[10px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" /> Quick Actions
              </span>
              <span>Press Ctrl + K anytime</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
