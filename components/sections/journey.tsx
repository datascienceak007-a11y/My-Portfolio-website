'use client';

import { motion } from 'framer-motion';
import { journeySteps, education } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';
import { GraduationCap, BookOpen } from 'lucide-react';

export function Journey() {
  return (
    <section id="journey" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="My Journey"
          title="From first line of code to intelligent systems"
          description="A continuous learning path — each step building on the last, moving toward building production-grade AI."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-brand-blue via-brand-cyan to-transparent sm:left-6" />

              <div className="space-y-6 sm:space-y-8">
                {journeySteps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="relative flex gap-4 sm:gap-6"
                  >
                    {/* Node */}
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card sm:h-12 sm:w-12">
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-blue/15 to-brand-cyan/15" />
                      <step.icon className="relative h-4 w-4 text-brand-blue sm:h-5 sm:w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-0.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-muted-foreground">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-base font-semibold sm:text-lg">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
              className="glass sticky top-24 rounded-xl p-5 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue/10 sm:h-10 sm:w-10">
                  <GraduationCap className="h-4.5 w-4.5 text-brand-blue sm:h-5 sm:w-5" />
                </div>
                <h3 className="font-display text-base font-semibold sm:text-lg">Education</h3>
              </div>

              {education.map((edu) => (
                <div key={edu.degree}>
                  <h4 className="text-sm font-medium text-foreground sm:text-base">{edu.degree}</h4>
                  <p className="mt-1 text-sm text-brand-blue">{edu.institution}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {edu.startYear} — {edu.endYear}
                  </p>

                  <div className="mt-4">
                    <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      <BookOpen className="h-3.5 w-3.5" />
                      Relevant Coursework
                    </div>
                    <ul className="space-y-1.5">
                      {edu.coursework.map((course) => (
                        <li
                          key={course}
                          className="text-sm text-muted-foreground"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
