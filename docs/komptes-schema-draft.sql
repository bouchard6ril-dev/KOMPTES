-- Draft only. Do not execute in production before recovery and staging gates.
BEGIN;
CREATE SCHEMA komptes_private;
REVOKE ALL ON SCHEMA komptes_private FROM PUBLIC, anon, authenticated;
CREATE TABLE komptes_private.budgets (
 user_id uuid PRIMARY KEY REFERENCES auth.users(id),
 revision bigint NOT NULL DEFAULT 1 CHECK (revision > 0),
 payload jsonb NOT NULL CHECK (jsonb_typeof(payload) = 'object' AND payload @> '{"demo":false}'::jsonb AND jsonb_typeof(payload->'items') IS NOT DISTINCT FROM 'array' AND jsonb_typeof(payload->'gains') IS NOT DISTINCT FROM 'array' AND octet_length(payload::text) <= 1048576),
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE komptes_private.budgets ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE komptes_private.budgets FROM PUBLIC, anon, authenticated;
-- No client grants or exposed schema changes. Server API not yet implemented.
COMMIT;
