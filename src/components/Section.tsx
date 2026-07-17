import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="mb-12 text-center sm:mb-16"
    >
      {eyebrow && (
        <span className="mb-3 inline-block rounded-full border border-cyanx-400/30 bg-cyanx-400/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyanx-300">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
        <span className="heading-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`section-pad relative mx-auto max-w-6xl scroll-mt-24 ${className}`}
    >
      {children}
    </section>
  );
}
