'use client';

import { motion } from 'framer-motion';
import { Github, Star, GitFork, GitCommit, FolderGit2, ExternalLink } from 'lucide-react';
import { githubInfo } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

const languageColors: Record<string, string> = {
  Python: 'bg-brand-blue',
  TypeScript: 'bg-brand-cyan',
  JavaScript: 'bg-amber-500',
  Jupyter: 'bg-brand-violet',
};

export function GitHubSection() {
  const isPlaceholder = githubInfo.username.startsWith('[YOUR');

  return (
    <section id="github" className="section-padding relative">
      <div className="absolute right-0 top-1/4 -z-10 h-[400px] w-[400px] rounded-full bg-brand-cyan/5 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Open Source"
          title="Code, Experiments & Open Source"
          description="A developer dashboard view of my GitHub — repositories, contributions, and experiments in AI/ML and software engineering."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="gradient-border p-5 sm:p-6"
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-blue to-brand-cyan shadow-lg sm:h-16 sm:w-16">
                <Github className="h-7 w-7 text-white sm:h-8 sm:w-8" />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold sm:text-lg">
                  {isPlaceholder ? '[YOUR GITHUB USERNAME]' : githubInfo.username}
                </h3>
                <a
                  href={githubInfo.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-brand-blue hover:text-brand-cyan"
                >
                  View Profile
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="rounded-lg border border-border bg-card/40 p-2.5 text-center sm:p-3">
                <div className="flex items-center justify-center">
                  <FolderGit2 className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-1.5 font-display text-lg font-semibold text-foreground sm:text-xl">
                  {githubInfo.repositoryCount}
                </p>
                <p className="text-xs text-muted-foreground">Repos</p>
              </div>
              <div className="rounded-lg border border-border bg-card/40 p-2.5 text-center sm:p-3">
                <div className="flex items-center justify-center">
                  <GitCommit className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-1.5 font-display text-lg font-semibold text-foreground sm:text-xl">
                  {githubInfo.contributions}
                </p>
                <p className="text-xs text-muted-foreground">Commits</p>
              </div>
              <div className="rounded-lg border border-border bg-card/40 p-2.5 text-center sm:p-3">
                <div className="flex items-center justify-center">
                  <Star className="h-4 w-4 text-muted-foreground" />
                </div>
                <p className="mt-1.5 font-display text-lg font-semibold text-foreground sm:text-xl">
                  {githubInfo.stars}
                </p>
                <p className="text-xs text-muted-foreground">Stars</p>
              </div>
            </div>
          </motion.div>

          {/* Top repositories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass h-full rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-emerald/10">
                  <GitFork className="h-4.5 w-4.5 text-brand-emerald" />
                </div>
                <h3 className="font-display text-base font-semibold">
                  Top Repositories
                </h3>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {githubInfo.topRepos.map((repo, i) => {
                  const isRepoPlaceholder = repo.name.startsWith('[REPO');
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.08 }}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card/40 p-3 sm:p-4 transition-colors hover:border-brand-blue/25"
                    >
                      <div className="flex-1 min-w-0">
                        <h4 className="truncate text-sm font-semibold text-foreground">
                          {repo.name}
                        </h4>
                        <p
                          className={
                            isRepoPlaceholder
                              ? 'mt-0.5 truncate text-xs italic text-muted-foreground/50'
                              : 'mt-0.5 truncate text-xs text-muted-foreground'
                          }
                        >
                          {repo.description}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${languageColors[repo.language] ?? 'bg-muted-foreground'}`}
                          />
                          <span className="text-xs text-muted-foreground">
                            {repo.language}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Star className="h-3.5 w-3.5" />
                          {repo.stars}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 flex h-16 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground/50 sm:h-20">
                Contribution graph will appear here once connected to the GitHub
                API
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
