'use client';

import { motion } from 'framer-motion';
import { Code2, Trophy, GitBranch, ExternalLink, Hash } from 'lucide-react';
import { problemSolving } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function ProblemSolving() {
  const isPlaceholderCount = problemSolving.problemsSolved.startsWith('[ADD');
  const isPlaceholderUser = problemSolving.leetCodeUsername.startsWith('[YOUR');

  return (
    <section id="problem-solving" className="section-padding relative">
      <div className="absolute left-1/2 top-0 -z-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-brand-cyan/5 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Problem Solving"
          title="Sharpening the algorithmic edge"
          description="Consistent practice on LeetCode — building strong fundamentals in data structures, algorithms, and problem-solving patterns."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
          {/* Stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="gradient-border p-5 sm:p-6 lg:col-span-1"
          >
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/10">
                <Trophy className="h-4.5 w-4.5 text-brand-cyan" />
              </div>
              <h3 className="font-display text-base font-semibold">LeetCode Stats</h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Username
                </p>
                <p className="mt-1 font-mono text-sm text-foreground">
                  {problemSolving.leetCodeUsername}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Problems Solved
                </p>
                <p
                  className={
                    isPlaceholderCount
                      ? 'mt-1 font-display text-2xl font-semibold italic text-muted-foreground/40 sm:text-3xl'
                      : 'mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl'
                  }
                >
                  {problemSolving.problemsSolved}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Primary Language
                </p>
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md border border-border bg-card/40 px-2.5 py-1">
                  <span className="h-2 w-2 rounded-full bg-brand-blue" />
                  <span className="text-sm text-foreground">{problemSolving.primaryLanguage}</span>
                </div>
              </div>
            </div>

            <a
              href={problemSolving.leetCodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan transition-colors hover:text-brand-blue"
            >
              View Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Topics + Activity card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="glass h-full rounded-xl p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/10">
                  <Code2 className="h-4.5 w-4.5 text-brand-blue" />
                </div>
                <h3 className="font-display text-base font-semibold">
                  Topics I Practice
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {problemSolving.topics.map((topic, i) => (
                  <motion.div
                    key={topic}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className="flex items-center gap-2 rounded-lg border border-border bg-card/40 px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-brand-blue/30 hover:text-foreground"
                  >
                    <Hash className="h-3 w-3 shrink-0 text-brand-blue/50" />
                    {topic}
                  </motion.div>
                ))}
              </div>

              {/* Activity placeholder */}
              <div className="mt-5 border-t border-border pt-5">
                <div className="mb-3 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-brand-emerald" />
                  <h4 className="text-sm font-semibold text-foreground">
                    Activity
                  </h4>
                </div>
                <div className="flex h-20 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground/50">
                  GitHub &amp; LeetCode activity graph will appear here once
                  connected to APIs
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
