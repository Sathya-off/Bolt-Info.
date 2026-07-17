/*
# GitHub stats cache

1. New Tables
- `github_cache`: stores cached GitHub API responses per username to avoid hitting
  GitHub's unauthenticated rate limit (60 req/hr per IP) on every visitor.
  - `username` (text, primary key)
  - `data` (jsonb, the aggregated GitHub response)
  - `fetched_at` (timestamptz)

2. Security
- Enable RLS on `github_cache`.
- Allow anon + authenticated to SELECT (read cache) so the anon-key frontend can read.
- No INSERT/UPDATE/DELETE from the client: writes happen only from the edge function
  using the service-role key (which bypasses RLS). This keeps the cache append-only
  from the client's perspective.

3. Notes
- Idempotent: safe to re-run.
- TTL is enforced in the edge function (1 hour), not in the schema.
*/

CREATE TABLE IF NOT EXISTS github_cache (
  username text PRIMARY KEY,
  data jsonb NOT NULL,
  fetched_at timestamptz DEFAULT now()
);

ALTER TABLE github_cache ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_github_cache" ON github_cache;
CREATE POLICY "anon_read_github_cache" ON github_cache FOR SELECT
  TO anon, authenticated USING (true);