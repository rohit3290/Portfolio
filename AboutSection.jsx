import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, Database, Globe, GraduationCap, Layers, MapPin, Server } from 'lucide-react';
import { InteractiveTerminal } from './InteractiveTerminal';

export function AboutSection({ profile, health, projects, skills, onPulse, onOpenAdmin }) {
  const stats = profile?.stats || [
    { label: 'Projects Built', value: '18+' },
    { label: 'Core Technologies', value: '16+' },
    { label: 'API Uptime Goal', value: '99.9%' },
    { label: 'Target Frame Rate', value: '60 FPS' }
  ];

  return (
    <section id="about" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-7 sm:p-10 lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-accent">
              03 / About &amp; Architecture
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineering with <span className="text-accent-gradient">visual impact</span>.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300/90">
              {profile?.bio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {profile?.location || 'Gujarat, India'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5">
                <Globe className="h-3.5 w-3.5 text-accent2" />
                Full-Stack Ready · Global Deployment
              </span>
            </div>

            {/* Experience & Education (Recruiter Highlight) */}
            {(profile?.experience?.length > 0 || profile?.education) && (
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(profile?.experience || []).map((exp, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-4"
                  >
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-accent">
                      <Briefcase className="h-3.5 w-3.5" />
                      Experience · {exp.period || 'Internship'}
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-white">
                      {exp.org}
                    </div>
                    <div className="text-xs font-medium text-slate-300">{exp.role}</div>
                    {exp.detail && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {exp.detail}
                      </p>
                    )}
                  </div>
                ))}
                {profile?.education && (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-accent2">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Education
                    </div>
                    <div className="mt-1.5 font-display text-sm font-bold text-white">
                      {profile.education}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      Information &amp; Communication Technology
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Stats grid */}
            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/8 bg-white/[0.03] p-4"
                >
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Live Full-Stack Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent2">
                  Live Stack Monitor
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {health?.ok ? 'API Online' : 'Connecting'}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                Full-Stack Architecture
              </h3>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white">Frontend Layer</div>
                    <div className="truncate font-mono text-[11px] text-slate-400">
                      React 18 · Three.js · GLSL · Tailwind
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent2/15 text-accent2">
                    <Server className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white">Backend REST API</div>
                    <div className="truncate font-mono text-[11px] text-slate-400">
                      Node.js · Express.js · Auth JWT · CRUD
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Database className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white">Database Engine</div>
                    <div className="truncate font-mono text-[11px] text-slate-400">
                      {health?.driver || 'MongoDB (Mongoose) / SQLite'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/8 bg-black/40 px-4 py-3 font-mono text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-accent" />
                DB Latency: <strong className="text-white">{health?.dbLatencyMs ?? '--'}ms</strong>
              </span>
              <span>
                Records: <strong className="text-white">{health?.stats ? health.stats.projects + health.stats.skills : '--'}</strong>
              </span>
            </div>
          </motion.div>
        </div>

        <InteractiveTerminal
          profile={profile}
          projects={projects}
          skills={skills}
          onPulse={onPulse}
          onOpenAdmin={onOpenAdmin}
        />
      </div>
    </section>
  );
}
