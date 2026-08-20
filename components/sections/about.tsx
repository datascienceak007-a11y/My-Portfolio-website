'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Zap, UserRound } from 'lucide-react';
import { aboutInfo, personalInfo, isConfigured } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="About"
          title="Engineering intelligence, one system at a time"
        />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="gradient-border flex flex-col items-center justify-center p-5 text-center sm:p-6 lg:col-span-1"
          >
            <div className="relative flex aspect-square w-full max-w-[220px] items-center justify-center overflow-hidden rounded-2xl border border-border bg-secondary/30">
              {isConfigured(personalInfo.profilePhoto) ? (
                <Image
                  src={personalInfo.profilePhoto}
                  alt={`${personalInfo.name} profile photo`}
                  fill
                  sizes="(max-width: 1024px) 220px, 18vw"
                  className="object-cover"
                  unoptimized={personalInfo.profilePhoto.startsWith('http')}
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-muted-foreground">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue/10">
                    <UserRound className="h-7 w-7 text-brand-blue/70" />
                  </div>
                  <span className="text-sm font-medium">Add Profile Photo</span>
                </div>
              )}
            </div>
            <p className="mt-4 max-w-[220px] text-xs leading-relaxed text-muted-foreground">
              Add a local image path or image URL in the central portfolio configuration.
            </p>
          </motion.div>
          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="gradient-border h-full p-5 sm:p-6 md:p-8">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
                {aboutInfo.description}
              </p>

              <div className="mt-6 sm:mt-8">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground sm:text-sm">
                  Building expertise across
                </h4>
                <div className="flex flex-wrap gap-2">
                  {aboutInfo.focusAreas.map((area, i) => (
                    <motion.span
                      key={area}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                      className="rounded-lg border border-border bg-card/40 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-brand-blue/40 hover:text-foreground sm:text-sm"
                    >
                      {area}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Currently learning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass relative h-full overflow-hidden rounded-xl p-5 sm:p-6 md:p-8">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-brand-cyan/8 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/10 sm:h-10 sm:w-10">
                    <Zap className="h-4 w-4 text-brand-cyan sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold sm:text-lg">
                    Currently learning
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {aboutInfo.currentlyLearning.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-cyan/60 sm:h-4 sm:w-4" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
