# Volume 15 — Technical Architecture & Acceptance Standards

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-15-001 — Application topology

Proposed specification group: TECH-01. Proposed; not implemented.

- **Workspaces and workflow:** Proposed TypeScript monorepo with public-web, super-admin, business-web, employee-web, pos-desktop, mobile, api, worker and edge-agent; modular monolith first; explicit domain ownership and dependency rules
- **Individual proposed authorities:** review topology; approve boundary
- **Security:** No cross-domain direct writes; separate ATOMS and MAWRID environments
- **Offline:** Local client services bounded
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-001-001:** Dependency graph rejects forbidden imports
- **Dependencies:** REQ-01-001; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-002 — Engineering workspace

Proposed specification group: TECH-02. Proposed; not implemented.

- **Workspaces and workflow:** Proposed pnpm/Turbo, NestJS, Next.js/React, Electron, React Native, Prisma, PostgreSQL, Redis/BullMQ, encrypted SQLite; verify Intel macOS compatibility and supported versions before adoption
- **Individual proposed authorities:** review dependency; approve toolchain
- **Security:** Lockfiles, SBOM, secret scanning, isolated CI; no production credentials
- **Offline:** Offline build dependencies not runtime grants
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-002-001:** Reproducible build and dependency scan
- **Dependencies:** REQ-14-012; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-003 — Essence frontend

Proposed specification group: TECH-03. Proposed; not implemented.

- **Workspaces and workflow:** Shared design tokens, accessible keyboard and screen-reader navigation, RTL, localization, light/dark and user accent; responsive four panels and POS
- **Individual proposed authorities:** review design; approve component
- **Security:** Server authorization independent of hidden UI; safe rendering
- **Offline:** Cached approved assets
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-003-001:** Accessibility and disabled AI parity tests
- **Dependencies:** REQ-13-002; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-004 — Domain services

Proposed specification group: TECH-04. Proposed; not implemented.

- **Workspaces and workflow:** Shared sales, inventory, accounting, workforce, customer, organization and entitlement services; explicit commands and invariants; transaction outbox
- **Individual proposed authorities:** review domain contract; approve change
- **Security:** Validate input, scope and current grants at execution
- **Offline:** Allowlisted commands only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-004-001:** Concurrent commands preserve invariants
- **Dependencies:** REQ-14-009; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-01:** Shared versioned domain contracts; forbid unauthorized direct writes across modules; enforce boundaries with architecture tests.

## REQ-15-005 — Data architecture

Proposed specification group: TECH-05. Proposed; not implemented.

- **Workspaces and workflow:** PostgreSQL tenant and legal entity keys, effective-dated org graph, foreign keys, constraints, migrations, RLS defense in depth, tenant-aware caches and object storage
- **Individual proposed authorities:** review schema; approve migration
- **Security:** Least privilege and isolated migration identity; test cross-tenant reads and writes
- **Offline:** Local encrypted projection not authoritative
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-005-001:** Isolation and migration rollback rehearsal
- **Dependencies:** REQ-14-006; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-02:** Tenant-aware foreign keys and uniqueness; migration preflight, isolated rehearsal, verified backups and recovery via safe rollback or forward repair; independently verify restore.

## REQ-15-006 — API and events

Proposed specification group: TECH-06. Proposed; not implemented.

- **Workspaces and workflow:** Versioned /v1 OpenAPI contracts, typed errors, pagination, request IDs, idempotency keys scoped to tenant and operation, transactional outbox and deduplicated consumers
- **Individual proposed authorities:** review API; approve version
- **Security:** Rate limits, validation, signed callbacks and replay prevention
- **Offline:** Durable queued commands
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-006-001:** Retry and replay cannot duplicate effect
- **Dependencies:** REQ-14-007; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-03:** Bind idempotency keys to tenant, operation and canonical payload fingerprint; reject conflicting payload reuse without side effects, including concurrent requests.

## REQ-15-007 — Identity and authorization

Proposed specification group: TECH-07. Proposed; not implemented.

