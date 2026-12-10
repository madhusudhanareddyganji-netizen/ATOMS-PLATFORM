-- Run only in a dedicated empty ATOMS development/test database as migration owner.
BEGIN;
CREATE ROLE atoms_runtime NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
CREATE SCHEMA atoms;
REVOKE ALL ON SCHEMA atoms FROM PUBLIC;
CREATE TABLE atoms.tenant (id uuid PRIMARY KEY, name text NOT NULL CHECK (length(name) BETWEEN 1 AND 200));
CREATE TABLE atoms.facility (tenant_id uuid NOT NULL REFERENCES atoms.tenant(id), id uuid NOT NULL, name text NOT NULL CHECK (length(name) BETWEEN 1 AND 200), PRIMARY KEY (tenant_id,id));
ALTER TABLE atoms.tenant ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.tenant FORCE ROW LEVEL SECURITY;
ALTER TABLE atoms.facility ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.facility FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_read ON atoms.tenant FOR SELECT TO atoms_runtime USING (id = nullif(current_setting('atoms.tenant_id',true),'')::uuid);
CREATE POLICY facility_read ON atoms.facility FOR SELECT TO atoms_runtime USING (tenant_id = nullif(current_setting('atoms.tenant_id',true),'')::uuid);
GRANT USAGE ON SCHEMA atoms TO atoms_runtime;
GRANT SELECT ON atoms.tenant, atoms.facility TO atoms_runtime;
COMMIT;
