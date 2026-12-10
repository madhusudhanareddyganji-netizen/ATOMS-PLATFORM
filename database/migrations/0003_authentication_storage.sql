-- Dormant storage extension. Empty identity sessions required; no runtime grants.
BEGIN;
ALTER TABLE atoms.tenant ADD COLUMN identity_enabled boolean NOT NULL DEFAULT false;
ALTER TABLE atoms.identity_session ADD COLUMN tenant_id uuid NOT NULL,
 ADD COLUMN policy_version integer NOT NULL CHECK (policy_version > 0),
 ADD COLUMN last_seen timestamptz NOT NULL DEFAULT now(),
 ADD FOREIGN KEY (tenant_id,principal_id) REFERENCES atoms.identity_membership(tenant_id,principal_id),
 ADD CHECK (last_seen >= created_at AND last_seen < expires_at);
CREATE TABLE atoms.identity_identifier (
 tenant_id uuid NOT NULL, principal_id uuid NOT NULL, identifier text NOT NULL CHECK (length(identifier) BETWEEN 1 AND 254),
 PRIMARY KEY (tenant_id,identifier), FOREIGN KEY (tenant_id,principal_id) REFERENCES atoms.identity_membership(tenant_id,principal_id));
CREATE TABLE atoms.identity_throttle (
 bucket bytea PRIMARY KEY CHECK (octet_length(bucket)=32), window_start timestamptz NOT NULL, attempts integer NOT NULL CHECK (attempts > 0));
ALTER TABLE atoms.identity_identifier ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_identifier FORCE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_throttle ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_throttle FORCE ROW LEVEL SECURITY;
REVOKE ALL ON atoms.identity_identifier,atoms.identity_throttle FROM PUBLIC,atoms_runtime;
COMMIT;
