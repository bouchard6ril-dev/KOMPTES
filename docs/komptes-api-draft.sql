CREATE TABLE komptes_private.members (user_id uuid PRIMARY KEY REFERENCES auth.users(id));
ALTER TABLE komptes_private.members ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON komptes_private.members FROM PUBLIC, anon, authenticated;
CREATE FUNCTION public.komptes_read() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE u uuid := auth.uid(); result jsonb;
BEGIN
 IF u IS NULL OR NOT EXISTS (SELECT 1 FROM komptes_private.members WHERE user_id=u) THEN RAISE EXCEPTION 'Access denied' USING ERRCODE='42501'; END IF;
 SELECT jsonb_build_object('revision',revision,'payload',payload,'updated_at',updated_at) INTO result FROM komptes_private.budgets WHERE user_id=u;
 RETURN coalesce(result,'{"revision":0,"payload":null}'::jsonb);
END $$;
CREATE FUNCTION public.komptes_write(expected_revision bigint, budget jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE u uuid := auth.uid(); result jsonb;
BEGIN
 IF u IS NULL OR NOT EXISTS (SELECT 1 FROM komptes_private.members WHERE user_id=u) THEN RAISE EXCEPTION 'Access denied' USING ERRCODE='42501'; END IF;
 IF expected_revision IS NULL OR expected_revision < 0 OR budget IS NULL THEN RAISE EXCEPTION 'Invalid input' USING ERRCODE='22023'; END IF;
 IF expected_revision=0 THEN
 INSERT INTO komptes_private.budgets(user_id,payload) VALUES(u,budget) ON CONFLICT DO NOTHING RETURNING jsonb_build_object('revision',revision,'updated_at',updated_at) INTO result;
 ELSE
 UPDATE komptes_private.budgets SET payload=budget,revision=revision+1,updated_at=now() WHERE user_id=u AND revision=expected_revision RETURNING jsonb_build_object('revision',revision,'updated_at',updated_at) INTO result;
 END IF;
 RETURN coalesce(result,'{"conflict":true}'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.komptes_read() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.komptes_write(bigint,jsonb) FROM PUBLIC, anon, authenticated;
-- Keep disabled pending validation; no members and no client execute grants.
