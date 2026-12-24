import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { ProjectArt } from './ProjectArt';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/60 text-slate-300 backdrop-blur-md transition hover:border-accent hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectArt
              variant={project.artVariant || 'orbital'}
              color={project.accentColor || '#00f5d4'}
              title={project.title}
            />

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span
                className="rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                style={{
                  borderColor: `${project.accentColor || '#00f5d4'}55`,
                  color: project.accentColor || '#00f5d4'
                }}
              >
                {project.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300">
                {project.year || '2026'}
              </span>
              {project.metrics && (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-white">
                  {project.metrics}
                </span>
              )}
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="mt-2 text-base font-medium text-slate-300">{project.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{project.description}</p>

            {(project.highlights || []).length > 0 && (
              <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                  Key Engineering Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: project.accentColor || '#00f5d4' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
                Tech Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {(project.techStack || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-void transition hover:scale-[1.03]"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:border-accent/50 hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
