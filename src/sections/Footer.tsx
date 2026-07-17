import { Github, Linkedin, Mail, Phone, Heart } from 'lucide-react';
import { navLinks, profile } from '../data';

export default function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative mt-12 border-t border-white/5 px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <button
              onClick={() => go('home')}
              className="font-display text-xl font-extrabold heading-gradient"
            >
              {profile.name}
            </button>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              Electronics & Communication Engineer crafting hardware-meets-software solutions in Java, IoT, and renewable energy.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => go(l.id)}
                    className="text-slate-400 transition-colors hover:text-cyanx-300"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Connect
            </h4>
            <div className="flex gap-3">
              {[
                { icon: Github, href: profile.github, label: 'GitHub' },
                { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
                { icon: Phone, href: `tel:${profile.phone}`, label: 'Phone' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-xl glass text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:text-cyanx-300 hover:shadow-glow"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-500">
            Copyright © 2026 {profile.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Built with <Heart size={12} className="text-cyanx-400" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
