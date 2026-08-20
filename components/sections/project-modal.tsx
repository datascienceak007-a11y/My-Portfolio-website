'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Target, Lightbulb, Boxes, Wrench, BarChart3, Mountain, GraduationCap } from 'lucide-react';
import { isConfigured, type Project } from '@/lib/data';

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

type DetailSection = {
  icon: typeof Target;
  label: string;
  key: keyof Project['detail'];
};

const detailSections: DetailSection[] = [
  { icon: Target, label: 'Overview', key: 'overview' },
  { icon: Lightbulb, label: 'Problem', key: 'problem' },
  { icon: Lightbulb, label: 'Solution', key: 'solution' },
  { icon: Boxes, label: 'Approach', key: 'approach' },
  { icon: Wrench, label: 'Architecture', key: 'architecture' },
  { icon: BarChart3, label: 'Results', key: 'results' },
  { icon: Mountain, label: 'Challenges', key: 'challenges' },
  { icon: GraduationCap, label: 'What I Learned', key: 'learned' },
];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  React.useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 border-b border-border bg-card/95 p-6 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {project.shortDescription}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8 p-6">
              {/* Detail sections */}
              {detailSections.map((section) => {
                const content = project.detail[section.key];
                if (!content) return null;
                const isPlaceholder = typeof content === 'string' && content.startsWith('[ADD');

                return (
                  <div key={section.key}>
                    <div className="mb-3 flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue/10">
                        <section.icon className="h-4 w-4 text-brand-blue" />
                      </div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                        {section.label}
                      </h3>
                    </div>
                    <p
                      className={
                        isPlaceholder
                          ? 'ml-10 text-sm italic text-muted-foreground/60'
                          : 'ml-10 text-sm leading-relaxed text-muted-foreground'
                      }
                    >
                      {content}
                    </p>
                  </div>
                );
              })}

              {/* Technologies */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-violet/10">
                    <Wrench className="h-4 w-4 text-brand-violet" />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                    Technologies
                  </h3>
                </div>
                <div className="ml-10 flex flex-wrap gap-2">
                  {project.detail.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-secondary/50 px-3 py-1.5 text-sm font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(isConfigured(project.githubUrl) || isConfigured(project.liveUrl)) && (
                <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                  {isConfigured(project.githubUrl) && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand-blue/50 hover:text-brand-blue"
                    >
                      <Github className="h-4 w-4" />
                      View on GitHub
                    </a>
                  )}
                  {isConfigured(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-blue/20 transition-shadow hover:shadow-xl hover:shadow-brand-blue/30"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
