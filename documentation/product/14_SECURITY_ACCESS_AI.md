# Volume 14 — Security, Access & AI Governance

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-14-001 — Access policy model

Proposed specification group: SEC-01. Proposed; not implemented.

- **Workspaces and workflow:** App, module, page, subpage, feature, action, field, data scope and conditional execution; explicit deny precedence
- **Individual proposed authorities:** view policy; propose grant; propose deny; approve policy; revoke grant
- **Security:** Server deny default; entitlement and grant both necessary
- **Offline:** Signed expiring allowlist
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-001-001:** Direct API denied without grant
- **Dependencies:** REQ-08-010; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-002 — Position and assignment studio

Proposed specification group: SEC-02. Proposed; not implemented.

- **Workspaces and workflow:** Custom positions, FOH/BOH templates, effective dates, multiple facilities and access review
- **Individual proposed authorities:** create position; assign position; review access; revoke assignment
- **Security:** Templates never grants; no self escalation
- **Offline:** No privileged changes offline
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-002-001:** Expired assignment denied
- **Dependencies:** REQ-09-002; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-003 — Action and field authorities

Proposed specification group: SEC-03. Proposed; not implemented.

- **Workspaces and workflow:** Separate view/create/edit/delete eligible drafts/approve/print/export/share; masking and sensitive field permissions
- **Individual proposed authorities:** view field; edit field; approve action; export; print; share
- **Security:** Enforce on API, jobs, reports, AI and connectors
- **Offline:** Only approved cached fields
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-003-001:** Masked field absent from export
- **Dependencies:** REQ-08-010; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Effective permission preview, change impact analysis and explicit revocation handling including offline expiry.

## REQ-14-004 — Conditional approvals

Proposed specification group: SEC-04. Proposed; not implemented.

- **Workspaces and workflow:** Amount limits, anti-splitting, independent approval, temporary delegation, transaction-specific override
- **Individual proposed authorities:** request approval; approve; reject; delegate; revoke delegation
- **Security:** No approval bypass of denial, entitlement or security
- **Offline:** High-risk approvals online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-004-001:** Self approval denied
- **Dependencies:** REQ-09-011; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-005 — Identity and sessions

Proposed specification group: SEC-05. Proposed; not implemented.

- **Workspaces and workflow:** MFA, passkeys, recovery, SSO candidate, scoped PIN switch, session revocation and step-up
- **Individual proposed authorities:** enroll factor; revoke session; request recovery; approve recovery
- **Security:** Rate limits, credential stuffing defense and recovery verification
- **Offline:** Expiring scoped sessions
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-005-001:** Revoked session denied online
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-006 — Tenant and support isolation

Proposed specification group: SEC-06. Proposed; not implemented.

- **Workspaces and workflow:** Tenant/entity checks, scoped cache, storage, jobs and exports; time-limited masked support access
- **Individual proposed authorities:** request support; approve support; end support; review access
- **Security:** No unrestricted Super Admin customer access; defense in depth
- **Offline:** No support elevation offline
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-006-001:** Cross-tenant access denied
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-007 — Application and API security

Proposed specification group: SEC-07. Proposed; not implemented.

- **Workspaces and workflow:** Validation, injection, XSS, CSRF, SSRF, IDOR, upload limits, rate limiting and abuse monitoring
- **Individual proposed authorities:** review alert; configure approved limit; quarantine upload
- **Security:** Fail closed; no arbitrary URL fetch or executable upload
- **Offline:** Local validation plus server revalidation
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-007-001:** Malicious input rejected
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-008 — Data privacy and cryptography

Proposed specification group: SEC-08. Proposed; not implemented.

- **Workspaces and workflow:** Encryption in transit/at rest, key rotation, secrets, retention, deletion requests, legal holds and masking
- **Individual proposed authorities:** request data; approve export; rotate key; review retention
- **Security:** Least privilege; no sensitive logs; legal holds preserved
- **Offline:** Encrypted scoped cache
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-008-001:** Unauthorized export denied
- **Dependencies:** REQ-06-001; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-009 — Transaction and fraud protection

Proposed specification group: SEC-09. Proposed; not implemented.

- **Workspaces and workflow:** Exact money, immutable journals, idempotency, refund bounds, cash variance and independent bank changes
- **Individual proposed authorities:** review anomaly; request correction; approve reversal; review variance
- **Security:** No autonomous accusation or punishment; separate payment release
- **Offline:** Bounded operations only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-009-001:** Concurrent refund bounded
- **Dependencies:** REQ-11-010; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-010 — Device and offline security

Proposed specification group: SEC-10. Proposed; not implemented.

