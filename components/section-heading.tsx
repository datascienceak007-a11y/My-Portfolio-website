'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={cn('flex flex-col gap-2.5', className)}
    >
      <span className="inline-flex w-fit items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-brand-blue sm:text-sm">
        <span className="h-px w-6 bg-brand-blue/40 sm:w-8" />
        {eyebrow}
      </span>
      <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
