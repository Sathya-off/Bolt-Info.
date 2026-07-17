import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Code2,
  Globe,
  BrainCircuit,
  BarChart3,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { skillGroups } from '../data';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Globe,
  BrainCircuit,
  BarChart3,
  Cpu,
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref}>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-200">{name}</span>
        <span className="text-xs text-slate-500">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyanx-400"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills">
      <SectionTitle
        eyebrow="What I work with"
        title="Technical Skills"
        subtitle="A blend of software craftsmanship and hardware intuition across the engineering stack."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => {
          const Icon = iconMap[group.icon] ?? Code2;
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="group glass rounded-3xl p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-cyanx-400/40 hover:shadow-glow"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300 transition-transform group-hover:scale-110">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-base font-bold text-slate-100">{group.title}</h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((s, si) => (
                  <SkillBar
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    delay={gi * 0.08 + si * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
