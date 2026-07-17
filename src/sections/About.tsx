import { motion } from 'framer-motion';
import {
  MapPin,
  GraduationCap,
  Building2,
  CalendarClock,
  Award,
  Sparkles,
} from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { profile } from '../data';

const items = [
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: GraduationCap, label: 'Degree', value: profile.degree },
  { icon: Building2, label: 'College', value: profile.college },
  { icon: CalendarClock, label: 'Expected Graduation', value: profile.graduation },
  { icon: Award, label: 'CGPA', value: profile.cgpa },
];

export default function About() {
  return (
    <Section id="about">
      <SectionTitle eyebrow="Get to know me" title="About Me" />

      <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-7 shadow-card sm:p-9"
        >
          <div className="mb-5 flex items-center gap-2 text-cyanx-300">
            <Sparkles size={18} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">Profile</span>
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-100 sm:text-3xl">
            {profile.name}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {profile.about}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {['Java', 'Embedded Systems', 'IoT', 'AI', 'Renewable Energy', 'Software Engineering'].map(
              (t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                >
                  {t}
                </span>
              )
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <div
                key={it.label}
                className="group glass rounded-2xl p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:shadow-glow"
              >
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300">
                  <Icon size={18} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {it.label}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">{it.value}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </Section>
  );
}
