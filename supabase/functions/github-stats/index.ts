import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const username = url.searchParams.get('username')?.trim();

  if (!username) {
    return json(400, { error: 'Missing "username" query parameter.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });

  // Check cache freshness
  const { data: cached } = await supabase
    .from('github_cache')
    .select('data, fetched_at')
    .eq('username', username)
    .maybeSingle();

  if (cached && Date.now() - new Date(cached.fetched_at).getTime() < CACHE_TTL_MS) {
    return json(200, { cached: true, ...cached.data });
  }

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-edge-function',
  };

  const ghToken = Deno.env.get('GITHUB_TOKEN');
  if (ghToken) headers.Authorization = `Bearer ${ghToken}`;

  try {
    // 1. User profile
    const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
      headers,
    });
    if (!userRes.ok) {
      const errBody = await userRes.json().catch(() => ({}));
      return json(userRes.status, {
        error: `GitHub user fetch failed (${userRes.status})`,
        detail: errBody,
      });
    }
    const user = await userRes.json();

    // 2. Repos (max 100, sorted by updated)
    const reposRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
      { headers }
    );
    const repos = reposRes.ok ? await reposRes.json() : [];

    const ownRepos = Array.isArray(repos)
      ? repos.filter((r: any) => !r.fork)
      : [];

    const totalStars = ownRepos.reduce((sum: number, r: any) => sum + (r.stargazers_count || 0), 0);
    const totalForks = ownRepos.reduce((sum: number, r: any) => sum + (r.forks_count || 0), 0);

    const topRepos = ownRepos
      .map((r: any) => ({
        name: r.name,
        description: r.description,
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        language: r.language,
        url: r.html_url,
        updated_at: r.updated_at,
      }))
      .sort((a: any, b: any) => b.stars - a.stars)
      .slice(0, 6);

    // 3. Contribution activity (last year of events)
    const eventsRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=100`,
      { headers }
    );
    const events = eventsRes.ok ? await eventsRes.json() : [];

    const today = new Date();
    const dayMs = 24 * 60 * 60 * 1000;
    const yearAgo = new Date(today.getTime() - 365 * dayMs);

    const contributions: Record<string, number> = {};
    let totalContribs = 0;

    if (Array.isArray(events)) {
      for (const ev of events) {
        const created = ev.created_at ? new Date(ev.created_at) : null;
        if (!created || created < yearAgo) continue;
        const key = created.toISOString().slice(0, 10);
        const weight = ev.payload?.commits?.length || 1;
        contributions[key] = (contributions[key] || 0) + weight;
        totalContribs += weight;
      }
    }

    // Build a 53-week x 7-day calendar grid seeded from contributions
    const calendar: number[][] = [];
    for (let w = 0; w < 53; w++) {
      const days: number[] = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(today.getTime() - (53 - w) * 7 * dayMs + d * dayMs);
        const key = date.toISOString().slice(0, 10);
        const c = contributions[key] || 0;
        days.push(c === 0 ? 0 : c < 3 ? 1 : c < 6 ? 2 : c < 10 ? 3 : 4);
      }
      calendar.push(days);
    }

    // Current streak (consecutive days up to today with activity)
    let streak = 0;
    for (let i = 0; i < 400; i++) {
      const d = new Date(today.getTime() - i * dayMs);
      const key = d.toISOString().slice(0, 10);
      if (contributions[key]) streak++;
      else if (i > 0) break; // allow today to be empty without breaking
    }

    const payload = {
      username,
      profile: {
        name: user.name || user.login,
        login: user.login,
        avatar_url: user.avatar_url,
        bio: user.bio,
        followers: user.followers || 0,
        following: user.following || 0,
        public_repos: user.public_repos || 0,
        html_url: user.html_url,
      },
      stats: {
        totalStars,
        totalForks,
        totalContributions: totalContribs,
        currentStreak: streak,
      },
      topRepos,
      calendar,
      fetched_at: new Date().toISOString(),
    };

    // Upsert cache (service role bypasses RLS)
    await supabase
      .from('github_cache')
      .upsert({ username, data: payload, fetched_at: new Date().toISOString() });

    return json(200, { cached: false, ...payload });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return json(500, { error: 'GitHub fetch failed', detail: message });
  }
});
