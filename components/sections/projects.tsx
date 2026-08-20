'use client';

import * as React from 'react';
import { projects, type Project } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { ProjectCard } from './project-card';
import { ProjectModal } from './project-modal';

export function Projects() {
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute right-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-brand-blue/5 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Real systems, built to solve real problems"
          description="A selection of projects spanning recommendation systems, predictive modeling, and applied machine learning. Click any project for a deep dive."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
              index={index}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