- **Workspaces and workflow:** MFA/passkeys, session and device lifecycle, RBAC/ABAC, entitlement plus explicit grant, deny precedence, scope and SoD; current policy recheck
- **Individual proposed authorities:** review policy; approve policy
- **Security:** No client-trusted tenant or role; revocation and step-up
- **Offline:** Signed expiring grants only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-007-001:** Negative permission and revocation tests
- **Dependencies:** REQ-14-001; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-008 — Offline and edge

Proposed specification group: TECH-08. Proposed; not implemented.

- **Workspaces and workflow:** Encrypted SQLite, durable event queue, device-bound signed grants, sequence and idempotency, reconnect validation, conflict quarantine and supervised reconciliation; no high-risk offline actions
- **Individual proposed authorities:** review sync policy; resolve conflict
- **Security:** Device revocation on reconnect or expiry; no silent conflict overwrite
- **Offline:** Explicit freshness and bounded offline rights
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-008-001:** Partition and replay tests conserve stock and money
- **Dependencies:** REQ-14-010; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-04:** Persist unsynchronized intents durably before acknowledgement; preserve across crashes, upgrades and device recovery; reconcile before destructive maintenance; test interruption and recovery.

## REQ-15-009 — Financial integrity

Proposed specification group: TECH-09. Proposed; not implemented.

- **Workspaces and workflow:** Exact decimal or integer minor units with currency precision; balanced immutable journals, source-event uniqueness, legal entity separation, period locks, reversal and reconciliation; simple UI
- **Individual proposed authorities:** review posting rule; approve mapping
- **Security:** Independent approval and no direct ledger mutation
- **Offline:** Only approved local transaction intents
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-009-001:** Debits equal credits and duplicate event posts once
- **Dependencies:** REQ-07-007; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-010 — Integration architecture

Proposed specification group: TECH-10. Proposed; not implemented.

- **Workspaces and workflow:** ATOMS Connect scoped OAuth/service identities, versioned mapping, authoritative source, sync direction, retries, dead letters, reconciliation, sandbox and revocation; MAWRID optional
- **Individual proposed authorities:** review connector; approve mapping
- **Security:** SSRF defense, signed webhooks, secret vault and scoped writes
- **Offline:** Cloud sync independent of terminal cache
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-010-001:** Replay and revoked connector tests
- **Dependencies:** REQ-14-011; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-011 — AI architecture

Proposed specification group: TECH-11. Proposed; not implemented.

- **Workspaces and workflow:** Central AI gateway with global through feature entitlement, budgets, provider abstraction, data minimization, prompt injection defense and human approvals; deterministic core
- **Individual proposed authorities:** review AI policy; approve provider
- **Security:** Recheck before job and provider call; emergency stop; no autonomous privilege expansion
- **Offline:** No offline provider calls
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-011-001:** Disable blocks UI/API/jobs/automation/provider and core works
- **Dependencies:** REQ-14-016; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-012 — Infrastructure and delivery

Proposed specification group: TECH-12. Proposed; not implemented.

- **Workspaces and workflow:** Separate dev/test/staging/prod; CI gates, signed artifacts, infrastructure as code, managed secrets, canary and rollback; proposed local ports 4000–4005, verify availability
- **Individual proposed authorities:** review deployment; approve release
- **Security:** No shared production secrets or unreviewed release
- **Offline:** Signed device updates
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-012-001:** Rollback rehearsal and artifact provenance
- **Dependencies:** REQ-14-012; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-013 — Observability and performance

Proposed specification group: TECH-13. Proposed; not implemented.

- **Workspaces and workflow:** Structured redacted logs, metrics, traces, correlation IDs, SLOs by workload, capacity and load tests; propose p95 API read 500ms under agreed load excluding external latency, validate before commitment
- **Individual proposed authorities:** review SLO; approve capacity
- **Security:** Tenant-safe telemetry and alert access
- **Offline:** Local health and queued telemetry
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-013-001:** Measured load report with explicit workload
- **Dependencies:** REQ-14-013; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-05:** Define separate measurable POS checkout, reporting, sync backlog and enterprise concurrency targets with workload, percentile, dataset, device and network conditions; numerical targets pending validation.

