/*
# Portfolio visitor counter and contact messages

1. New Tables
- `visitors`: tracks total visitor count with a single row counter pattern
  - `id` (int, primary key, always 1)
  - `count` (bigint, total visits)
  - `updated_at` (timestamptz)
- `contact_messages`: stores submissions from the portfolio contact form
  - `id` (uuid, primary key)
  - `name` (text, sender name)
  - `email` (text, sender email)
  - `subject` (text, message subject)
  - `message` (text, message body)
  - `created_at` (timestamptz)

2. Security
- Enable RLS on both tables.
- `visitors`: public read + insert (anon, authenticated) so the anon-key client can increment and read the counter. No update/delete from the client; increments happen via a SECURITY DEFINER function.
- `contact_messages`: public insert (anyone can submit a message); no read/update/delete from the client to keep messages private to the owner.

3. Notes
- `increment_visitor()` is a SECURITY DEFINER function that atomically bumps the counter and returns the new count. It inserts the seed row if missing. This avoids RLS complications on UPDATE.
- Idempotent: safe to re-run.
*/

CREATE TABLE IF NOT EXISTS visitors (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  count bigint NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_read_visitors" ON visitors;
CREATE POLICY "anon_read_visitors" ON visitors FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_visitors" ON visitors;
CREATE POLICY "anon_insert_visitors" ON visitors FOR INSERT
  TO anon, authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_messages" ON contact_messages;
CREATE POLICY "anon_insert_messages" ON contact_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

CREATE OR REPLACE FUNCTION increment_visitor()
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count bigint;
BEGIN
  INSERT INTO visitors (id, count) VALUES (1, 1)
    ON CONFLICT (id) DO UPDATE
      SET count = visitors.count + 1, updated_at = now()
    RETURNING count INTO new_count;
  RETURN new_count;
END;
$$;