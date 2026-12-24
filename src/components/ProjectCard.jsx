import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { ProjectArt } from './ProjectArt';

export function ProjectCard({ project, index, onOpen }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.3) }}
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        onClick={() => onOpen(project)}
        role="button"
        tabIndex={0}
        data-cursor="interactive"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(project);
          }
        }}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl glass-panel p-5 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:border-white/25 hover:shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          project.featured ? 'ring-1 ring-accent/25' : ''
        }`}
      >
        {project.featured && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[1px] rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `linear-gradient(125deg, ${project.accentColor || '#00f5d4'}55, transparent 40%, ${project.accentColor || '#00f5d4'}35)`
            }}
          />
        )}
        {/* Dynamic spotlight glare */}
        <div
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, ${project.accentColor || '#00f5d4'}22, transparent 60%)`
          }}
        />

        <div className="relative">
          <ProjectArt
            variant={project.artVariant || 'orbital'}
            color={project.accentColor || '#00f5d4'}
            title={project.title}
          />
          <div className="absolute left-3 top-3 flex items-center gap-2">
            <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-md">
              {project.category}
            </span>
            {project.featured && (
              <span
                className="inline-flex items-center gap-1 rounded-full border bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md"
                style={{
                  borderColor: `${project.accentColor || '#00f5d4'}66`,
                  color: project.accentColor || '#00f5d4'
                }}
              >
                <Star className="h-2.5 w-2.5 fill-current" />
                Featured
              </span>
            )}
          </div>
          {project.metrics && (
            <span className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
              {project.metrics}
            </span>
          )}
        </div>

        <div className="relative mt-5 flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-xl font-bold tracking-tight text-white transition group-hover:text-accent">
              {project.title}
            </h3>
            <span className="mt-1 shrink-0 font-mono text-xs text-slate-500">
              {project.year || '2026'}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
            {project.tagline}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {(project.techStack || []).slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/8 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
            {(project.techStack || []).length > 4 && (
              <span className="rounded-lg border border-white/8 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-slate-400">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between pt-5 text-xs font-medium">
            <span className="font-mono uppercase tracking-wider text-slate-400 transition group-hover:text-white">
              Inspect Case Study
            </span>
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-white transition duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-void"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
