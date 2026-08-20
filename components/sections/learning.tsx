'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { learningTopics } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function Learning() {
  return (
    <section id="learning" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Learning"
          title="Things I'm Learning"
          description="Active areas of study — each card will eventually link to articles, notes, and deep dives as I document my journey."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningTopics.map((topic, idx) => {
            const isPlaceholder = !topic.articleUrl || topic.articleUrl.startsWith('[ADD');
            return (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand-blue/25 sm:p-6"
              >
                {/* Hover glow */}
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand-blue/5 blur-2xl transition-opacity group-hover:bg-brand-cyan/12" />

                <div className="relative">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue/10 to-brand-cyan/10 ring-1 ring-border sm:h-12 sm:w-12">
                    <topic.icon className="h-5 w-5 text-brand-blue sm:h-6 sm:w-6" />
                  </div>

                  <h3 className="font-display text-base font-semibold sm:text-lg">
                    {topic.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {topic.description}
                  </p>

                  <div className="mt-4">
                    {isPlaceholder ? (
                      <span className="inline-flex items-center gap-1 text-xs italic text-muted-foreground/50">
                        Article coming soon
                      </span>
                    ) : (
                      <a
                        href={topic.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors hover:text-brand-cyan"
                      >
                        Read article
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
