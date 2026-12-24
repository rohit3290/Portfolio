import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection({ projects = [], onSelectProject, onOpenAdmin }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catOk = category === 'All' || p.category === category;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        (p.techStack || []).some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [projects, category, query]);

  return (
    <section id="projects" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-mono text-xs uppercase tracking-[0.28em] text-accent"
            >
              01 / Selected Works
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
            >
              Featured <span className="text-accent-gradient">Projects</span>
            </motion.h2>
            <p className="mt-3 max-w-lg text-sm text-slate-400 sm:text-base">
              Dynamically loaded from the live database. Tilt cards in 3D, filter by discipline, or
              add your own projects via the Admin CMS.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-accent/50 hover:text-accent"
          >
            <Plus className="h-3.5 w-3.5" />
            Manage in Admin CMS
          </button>
        </div>

        {/* Filter bar */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-accent text-void shadow-[0_0_24px_-6px_rgba(var(--accent-rgb)/0.8)]'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or tech..."
              className="w-full rounded-full border border-white/10 bg-black/40 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 backdrop-blur-md transition focus:border-accent/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Cards grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel mt-12 rounded-3xl p-12 text-center">
            <p className="font-display text-lg text-slate-300">No projects match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
              className="mt-4 rounded-full border border-accent/40 px-5 py-2 text-xs font-medium text-accent transition hover:bg-accent/10"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 ${
              filtered.length <= 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={onSelectProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
