import React, { useRef, useState } from 'react';
import { Terminal as TermIcon, CornerDownLeft } from 'lucide-react';
import { api } from '../lib/api';
import { useTheme } from '../context/ThemeContext';
import { sound } from '../lib/sound';

const INITIAL_LINES = [
  { type: 'sys', text: 'ROHIT OS v3.0 — WebGL + Express Full-Stack Shell' },
  { type: 'sys', text: 'Type "help" to list interactive commands (try "status" or "pulse").' }
];

export function InteractiveTerminal({ profile, projects = [], skills = [], onPulse, onOpenAdmin }) {
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  const { setPaletteId } = useTheme();

  const push = (entries) => {
    setLines((prev) => [...prev, ...entries]);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 20);
  };

  const runCommand = async (raw) => {
    const cmd = raw.trim();
    if (!cmd) return;
    sound.click();

    const lower = cmd.toLowerCase();
    const out = [{ type: 'cmd', text: `rohit@3d:~$ ${cmd}` }];

    if (lower === 'clear') {
      setLines(INITIAL_LINES);
      return;
    }

    if (lower === 'help') {
      out.push(
        { type: 'out', text: 'whoami       → Developer bio & role' },
        { type: 'out', text: 'projects     → List projects from live database' },
        { type: 'out', text: 'skills       → Summary of 3D orbit skills' },
        { type: 'out', text: 'status       → Live ping GET /api/health' },
        { type: 'out', text: 'pulse        → Fire 3D core hyper-pulse shockwave' },
        { type: 'out', text: 'theme <name> → meadow | coast | forest | lake' },
        { type: 'out', text: 'admin        → Open Admin CMS Dashboard' },
        { type: 'out', text: 'clear        → Clear terminal output' }
      );
    } else if (lower === 'whoami') {
      out.push({
        type: 'accent',
        text: `${profile?.fullName || 'Rohit'} — ${profile?.role || 'Full-Stack & 3D Developer'} (${profile?.location || 'Gujarat, India'})`
      });
      out.push({ type: 'out', text: profile?.availability || 'Available for projects' });
    } else if (lower === 'projects') {
      projects.forEach((p, idx) => {
        out.push({ type: 'out', text: `[0${idx + 1}] ${p.title} (${p.category}) — ${p.metrics || p.year}` });
      });
    } else if (lower === 'skills') {
      const top = skills.slice(0, 8).map((s) => `${s.name} (${s.level}%)`).join(' · ');
      out.push({ type: 'out', text: `${skills.length} nodes loaded: ${top}` });
    } else if (lower === 'status') {
      push(out);
      try {
        const { data, latencyMs } = await api.health();
        push([
          {
            type: 'accent',
            text: `200 OK · ${data.driver} · DB ${data.dbLatencyMs}ms · RTT ${latencyMs}ms · Projects:${data.stats.projects} Skills:${data.stats.skills}`
          }
        ]);
      } catch (err) {
        push([{ type: 'err', text: `API ERROR: ${err.message}` }]);
      }
      return;
    } else if (lower === 'pulse') {
      onPulse?.();
      out.push({ type: 'accent', text: '⚡ Shockwave dispatched to WebGL neural core.' });
    } else if (lower.startsWith('theme ')) {
      const target = lower.replace('theme ', '').trim();
      if (['meadow', 'coast', 'forest', 'lake'].includes(target)) {
        setPaletteId(target);
        onPulse?.();
        out.push({ type: 'accent', text: `Nature scenery switched → ${target.toUpperCase()}` });
      } else {
        out.push({ type: 'err', text: 'Unknown theme. Use: meadow | coast | forest | lake' });
      }
    } else if (lower === 'admin') {
      onOpenAdmin?.();
      out.push({ type: 'accent', text: 'Launching Admin CMS overlay...' });
    } else {
      out.push({ type: 'err', text: `Command not found: "${cmd}". Type "help".` });
    }

    push(out);
  };

  return (
    <div
      id="terminal"
      className="glass-panel mt-8 overflow-hidden rounded-3xl border-white/12"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-black/45 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <TermIcon className="h-3.5 w-3.5 text-accent" />
            interactive-terminal.sh
          </span>
        </div>
        <div className="hidden gap-1.5 sm:flex">
          {['status', 'theme meadow', 'theme coast', 'theme forest'].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => runCommand(chip)}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 transition hover:border-accent/50 hover:text-accent"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-56 space-y-1.5 overflow-y-auto bg-[#040507]/85 p-5 font-mono text-xs leading-relaxed">
        {lines.map((line, i) => (
          <div
            key={i}
            className={
              line.type === 'cmd'
                ? 'text-white'
                : line.type === 'accent'
                  ? 'text-accent'
                  : line.type === 'err'
                    ? 'text-rose-400'
                    : line.type === 'sys'
                      ? 'text-slate-500'
                      : 'text-slate-300'
            }
          >
            {line.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const val = input;
          setInput('');
          runCommand(val);
        }}
        className="flex items-center gap-2 border-t border-white/10 bg-black/55 px-5 py-3 font-mono text-xs"
      >
        <span className="text-accent">rohit@3d:~$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'status', 'pulse'..."
          className="flex-1 bg-transparent text-white placeholder-slate-600 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Run command"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300 hover:border-accent/50 hover:text-accent"
        >
          Run <CornerDownLeft className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}
