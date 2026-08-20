'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, Film, TrendingUp, Folder, ImageIcon } from 'lucide-react';
import { isConfigured, type Project } from '@/lib/data';
import { cn } from '@/lib/utils';

type ProjectCardProps = {
  project: Project;
  onOpen: (project: Project) => void;
  index: number;
};

const projectIcons: Record<string, typeof Film> = {
  'movie-recommendation': Film,
  'house-price-prediction': TrendingUp,
};

export function ProjectCard({ project, onOpen, index }: ProjectCardProps) {
  const Icon = projectIcons[project.id] ?? Folder;
  const isFeatured = project.featured;
  const hasGithub = isConfigured(project.githubUrl);
  const hasLiveDemo = isConfigured(project.liveUrl);
  const hasImage = isConfigured(project.image);

  if (isFeatured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-brand-blue/25 md:col-span-2"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr]">
          {/* Visual area */}
          <button
            onClick={() => onOpen(project)}
            className="relative h-44 overflow-hidden bg-gradient-to-br from-secondary/40 to-card text-left md:h-auto"
          >
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/8 blur-3xl transition-opacity duration-500 group-hover:bg-brand-cyan/12" />

            {hasImage ? (
              <Image
                src={project.image as string}
                alt={`${project.name} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
                unoptimized={(project.image as string).startsWith('http')}
              />
            ) : (
              <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue/15 to-brand-cyan/15 ring-1 ring-border transition-transform duration-500 group-hover:scale-105 sm:h-16 sm:w-16">
                  <Icon className="h-7 w-7 text-brand-blue sm:h-8 sm:w-8" />
                </div>
                <span className="flex items-center gap-1 text-xs text-muted-foreground/60">
                  <ImageIcon className="h-3 w-3" />
                  Add project screenshot
                </span>
              </div>
            )}

            <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-4 py-2 text-sm font-medium text-foreground">
                View Details
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan px-3 py-1 text-xs font-medium text-white shadow-lg">
              Featured
            </span>
          </button>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
              {project.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.shortDescription}
            </p>

            <div className="mt-3 rounded-lg border border-border/50 bg-secondary/20 p-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Problem Solved
              </p>
              <p className="mt-1 text-sm text-foreground/80">
                {project.problemSolved}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border bg-card/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 6 && (
                <span className="rounded-md border border-border bg-card/40 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  +{project.technologies.length - 6}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-center gap-3 pt-1">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors',
                  !hasGithub ? 'hidden' : 'hover:border-brand-blue/40 hover:text-brand-blue'
                )}
                onClick={(e) => !hasGithub && e.preventDefault()}
              >
                <Github className="h-4 w-4" />
                Code
              </a>
              {hasLiveDemo && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors',
                    'hover:border-brand-blue/40 hover:text-brand-blue'
                  )}
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              <button
                onClick={() => onOpen(project)}
                className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Details
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-brand-blue/25"
    >
      {/* Visual area */}
      <button
        onClick={() => onOpen(project)}
        className="relative h-36 overflow-hidden bg-gradient-to-br from-secondary/40 to-card text-left"
      >
        <div className="absolute inset-0 bg-grid opacity-20" />
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-blue/8 blur-3xl transition-opacity duration-500 group-hover:bg-brand-cyan/12" />

        {hasImage ? (
          <Image
            src={project.image as string}
            alt={`${project.name} screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
            unoptimized={(project.image as string).startsWith('http')}
          />
        ) : (
          <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/15 to-brand-cyan/15 ring-1 ring-border transition-transform duration-500 group-hover:scale-105">
              <Icon className="h-6 w-6 text-brand-blue" />
            </div>
            <span className="flex items-center gap-1 text-xs text-muted-foreground/50">
              <ImageIcon className="h-3 w-3" />
              Add project screenshot
            </span>
          </div>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/80 px-3.5 py-1.5 text-sm font-medium text-foreground">
            View Details
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold tracking-tight sm:text-lg">
          {project.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="mt-3 rounded-lg border border-border/50 bg-secondary/20 p-2.5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Problem Solved
          </p>
          <p className="mt-1 text-sm text-foreground/80">
            {project.problemSolved}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-card/40 px-2 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded-md border border-border bg-card/40 px-2 py-0.5 text-xs font-medium text-muted-foreground">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2.5 pt-1">
          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          )}
          {hasLiveDemo && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm font-medium transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Demo
            </a>
          )}
          <button
            onClick={() => onOpen(project)}
            className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Details
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
