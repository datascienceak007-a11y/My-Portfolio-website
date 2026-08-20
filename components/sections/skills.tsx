'use client';

import { motion } from 'framer-motion';
import { skillGroups } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute left-0 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-brand-cyan/5 blur-[120px]" />

      <div className="container-max">
        <SectionHeading
          eyebrow="Skills"
          title="The tools behind the intelligence"
          description="A focused toolkit spanning machine learning, software engineering, and computer science fundamentals."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-colors hover:border-border/60 sm:p-6"
            >
              <div
                className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${group.color} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-15`}
              />

              <div className="relative">
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${group.color} shadow-lg sm:h-12 sm:w-12`}
                >
                  <group.icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                </div>

                <h3 className="mb-3 font-display text-base font-semibold sm:text-lg">
                  {group.title}
                </h3>

                <ul className="space-y-2">
                  {group.skills.map((skill, i) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.08 + i * 0.03 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground transition-colors group-hover:text-foreground"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-gradient-to-br ${group.color}`}
                      />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
