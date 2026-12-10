-- Disposable CI only; no fixture credentials or live data.
BEGIN;
DO $$
DECLARE t text;
BEGIN
 FOREACH t IN ARRAY ARRAY['principal','identity_membership','identity_credential','identity_session'] LOOP
  IF NOT EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='atoms' AND c.relname=t AND c.relrowsecurity AND c.relforcerowsecurity) THEN RAISE EXCEPTION 'missing forced RLS'; END IF;
  IF has_table_privilege('atoms_runtime','atoms.'||t,'SELECT,INSERT,UPDATE,DELETE') THEN RAISE EXCEPTION 'unexpected runtime privilege'; END IF;
 END LOOP;
END $$;
ROLLBACK;