- **Workspaces and workflow:** Unique enrollment, signed updates, encrypted queue, expiry, clock anomalies, revocation and recovery
- **Individual proposed authorities:** enroll device; revoke device; review queue; approve reconciliation
- **Security:** No offline privilege changes; preserve unsynced events
- **Offline:** Revocation effective on reconnect or expiry
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-010-001:** Expired grant blocks new events
- **Dependencies:** REQ-11-014; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-011 — Integration security

Proposed specification group: SEC-11. Proposed; not implemented.

- **Workspaces and workflow:** Scoped OAuth/service accounts, signed webhooks, replay defense, mapping and reconciliation
- **Individual proposed authorities:** create connector; approve scope; rotate credential; revoke connector
- **Security:** No connector bypass or unrestricted writes
- **Offline:** Cloud sync independent of offline cache
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-011-001:** Replay cannot duplicate event
- **Dependencies:** REQ-08-011; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-012 — Infrastructure and supply chain

Proposed specification group: SEC-12. Proposed; not implemented.

- **Workspaces and workflow:** Separate environments, least privilege, dependency and secret scanning, SBOM, signed releases, WAF and monitoring
- **Individual proposed authorities:** review scan; approve release; quarantine build; rollback release
- **Security:** No production secrets in tests; independent release gate
- **Offline:** Signed updates only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-012-001:** Untrusted build rejected
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Privileged access management, just-in-time access, DDoS protection and vulnerability disclosure procedures.

## REQ-14-013 — Audit and detection

Proposed specification group: SEC-13. Proposed; not implemented.

- **Workspaces and workflow:** Tamper-evident audit, correlation IDs, security alerts, access review and restricted evidence
- **Individual proposed authorities:** view audit; export audit; acknowledge alert; investigate
- **Security:** Redact secrets; audit access itself
- **Offline:** Durable local audit queue
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-013-001:** Unauthorized audit alteration detected
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-014 — Incident response and recovery

Proposed specification group: SEC-14. Proposed; not implemented.

- **Workspaces and workflow:** Containment, emergency revoke, immutable backups, restore drills, recovery objectives pending validation
- **Individual proposed authorities:** declare incident; isolate device; approve restore; close incident
- **Security:** Independent recovery approval and isolated restore
- **Offline:** Preserve unsynced local events
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-014-001:** Restore reconciles without duplicate posting
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Volume 15 defines measurable recovery objectives, ransomware recovery and independent restore verification.

## REQ-14-015 — AI entitlement control

Proposed specification group: SEC-15. Proposed; not implemented.

- **Workspaces and workflow:** Global, plan/license, tenant, organization, module, feature and user scope; owner further restricts
- **Individual proposed authorities:** enable platform AI; set entitlement; restrict feature; revoke AI
- **Security:** No lower-level expansion; mandatory security unaffected
- **Offline:** No offline activation
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-015-001:** Disabled AI hidden and API denied
- **Dependencies:** REQ-08-002; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-016 — AI execution and kill switch

Proposed specification group: SEC-16. Proposed; not implemented.

- **Workspaces and workflow:** Usage budgets, rate limits, emergency stop, queued cancellation, running containment and provider call blocking
- **Individual proposed authorities:** set limit; pause AI; activate kill switch; review usage
- **Security:** Recheck at execution and before external call; retain authorized history
- **Offline:** No provider calls offline
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-016-001:** Queued job blocked after disablement
- **Dependencies:** REQ-08-002; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Hide disabled AI controls; block API, jobs, automations and provider calls; preserve non-AI functionality.

## REQ-14-017 — AI data and human oversight

Proposed specification group: SEC-17. Proposed; not implemented.

- **Workspaces and workflow:** Provider minimization, prompt injection defense, output validation, scoped tools, human approval for consequential actions
- **Individual proposed authorities:** configure provider; review proposal; approve bounded action; reject output
- **Security:** No autonomous regulated or adverse employment decisions; no approval bypass
- **Offline:** Deterministic core remains available
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-017-001:** Injected instruction cannot expand scope
- **Dependencies:** REQ-07-006; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-14-018 — Security acceptance and governance

Proposed specification group: SEC-18. Proposed; not implemented.

- **Workspaces and workflow:** Threat models, positive/negative tests, isolation, concurrency, recovery, offline, AI-disabled parity, independent penetration testing; OWASP/NIST targets not certification
- **Individual proposed authorities:** review threat model; review evidence; approve release gate; block release
- **Security:** No waiver of mandatory controls; replacement must preserve protection
- **Offline:** Offline controls tested separately
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-14-018-001:** Missing mandatory evidence blocks release
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## Owner acceptance

Explicit baseline approval including eight review refinements in ATOMS-002.7. No implementation approval or verification implied.
