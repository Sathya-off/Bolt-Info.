import { motion } from 'framer-motion';
import { Award, Trophy, BadgeCheck } from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { certifications, achievements } from '../data';

export default function Certifications() {
  return (
    <Section id="certifications">
      <SectionTitle eyebrow="Recognition" title="Certifications & Achievements" />

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-slate-100">
            <BadgeCheck size={20} className="text-cyanx-300" /> Certifications
          </h3>
          <div className="grid gap-4">
            {certifications.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-start gap-4 rounded-2xl glass p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:shadow-glow"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300 transition-transform group-hover:scale-110">
                  <Award size={20} />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-slate-100">{c.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{c.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-slate-100">
            <Trophy size={20} className="text-cyanx-300" /> Achievements
          </h3>
          <div className="grid gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={a}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex items-center gap-4 rounded-2xl glass p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:shadow-glow"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-amber-500/10 text-amber-300 transition-transform group-hover:scale-110">
                  <Trophy size={20} />
                </div>
                <p className="text-sm font-medium text-slate-200">{a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
