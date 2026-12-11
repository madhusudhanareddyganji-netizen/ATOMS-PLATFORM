-- Dormant dedicated role. Never grant membership to the general runtime.
BEGIN;
CREATE ROLE atoms_auth_runtime NOLOGIN NOINHERIT NOBYPASSRLS NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION;
GRANT USAGE ON SCHEMA atoms TO atoms_auth_runtime;
-- Row locking requires UPDATE privilege on at least one column. No UPDATE policy
-- permits mutation: lock policies expose rows but reject every new row.
GRANT SELECT ON atoms.principal, atoms.identity_membership, atoms.identity_credential, atoms.identity_identifier TO atoms_auth_runtime;
GRANT SELECT (id,identity_enabled), UPDATE (identity_enabled) ON atoms.tenant TO atoms_auth_runtime;
GRANT UPDATE (security_version) ON atoms.principal TO atoms_auth_runtime;
GRANT UPDATE (policy_version) ON atoms.identity_membership TO atoms_auth_runtime;
GRANT UPDATE (revoked_at) ON atoms.identity_credential TO atoms_auth_runtime;
CREATE POLICY auth_read ON atoms.principal FOR SELECT TO atoms_auth_runtime USING (kind='business');
CREATE POLICY auth_read ON atoms.identity_membership FOR SELECT TO atoms_auth_runtime USING (true);
CREATE POLICY auth_read ON atoms.identity_credential FOR SELECT TO atoms_auth_runtime USING (EXISTS (SELECT 1 FROM atoms.principal p WHERE p.id=principal_id AND p.kind='business'));
CREATE POLICY auth_read ON atoms.identity_identifier FOR SELECT TO atoms_auth_runtime USING (true);
CREATE POLICY auth_read ON atoms.tenant FOR SELECT TO atoms_auth_runtime USING (true);
GRANT SELECT, INSERT ON atoms.identity_session TO atoms_auth_runtime;
GRANT UPDATE (last_seen,revoked_at) ON atoms.identity_session TO atoms_auth_runtime;
CREATE POLICY auth_session_read ON atoms.identity_session FOR SELECT TO atoms_auth_runtime USING (true);
CREATE POLICY auth_session_insert ON atoms.identity_session FOR INSERT TO atoms_auth_runtime WITH CHECK (revoked_at IS NULL);
CREATE POLICY auth_session_update ON atoms.identity_session FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (true);
GRANT SELECT, INSERT ON atoms.identity_throttle TO atoms_auth_runtime;
GRANT UPDATE (window_start,attempts) ON atoms.identity_throttle TO atoms_auth_runtime;
CREATE POLICY auth_throttle_read ON atoms.identity_throttle FOR SELECT TO atoms_auth_runtime USING (true);
CREATE POLICY auth_throttle_insert ON atoms.identity_throttle FOR INSERT TO atoms_auth_runtime WITH CHECK (true);
CREATE POLICY auth_throttle_update ON atoms.identity_throttle FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (true);
-- Lock visibility requires UPDATE USING; restrictive WITH CHECK prevents mutation.
CREATE POLICY auth_lock ON atoms.principal FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_no_mutation ON atoms.principal AS RESTRICTIVE FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_lock ON atoms.identity_membership FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_no_mutation ON atoms.identity_membership AS RESTRICTIVE FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_lock ON atoms.identity_credential FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_no_mutation ON atoms.identity_credential AS RESTRICTIVE FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_lock ON atoms.tenant FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
CREATE POLICY auth_no_mutation ON atoms.tenant AS RESTRICTIVE FOR UPDATE TO atoms_auth_runtime USING (true) WITH CHECK (false);
COMMIT;
