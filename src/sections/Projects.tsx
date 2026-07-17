import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CalendarClock, CheckCircle2, Tag } from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { projects, type ProjectCategory } from '../data';

const categories: ProjectCategory[] = ['All', 'Web', 'Hardware', 'AI'];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('All');
  const visible = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <Section id="projects">
      <SectionTitle
        eyebrow="Things I've built"
        title="Projects"
        subtitle="From AI-powered scheduling to renewable energy harvesting — engineering that solves real problems."
      />

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === c
                ? 'text-ink-950'
                : 'text-slate-300 hover:text-cyanx-300'
            }`}
          >
            {filter === c && (
              <motion.span
                layoutId="project-filter"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-brand-400 to-cyanx-400"
              />
            )}
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="group relative overflow-hidden rounded-3xl glass p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-cyanx-400/40 hover:shadow-glow"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyanx-500/10 blur-3xl transition-opacity group-hover:opacity-100 opacity-0" />

              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyanx-400/30 bg-cyanx-400/5 px-3 py-1 text-xs font-semibold text-cyanx-300">
                    <Tag size={12} /> {p.category}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-100">
                    {p.title}
                  </h3>
                </div>
              </div>

              <div className="mb-4 flex items-center gap-2 text-xs text-slate-400">
                <CalendarClock size={14} className="text-cyanx-300" />
                {p.duration}
              </div>

              {p.award && (
                <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
                  <Award size={14} /> {p.award}
                </div>
              )}

              <ul className="space-y-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyanx-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
