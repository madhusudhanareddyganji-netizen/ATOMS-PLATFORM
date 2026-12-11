-- Disposable PostgreSQL only. Fail closed on missing runtime capabilities.
BEGIN;
INSERT INTO atoms.tenant(id,name,identity_enabled) VALUES ('10000000-0000-0000-0000-000000000001','Fixture',true);
INSERT INTO atoms.principal(id,kind,state) VALUES ('20000000-0000-0000-0000-000000000001','business','active'),('20000000-0000-0000-0000-000000000002','platform','active');
INSERT INTO atoms.identity_membership(tenant_id,principal_id,state) VALUES ('10000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','active');
INSERT INTO atoms.identity_credential(id,principal_id,password_hash) VALUES ('30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','$argon2id$fixture-not-a-real-password-hash-000000');
SET LOCAL ROLE atoms_auth_runtime;
DO $$ DECLARE n integer; BEGIN
 IF EXISTS (SELECT 1 FROM atoms.principal WHERE kind='platform') THEN RAISE EXCEPTION 'platform visibility'; END IF;
 IF pg_has_role('atoms_runtime','atoms_auth_runtime','MEMBER') THEN RAISE EXCEPTION 'general runtime inherits auth role'; END IF;
 UPDATE atoms.principal SET security_version=2 WHERE id='20000000-0000-0000-0000-000000000001';
 GET DIAGNOSTICS n=ROW_COUNT;
 IF n<>0 THEN RAISE EXCEPTION 'identity mutation allowed'; END IF;
 PERFORM p.id FROM atoms.principal p JOIN atoms.identity_membership m ON m.principal_id=p.id JOIN atoms.tenant t ON t.id=m.tenant_id JOIN atoms.identity_credential k ON k.principal_id=p.id WHERE p.id='20000000-0000-0000-0000-000000000001' AND t.identity_enabled FOR SHARE OF p,m,t,k;
 GET DIAGNOSTICS n=ROW_COUNT;
 IF n<>1 THEN RAISE EXCEPTION 'required identity row locking unavailable'; END IF;
END $$;
ROLLBACK;
