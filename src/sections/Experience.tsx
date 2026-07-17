import { motion } from 'framer-motion';
import { Briefcase, Building2, CheckCircle2, Wifi } from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { experience } from '../data';

export default function Experience() {
  return (
    <Section id="experience">
      <SectionTitle eyebrow="Where I've contributed" title="Experience" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl overflow-hidden rounded-3xl glass p-7 shadow-card sm:p-9"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300">
              <Briefcase size={22} />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-100">{experience.role}</h3>
              <p className="text-sm text-slate-400">{experience.org}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
              <Building2 size={12} /> Dataview Analytics
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
              <Wifi size={12} /> {experience.type}
            </span>
          </div>
        </div>

        <div className="my-6 h-px w-full bg-white/5" />

        <ul className="grid gap-3 sm:grid-cols-2">
          {experience.responsibilities.map((r) => (
            <li key={r} className="flex gap-2.5 text-sm text-slate-300">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-cyanx-400" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </Section>
  );
}
