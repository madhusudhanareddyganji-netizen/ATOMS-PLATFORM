BEGIN;
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['identity_identifier','identity_throttle'] LOOP
 IF NOT EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='atoms' AND c.relname=t AND c.relrowsecurity AND c.relforcerowsecurity) THEN RAISE EXCEPTION 'missing forced RLS'; END IF;
 IF has_table_privilege('atoms_runtime','atoms.'||t,'SELECT,INSERT,UPDATE,DELETE') THEN RAISE EXCEPTION 'unexpected runtime grant'; END IF;
 END LOOP;
 IF EXISTS (SELECT 1 FROM atoms.tenant WHERE identity_enabled) THEN RAISE EXCEPTION 'identity unexpectedly enabled'; END IF;
END $$;
ROLLBACK;
