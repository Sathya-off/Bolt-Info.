import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Code2,
  Star,
  GitFork,
  Users,
  Flame,
  Trophy,
  Eye,
  AlertCircle,
  Loader2,
  BookOpen,
} from 'lucide-react';
import { Section, SectionTitle } from '../components/Section';
import { profile } from '../data';
import { supabase } from '../lib/supabase';

type GhRepo = {
  name: string;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  url: string;
};

type GhData = {
  cached?: boolean;
  username: string;
  profile: {
    name: string;
    login: string;
    avatar_url: string;
    bio: string | null;
    followers: number;
    following: number;
    public_repos: number;
    html_url: string;
  };
  stats: {
    totalStars: number;
    totalForks: number;
    totalContributions: number;
    currentStreak: number;
  };
  topRepos: GhRepo[];
  calendar: number[][];
  fetched_at: string;
};

const levelColor = [
  'bg-white/5',
  'bg-brand-500/30',
  'bg-brand-500/55',
  'bg-brand-500/80',
  'bg-cyanx-400',
];

function useCountUp(value: number, duration = 1200) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return display;
}

function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  delay,
}: {
  icon: typeof Star;
  label: string;
  value: number;
  suffix?: string;
  delay: number;
}) {
  const display = useCountUp(value);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:shadow-glow"
    >
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300">
        <Icon size={20} />
      </div>
      <p className="font-display text-3xl font-extrabold text-slate-100">
        {display}
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
    </motion.div>
  );
}

export default function Stats() {
  const [gh, setGh] = useState<GhData | null>(null);
  const [ghError, setGhError] = useState(false);
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/github-stats?username=${encodeURIComponent(
          profile.githubUsername
        )}`;
        const res = await fetch(apiUrl, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
        });
        if (!res.ok) throw new Error(`github-stats failed (${res.status})`);
        const data = (await res.json()) as GhData & { error?: string };
        if (data.error) throw new Error(data.error);
        setGh(data);
      } catch {
        setGhError(true);
      }
    })();

    (async () => {
      try {
        const { data, error } = await supabase.rpc('increment_visitor');
        if (!error && data) setVisitors(data as number);
        else {
          const { data: row } = await supabase
            .from('visitors')
            .select('count')
            .maybeSingle();
          if (row) setVisitors(row.count);
        }
      } catch {
        setVisitors(null);
      }
    })();
  }, []);

  return (
    <Section id="stats">
      <SectionTitle
        eyebrow="By the numbers"
        title="GitHub & LeetCode Stats"
        subtitle="A snapshot of my coding activity, contributions, and problem-solving journey."
      />

      {/* GitHub stats */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-200">
            <Github size={18} className="text-cyanx-300" />
            <h3 className="font-display text-sm font-bold uppercase tracking-wider">GitHub</h3>
            {gh?.cached && (
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-slate-500">
                cached
              </span>
            )}
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-cyanx-300 hover:underline"
          >
            @{profile.githubUsername}
          </a>
        </div>

        {ghError ? (
          <div className="flex items-center gap-3 rounded-2xl glass p-5 text-sm text-amber-300">
            <AlertCircle size={18} />
            GitHub stats are temporarily unavailable. Visit my{' '}
            <a href={profile.github} target="_blank" rel="noreferrer" className="underline">
              GitHub profile
            </a>{' '}
            directly.
          </div>
        ) : !gh ? (
          <div className="flex items-center gap-3 rounded-2xl glass p-8 text-sm text-slate-400">
            <Loader2 size={18} className="animate-spin text-cyanx-300" />
            Loading live GitHub data...
          </div>
        ) : (
          <>
            {/* Profile header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-4 rounded-2xl glass p-5 shadow-card"
            >
              <img
                src={gh.profile.avatar_url}
                alt={`${gh.profile.login} avatar`}
                className="h-14 w-14 rounded-xl ring-2 ring-cyanx-400/30"
                loading="lazy"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold text-slate-100">
                  {gh.profile.name}
                </p>
                {gh.profile.bio && (
                  <p className="mt-0.5 line-clamp-2 text-xs text-slate-400">{gh.profile.bio}</p>
                )}
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatCard icon={Star} label="Total Stars" value={gh.stats.totalStars} delay={0} />
              <StatCard icon={GitFork} label="Forks" value={gh.stats.totalForks} delay={0.1} />
              <StatCard icon={Users} label="Followers" value={gh.profile.followers} delay={0.2} />
              <StatCard
                icon={Flame}
                label="Current Streak"
                value={gh.stats.currentStreak}
                suffix="d"
                delay={0.3}
              />
            </div>

            {/* Contribution calendar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-5 overflow-x-auto rounded-2xl glass p-5 shadow-card"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {gh.stats.totalContributions} contributions in the last year
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                  Less
                  {levelColor.map((c, i) => (
                    <span key={i} className={`h-2.5 w-2.5 rounded-sm ${c}`} />
                  ))}
                  More
                </div>
              </div>
              <div className="flex gap-[3px]">
                {gh.calendar.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day, di) => (
                      <div
                        key={di}
                        className={`h-2.5 w-2.5 rounded-sm ${levelColor[day]}`}
                        title={`${day === 0 ? 'No' : day} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top repositories */}
            {gh.topRepos.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-5"
              >
                <div className="mb-3 flex items-center gap-2 text-slate-200">
                  <BookOpen size={16} className="text-cyanx-300" />
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider">
                    Top Repositories
                  </h4>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {gh.topRepos.map((r, i) => (
                    <motion.a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.06 }}
                      className="group glass rounded-2xl p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/40 hover:shadow-glow"
                    >
                      <p className="truncate font-display text-sm font-bold text-cyanx-300">
                        {r.name}
                      </p>
                      {r.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-slate-400">{r.description}</p>
                      )}
                      <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500">
                        {r.language && (
                          <span className="inline-flex items-center gap-1">
                            <span className="h-2 w-2 rounded-full bg-cyanx-400" />
                            {r.language}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Star size={11} /> {r.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork size={11} /> {r.forks}
                        </span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* LeetCode stats */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2 text-slate-200">
          <Code2 size={18} className="text-cyanx-300" />
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">LeetCode</h3>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard icon={Code2} label="Problems Solved" value={120} delay={0} />
          <StatCard icon={Trophy} label="Contest Rating" value={1543} delay={0.1} />
          <StatCard icon={Flame} label="Best Streak" value={21} suffix="d" delay={0.2} />
          <StatCard icon={Star} label="Global Rank" value={85} suffix="k" delay={0.3} />
        </div>
        <p className="mt-3 text-center text-[11px] text-slate-500">
          LeetCode stats are illustrative — connect a LeetCode API for live numbers.
        </p>
      </div>

      {/* Visitor counter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto flex max-w-md items-center justify-center gap-4 rounded-2xl glass px-6 py-5 shadow-card"
      >
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-cyanx-500/20 text-cyanx-300">
          <Eye size={22} />
        </div>
        <div>
          <p className="font-display text-2xl font-extrabold text-slate-100">
            {visitors !== null ? visitors.toLocaleString() : '—'}
          </p>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Visitor Count
          </p>
        </div>
      </motion.div>

      <p className="mt-6 text-center text-xs text-slate-500">
        Connect with me on{' '}
        <a href={profile.github} target="_blank" rel="noreferrer" className="text-cyanx-300 hover:underline">
          GitHub
        </a>{' '}
        and{' '}
        <a href={profile.leetcode} target="_blank" rel="noreferrer" className="text-cyanx-300 hover:underline">
          LeetCode
        </a>
      </p>
    </Section>
  );
}
