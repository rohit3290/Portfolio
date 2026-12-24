import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SkillOrbitScene } from './SkillOrbitScene';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

export function SkillsSection({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const categories = useMemo(() => {
    const set = new Set(skills.map((s) => s.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [skills]);

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="relative z-10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs uppercase tracking-[0.28em] text-accent"
          >
            02 / Interactive 3D Matrix
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Skills &amp; <span className="text-accent-gradient">Tech Orbit</span>
          </motion.h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Drag the 3D constellation to explore every technology powering this full-stack stack —
            synced straight from the database.
          </p>
        </div>

        {/* Filter pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setSelectedSkill(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                activeCategory === cat
                  ? 'bg-accent text-void shadow-[0_0_24px_-6px_rgba(var(--accent-rgb)/0.75)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive 3D Skill Orbit */}
          <div className="glass-panel relative overflow-hidden rounded-3xl p-4 lg:col-span-6">
            <WebGLErrorBoundary>
              <SkillOrbitScene
                skills={skills}
                activeCategory={activeCategory}
                onSelectSkill={setSelectedSkill}
              />
            </WebGLErrorBoundary>
          </div>

          {/* Proficiency breakdown */}
          <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">
                {selectedSkill ? selectedSkill.name : `${activeCategory} Capabilities`}
              </h3>
              <span className="font-mono text-xs text-accent">
                {visibleSkills.length} Skills
              </span>
            </div>

            {selectedSkill && (
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-accent/30 bg-accent/10 px-4 py-2.5 text-xs">
                <span className="text-slate-200">
                  Selected from 3D Orbit: <strong className="text-white">{selectedSkill.name}</strong> ({selectedSkill.category})
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="font-mono uppercase tracking-wider text-accent hover:underline"
                >
                  Clear
                </button>
              </div>
            )}

            <div className="mt-6 grid max-h-[360px] grid-cols-1 gap-4 overflow-y-auto pr-1 sm:grid-cols-2">
              {visibleSkills.map((skill, idx) => {
                const isSelected = selectedSkill?.id === skill.id;
                return (
                  <motion.button
                    type="button"
                    key={skill.id}
                    onClick={() => setSelectedSkill(skill)}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: Math.min(idx * 0.03, 0.25) }}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-accent/60 bg-accent/10'
                        : 'border-white/8 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-white">{skill.name}</span>
                      <span className="font-mono text-xs text-slate-400">{skill.level}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${skill.color || '#00f5d4'}, #ffffff)`
                        }}
                      />
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {skill.category}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
