# Volume 10 — Employee Platform

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-10-001 — Employee workspace and self-service

Historical planning group: UP-01. Proposed; not implemented.

- **Workspaces and workflow:** Assigned tasks, roster, attendance, leave, payslip and profile requests
- **Individual proposed authorities:** view own roster; clock in; clock out; request leave; view own payslip; request profile change
- **Security:** Own-record scope; no direct salary or identity edits
- **Offline:** Signed attendance and draft requests
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-001:** Cannot view another employee payslip
- **Dependencies:** REQ-07-001, REQ-07-002, REQ-07-004, REQ-07-005; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate own payslip view/download, profile change requests and sensitive field access; protect exports.

## REQ-10-002 — Cashier and register

Historical planning group: UP-02. Proposed; not implemented.

- **Workspaces and workflow:** Cart, scan, tender, receipts, drawer, suspended sales and closing
- **Individual proposed authorities:** open register; scan; accept tender; suspend sale; resume sale; print receipt; request refund; close register
- **Security:** Separate discount, void, charge and drawer grants; no raw card data
- **Offline:** Bounded approved sales with durable queue
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-002:** Retry cannot duplicate sale or journal
- **Dependencies:** REQ-04-001, REQ-04-009; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate grants for open/predefined discounts and charges, item/order void, drawer open and cash movements, returns, print check/receipt/reprint and individual reports.

## REQ-10-003 — Waiter and FOH

Historical planning group: UP-03. Proposed; not implemented.

- **Workspaces and workflow:** Assigned tables, guests, order items, courses, split view, check and service status
- **Individual proposed authorities:** seat guest; add item; modify item; send course; print check; request transfer; request split; mark served
- **Security:** Assigned table scope; price and refund overrides separately authorized
- **Offline:** Local approved orders and conflict detection
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-003:** Unassigned table access denied
- **Dependencies:** REQ-04-003, REQ-04-005; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate join order, split order, split bill and completed-order viewing authorities.

## REQ-10-004 — Kitchen and BOH

Historical planning group: UP-04. Proposed; not implemented.

- **Workspaces and workflow:** Station queue, dietary warnings, preparation, ready and handoff
- **Individual proposed authorities:** accept ticket; start; mark ready; recall ticket; report shortage; report safety issue
- **Security:** Minimum customer data and scoped station
- **Offline:** Durable ticket queue
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-004:** Replay cannot duplicate preparation ticket
- **Dependencies:** REQ-04-006; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-10-005 — Warehouse and stock

Historical planning group: UP-05. Proposed; not implemented.

- **Workspaces and workflow:** Scan, receive, putaway, pick, pack, blind count and discrepancy
- **Individual proposed authorities:** scan item; receive assigned shipment; put away; pick; pack; submit count; report discrepancy
- **Security:** Blind counts hide expected quantity; no unauthorized adjustment
- **Offline:** Signed queued movements
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-005:** Duplicate scan cannot inflate receipt
- **Dependencies:** REQ-05-001, REQ-05-002; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-10-006 — Production and central kitchen

Historical planning group: UP-06. Proposed; not implemented.

- **Workspaces and workflow:** Assigned work orders, approved recipes, material issue, output and QC evidence
- **Individual proposed authorities:** start task; issue material; record output; report waste; submit QC; request rework
- **Security:** Recipe confidentiality; no independent release of own batch
- **Offline:** Approved execution queue
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-006:** Unapproved output cannot bypass quality hold
- **Dependencies:** REQ-05-005, REQ-05-006; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-10-007 — Delivery and dispatch execution

Historical planning group: UP-07. Proposed; not implemented.

- **Workspaces and workflow:** Assigned route, minimum address, handoff proof and exceptions
- **Individual proposed authorities:** accept assignment; update status; confirm handoff; report failed delivery; request reassignment
- **Security:** Location minimization and no unrelated address access
- **Offline:** Queue handoff evidence
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-007:** Reassignment revokes old delivery access
- **Dependencies:** REQ-04-008; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-10-008 — Industry service workspaces

Historical planning group: UP-08. Proposed; not implemented.

- **Workspaces and workflow:** Salon appointment, automotive job card, retail, pharmacy, rental and custom tasks
- **Individual proposed authorities:** check in customer; start service; record work; scan part; request regulated action; complete task
- **Security:** Qualified role and local policy; no unauthorized dispensing
- **Offline:** Approved low-risk service updates
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-008:** Regulated action blocked without required authorization
- **Dependencies:** REQ-04-003, REQ-08-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Validate current professional qualifications and jurisdiction rules independently of ordinary grants; fail closed for regulated actions.

## REQ-10-009 — Tasks training and communication

Historical planning group: UP-09. Proposed; not implemented.

- **Workspaces and workflow:** Assigned checklist, training, safety reports, acknowledgments and shift handover
- **Individual proposed authorities:** view task; submit evidence; acknowledge; complete checklist; report incident; request help
- **Security:** No access to unrelated personnel or incident evidence
- **Offline:** Queue evidence securely
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-009:** Task completion cannot bypass mandatory approval
- **Dependencies:** REQ-07-006, REQ-08-009; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-10-010 — Mobile and device workspace

Historical planning group: UP-10. Proposed; not implemented.

- **Workspaces and workflow:** Personal session, assigned apps, notifications, sync status and support
- **Individual proposed authorities:** sign in; switch authorized workspace; acknowledge notification; retry sync; sign out; request support
- **Security:** Trusted device, short scoped session, no shared unrestricted credentials
- **Offline:** Signed expiring grants; preserve unsynced events
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-10-010:** Expired grant blocks new protected action without discarding queued records
- **Dependencies:** REQ-08-008, REQ-08-010, REQ-08-012; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Employee switching isolates encrypted caches, session keys and queued event ownership; no cross-user exposure.

## Owner acceptance

Explicit baseline approval including eight review refinements in ATOMS-002.5. No implementation approval or verification implied.

## ATOMS-002.6 — Prior refinement traceability

The eight ATOMS-002.5 refinements comprise seven inline clarifications in REQ-09-002, REQ-09-011, REQ-10-001, REQ-10-002, REQ-10-003, REQ-10-008 and REQ-10-010, plus the 128-entry acceptance identifier crosswalk in MASTER_PRD.md. The eighth is a cross-cutting traceability correction, not a missing domain requirement.