## REQ-15-014 — Recovery and continuity

Proposed specification group: TECH-14. Proposed; not implemented.

- **Workspaces and workflow:** Proposed cloud RPO 5 minutes and RTO 60 minutes for critical services subject to validation; immutable isolated backups, ransomware containment, clean-room restore, independent verification and reconciliation; unsynced terminal data separate
- **Individual proposed authorities:** approve recovery plan; verify restore
- **Security:** Independent restore approval, key recovery and restricted evidence
- **Offline:** Preserve unsynced events
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-014-001:** Timed restore proves objectives or blocks release
- **Dependencies:** REQ-14-014; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-015 — Acceptance categories

Proposed specification group: TECH-15. Proposed; not implemented.

- **Workspaces and workflow:** Eleven gates: functional, authorization, tenant isolation, application security/privacy, financial integrity, offline/device, integration, AI-disabled parity, accessibility/localization, performance/reliability, recovery/release evidence; applicable tests per requirement
- **Individual proposed authorities:** review evidence; block release
- **Security:** Mandatory gates cannot be waived; independent security review
- **Offline:** Separate partition and expiry evidence
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-015-001:** Missing mandatory evidence blocks release
- **Dependencies:** REQ-14-018; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-06:** Original AGENTS.md testing categories are authoritative; map each of the eleven proposed domain gates to them in ACCEPTANCE_CRITERIA.md, retain all original categories and require explicit reason and reviewer for every non-applicable category. Mapping remains pending review, not a replacement of governance.

## REQ-15-016 — Test architecture

Proposed specification group: TECH-16. Proposed; not implemented.

- **Workspaces and workflow:** Unit, contract, integration, isolated database, end-to-end, concurrency, property, negative authorization, security scans and independent penetration tests; synthetic fixtures; no live side effects
- **Individual proposed authorities:** review test plan; approve evidence
- **Security:** No real secrets or customer data in fixtures
- **Offline:** Simulated disconnect and clock expiry
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-016-001:** Traceable reproducible evidence with failures retained
- **Dependencies:** REQ-14-018; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-15-017 — Development roadmap

Proposed specification group: TECH-17. Proposed; not implemented.

- **Workspaces and workflow:** D00 foundation; D01 identity; D02 commercial; D03 launch/org; D04 Essence; D05 product/inventory; D07 accounting before D06 POS; D08 offline/device; D09 industry; D10 advanced; D11 integration/migration; D12 AI; D13 pilot; dependency review before each module
- **Individual proposed authorities:** review dependency; approve checkpoint
- **Security:** No coding before specification and registry approval; security built in
- **Offline:** Offline release only after sync gates
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-017-001:** Dependency and acceptance register approved before implementation
- **Dependencies:** REQ-14-018; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-08:** Parallel work only after shared contracts and dependency approval, isolated branches/worktrees and integration review; module completion requires acceptance evidence, security controls, regression review and recoverable checkpoint; no bypass of mandatory gates.

## REQ-15-018 — Traceability and governance

Proposed specification group: TECH-18. Proposed; not implemented.

- **Workspaces and workflow:** Map all requirement IDs to future page, feature, permission, security, integration and canonical AC identifiers; preserve legacy aliases; 13 cross-cutting documents remain pending; final review before CP004
- **Individual proposed authorities:** review traceability; approve baseline
- **Security:** No claim of implementation, compliance or passed tests without evidence
- **Offline:** Document offline applicability per feature
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-15-018-001:** No orphan requirements or unresolved mandatory controls at release
- **Dependencies:** REQ-14-018; Volume 01 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted final clarification REF-07:** Audit all 203 requirement IDs, dependency references, 128 legacy acceptance aliases and 50 historical module mappings; preserve IDs; record semantic gaps and resolve before affected implementation.

## Owner acceptance

Explicit baseline approval of Volume 15 and eight final refinements. Implementation and technical verification remain pending.
