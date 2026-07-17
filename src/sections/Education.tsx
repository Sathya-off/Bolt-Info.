import { motion } from 'framer-motion';
import { GraduationCap, School } from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { education } from '../data';

export default function Education() {
  return (
    <Section id="education">
      <SectionTitle eyebrow="My journey" title="Education" />

      <div className="relative mx-auto max-w-3xl">
        {/* vertical line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-brand-500/60 via-cyanx-400/40 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

        <div className="space-y-8">
          {education.map((e, i) => {
            const Icon = i === 0 ? GraduationCap : School;
            const right = i % 2 === 1;
            return (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                  right ? 'sm:ml-auto sm:pl-12' : 'sm:pr-12 sm:text-right'
                }`}
              >
                {/* node */}
                <div
                  className={`absolute top-1 grid h-8 w-8 place-items-center rounded-full bg-ink-950 ring-2 ring-cyanx-400/60 left-0 sm:left-auto ${
                    right ? 'sm:-left-4' : 'sm:-right-4'
                  }`}
                >
                  <Icon size={16} className="text-cyanx-300" />
                </div>

                <div className="glass rounded-2xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyanx-300">
                    {e.period}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-100">{e.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{e.org}</p>
                  <p className="mt-3 inline-block rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                    {e.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
