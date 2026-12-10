-- D01.2: dormant identity storage. No runtime grants or live activation.
BEGIN;
CREATE TABLE atoms.principal (
 id uuid PRIMARY KEY,
 kind text NOT NULL CHECK (kind IN ('platform','business','customer','device')),
 state text NOT NULL CHECK (state IN ('pending','active','suspended','revoked')),
 security_version integer NOT NULL DEFAULT 1 CHECK (security_version > 0),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE (id,kind)
);
CREATE TABLE atoms.identity_membership (
 tenant_id uuid NOT NULL REFERENCES atoms.tenant(id),
 principal_id uuid NOT NULL,
 principal_kind text NOT NULL DEFAULT 'business' CHECK (principal_kind = 'business'),
 state text NOT NULL CHECK (state IN ('pending','active','suspended','revoked')),
 policy_version integer NOT NULL DEFAULT 1 CHECK (policy_version > 0),
 PRIMARY KEY (tenant_id,principal_id),
 FOREIGN KEY (principal_id,principal_kind) REFERENCES atoms.principal(id,kind)
);
CREATE TABLE atoms.identity_credential (
 id uuid PRIMARY KEY,
 principal_id uuid NOT NULL REFERENCES atoms.principal(id),
 password_hash text NOT NULL CHECK (length(password_hash) BETWEEN 40 AND 512 AND password_hash LIKE '$argon2id$%'),
 created_at timestamptz NOT NULL DEFAULT now(),
 revoked_at timestamptz,
 CHECK (revoked_at IS NULL OR revoked_at >= created_at)
);
CREATE UNIQUE INDEX identity_one_password ON atoms.identity_credential(principal_id) WHERE revoked_at IS NULL;
CREATE TABLE atoms.identity_session (
 id uuid PRIMARY KEY,
 principal_id uuid NOT NULL REFERENCES atoms.principal(id),
 token_digest bytea NOT NULL UNIQUE CHECK (octet_length(token_digest)=32),
 security_version integer NOT NULL CHECK (security_version > 0),
 created_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL,
 revoked_at timestamptz,
 CHECK (expires_at > created_at),
 CHECK (revoked_at IS NULL OR revoked_at >= created_at)
);
CREATE INDEX identity_session_principal ON atoms.identity_session(principal_id);
ALTER TABLE atoms.principal ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.principal FORCE ROW LEVEL SECURITY;
REVOKE ALL ON atoms.principal FROM PUBLIC, atoms_runtime;
ALTER TABLE atoms.identity_membership ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_membership FORCE ROW LEVEL SECURITY;
REVOKE ALL ON atoms.identity_membership FROM PUBLIC, atoms_runtime;
ALTER TABLE atoms.identity_credential ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_credential FORCE ROW LEVEL SECURITY;
REVOKE ALL ON atoms.identity_credential FROM PUBLIC, atoms_runtime;
ALTER TABLE atoms.identity_session ENABLE ROW LEVEL SECURITY;
ALTER TABLE atoms.identity_session FORCE ROW LEVEL SECURITY;
REVOKE ALL ON atoms.identity_session FROM PUBLIC, atoms_runtime;
COMMIT;
