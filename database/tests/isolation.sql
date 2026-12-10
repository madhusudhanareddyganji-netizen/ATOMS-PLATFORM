-- Disposable CI database only; executed as PostgreSQL superuser.
BEGIN;
INSERT INTO atoms.tenant VALUES ('00000000-0000-0000-0000-000000000001','A'),('00000000-0000-0000-0000-000000000002','B');
INSERT INTO atoms.facility VALUES ('00000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000003','A'),('00000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000003','B');
SET LOCAL ROLE atoms_runtime;
DO $$ BEGIN IF (SELECT count(*) FROM atoms.tenant) <> 0 OR (SELECT count(*) FROM atoms.facility) <> 0 THEN RAISE EXCEPTION 'missing scope leaked'; END IF; END $$;
SELECT set_config('atoms.tenant_id','00000000-0000-0000-0000-000000000001',true);
DO $$ BEGIN IF (SELECT count(*) FROM atoms.tenant) <> 1 OR (SELECT count(*) FROM atoms.facility) <> 1 OR EXISTS (SELECT 1 FROM atoms.facility WHERE name='B') THEN RAISE EXCEPTION 'scope leaked'; END IF; IF has_table_privilege(current_user,'atoms.facility','INSERT') THEN RAISE EXCEPTION 'write granted'; END IF; END $$;
ROLLBACK;
