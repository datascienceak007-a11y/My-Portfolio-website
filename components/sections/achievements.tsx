'use client';

import { motion } from 'framer-motion';
import { achievements } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { Plus } from 'lucide-react';

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones along the way"
          description="A growing collection of certifications, hackathon participation, and academic milestones. Replace the placeholders with your real achievements."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-brand-blue/25 sm:p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/10 transition-colors group-hover:bg-brand-cyan/15 sm:h-10 sm:w-10">
                  <category.icon className="h-4.5 w-4.5 text-brand-cyan sm:h-5 sm:w-5" />
                </div>
                <h3 className="font-display text-sm font-semibold sm:text-base">
                  {category.category}
                </h3>
              </div>

              <ul className="space-y-2">
                {category.items.map((item) => {
                  const isPlaceholder = item.startsWith('[ADD');
                  return (
                    <li
                      key={item}
                      className={
                        isPlaceholder
                          ? 'flex items-center gap-2 text-sm italic text-muted-foreground/50'
                          : 'flex items-center gap-2 text-sm text-muted-foreground'
                      }
                    >
                      {isPlaceholder ? (
                        <Plus className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan" />
                      )}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
