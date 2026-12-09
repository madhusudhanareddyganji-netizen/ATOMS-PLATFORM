# Volume 09 — Manager Platform

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-09-001 — Command center

Historical planning group: MP-01. Proposed; not implemented.

- **Workspaces and workflow:** Scoped KPIs, exceptions, shift handover, action inbox
- **Individual proposed authorities:** view KPI; view cost; drill down; assign task; acknowledge alert; export
- **Security:** No cross-scope aggregates or implicit owner grants
- **Offline:** Cached metrics labelled stale
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-001:** Manager cannot drill into unassigned facility
- **Dependencies:** REQ-08-001, REQ-08-003, REQ-08-009; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-002 — Regional and multi-facility

Historical planning group: MP-02. Proposed; not implemented.

- **Workspaces and workflow:** Compare assigned brands, concepts, facilities and cost centers; delegate within scope
- **Individual proposed authorities:** compare; inspect facility; assign task; request transfer; review variance; export
- **Security:** Effective-dated assignments and no double counting
- **Offline:** Read-only cached scope
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-002:** Revoked assignment denies API and export
- **Dependencies:** REQ-08-004, REQ-08-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Facility switching re-evaluates effective permissions and data scope server-side; invalidate incompatible cached context.

## REQ-09-003 — FOH and dine-in

Historical planning group: MP-03. Proposed; not implemented.

- **Workspaces and workflow:** Live floor, table split view, guests, duration, order value, service and cleaning, waiter allocation
- **Individual proposed authorities:** seat; assign waiter; transfer table; merge order; split bill; approve discount; approve void; review drawer
- **Security:** Transaction-specific override cannot bypass denial; no self approval
- **Offline:** Approved local service; high-risk overrides online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-003:** Concurrent transfer preserves items and payments
- **Dependencies:** REQ-04-001, REQ-04-003, REQ-04-005; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-004 — BOH and food safety

Historical planning group: MP-04. Proposed; not implemented.

- **Workspaces and workflow:** Kitchen queues, routing, quality, allergens, temperature logs, corrective actions
- **Individual proposed authorities:** reroute ticket; approve remake; inspect; quarantine; release quality hold; review waste
- **Security:** Independent quality release and lawful evidence
- **Offline:** Durable local tickets and safety logs; release online by default
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-004:** Replay cannot duplicate ticket or release unsafe stock
- **Dependencies:** REQ-04-006, REQ-05-008; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-005 — Production supervision

Historical planning group: MP-05. Proposed; not implemented.

- **Workspaces and workflow:** Work orders, BOM versions, capacity, material issue, output, QC and recall
- **Individual proposed authorities:** schedule; release order; approve variance; inspect batch; approve rework; initiate recall
- **Security:** Confidential recipe and independent quality release
- **Offline:** Approved execution queue
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-005:** Batch traceability survives replay
- **Dependencies:** REQ-05-005, REQ-05-006; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-006 — Inventory and procurement

Historical planning group: MP-06. Proposed; not implemented.

- **Workspaces and workflow:** Stock exceptions, blind counts, requisitions, transfers, receipts, supplier performance
- **Individual proposed authorities:** assign count; approve adjustment; approve requisition; approve transfer; review receipt; review variance
- **Security:** No self approval or bank changes by default
- **Offline:** Drafts and approved stock events only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-006:** Duplicate receipt cannot inflate stock
- **Dependencies:** REQ-05-001, REQ-05-003, REQ-05-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-007 — Multi-industry operations

Historical planning group: MP-07. Proposed; not implemented.

- **Workspaces and workflow:** Retail lanes, salon appointments, pharmacy restrictions, automotive jobs, rental resources and custom workflows
- **Individual proposed authorities:** assign resource; approve service exception; review job; approve return; manage queue
- **Security:** Industry entitlement and regulated action restrictions
- **Offline:** Only approved industry-specific operations
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-007:** Unlicensed regulated action denied
- **Dependencies:** REQ-04-003, REQ-08-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-008 — Workforce supervision

Historical planning group: MP-08. Proposed; not implemented.

- **Workspaces and workflow:** Roster, attendance, leave, shift swaps, training and handover
- **Individual proposed authorities:** publish roster; approve swap; review attendance; approve correction; approve leave; assign training
- **Security:** Mask salary and medical fields; no self approval
- **Offline:** Cache roster; requests queue; sensitive approvals online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-008:** Manager cannot access unrelated employee records
- **Dependencies:** REQ-07-001, REQ-07-002, REQ-07-003, REQ-07-004; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-009 — Finance supervision

Historical planning group: MP-09. Proposed; not implemented.

- **Workspaces and workflow:** Cash closing, variance, expenses, budget and reconciliation exceptions
- **Individual proposed authorities:** review drawer; approve expense; request correction; view budget; review reconciliation
- **Security:** No unrestricted posting or payment release; separate limits
- **Offline:** Drafts only for sensitive finance
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-009:** Approval does not authorize payment automatically
- **Dependencies:** REQ-07-007, REQ-07-009, REQ-07-010; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-010 — Customer and marketing

Historical planning group: MP-10. Proposed; not implemented.

- **Workspaces and workflow:** Service recovery, local campaigns, loyalty exceptions and consent
- **Individual proposed authorities:** review complaint; assign response; approve compensation; request campaign; review loyalty
- **Security:** Consent recheck and bounded compensation
- **Offline:** Drafts only; high-risk redemption online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-010:** Opt-out prevents campaign delivery
- **Dependencies:** REQ-06-002, REQ-06-003, REQ-06-006; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-09-011 — Tasks and approvals

Historical planning group: MP-11. Proposed; not implemented.

- **Workspaces and workflow:** Inbox, evidence, escalation, delegation, expiry and status
- **Individual proposed authorities:** assign; submit; approve; reject; escalate; delegate; revoke delegation
- **Security:** No privilege escalation or threshold splitting
- **Offline:** Eligible task updates queue; high-risk approvals online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-011:** Expired delegation denied
- **Dependencies:** REQ-08-009, REQ-08-010; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Temporary delegation expires automatically, is revocable, and cannot exceed delegator effective authority.

## REQ-09-012 — Reports and mobile management

Historical planning group: MP-12. Proposed; not implemented.

- **Workspaces and workflow:** Scoped reports, alerts, mobile approvals, device sessions and handover
- **Individual proposed authorities:** view report; view sensitive metric; export; acknowledge; approve scoped action; revoke own session
- **Security:** Step-up for sensitive actions and recheck scheduled delivery
- **Offline:** Freshness and encrypted cache
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-09-012:** Revoked permission blocks scheduled export
- **Dependencies:** REQ-08-005, REQ-08-008, REQ-08-012; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## Owner acceptance

Explicit baseline approval including eight review refinements in ATOMS-002.5. No implementation approval or verification implied.

## ATOMS-002.6 — Prior refinement traceability

The eight ATOMS-002.5 refinements comprise seven inline clarifications in REQ-09-002, REQ-09-011, REQ-10-001, REQ-10-002, REQ-10-003, REQ-10-008 and REQ-10-010, plus the 128-entry acceptance identifier crosswalk in MASTER_PRD.md. The eighth is a cross-cutting traceability correction, not a missing domain requirement.
