import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Code,
  Palette,
  Braces,
  Database,
  Cpu,
  CircuitBoard,
  FolderGit2,
  Download,
  Mail,
  ArrowDown,
} from 'lucide-react';
import ParticleBg from '../components/ParticleBg';
import { profile, floatingTech } from '../data';

const iconMap: Record<string, typeof Coffee> = {
  Coffee,
  Code,
  Palette,
  Braces,
  Database,
  Cpu,
  CircuitBoard,
};

function useTypewriter(words: string[], speed = 90, pause = 1400) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t: number;
    if (!deleting && text === word) {
      t = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setI((v) => (v + 1) % words.length);
    } else {
      t = window.setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0 -z-10 animated-gradient" />
      <ParticleBg />

      {/* glow blobs */}
      <div className="pointer-events-none absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-brand-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-72 w-72 rounded-full bg-cyanx-500/20 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-lg text-slate-300 sm:text-xl"
          >
            {profile.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-1 font-display text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
          >
            <span className="heading-gradient">{profile.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 flex h-9 items-center font-display text-xl font-semibold text-cyanx-300 sm:text-2xl"
          >
            <span>{typed}</span>
            <span className="ml-1 inline-block h-6 w-[2px] animate-blink bg-cyanx-400" aria-hidden="true" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button onClick={() => scrollTo('projects')} className="btn-primary">
              <FolderGit2 size={18} /> View Projects
            </button>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <Download size={18} /> Download Resume
            </a>
            <button onClick={() => scrollTo('contact')} className="btn-ghost">
              <Mail size={18} /> Contact Me
            </button>
          </motion.div>
        </div>

        {/* Floating tech cluster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md items-center justify-center lg:flex"
        >
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-20 rounded-full border border-white/10" />
          <div className="absolute inset-0 animate-spinSlow rounded-full border border-dashed border-cyanx-400/20" />

          <div className="relative grid h-40 w-40 place-items-center rounded-full glass-strong shadow-glow">
            <div className="font-display text-5xl font-extrabold heading-gradient">SR</div>
          </div>

          {floatingTech.map((t, idx) => {
            const Icon = iconMap[t.icon] ?? Code;
            const angle = (idx / floatingTech.length) * Math.PI * 2;
            const radius = 46;
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            return (
              <motion.div
                key={t.name}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                title={t.name}
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl glass text-cyanx-300 shadow-card transition-transform hover:scale-110 hover:text-cyanx-200">
                  <Icon size={20} />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 transition-colors hover:text-cyanx-300"
        aria-label="Scroll to about"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={22} />
        </motion.div>
      </motion.button>
    </section>
  );
}
