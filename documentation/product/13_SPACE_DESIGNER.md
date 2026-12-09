# Volume 13 — Space Designer

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-13-001 — Space model

Proposed specification group: SPD-01. Proposed; not implemented.

- **Workspaces and workflow:** Stable resource IDs across floors, zones, 2D and 3D; typed facility links
- **Individual proposed authorities:** view layout; create floor; edit zone; link resource
- **Security:** Tenant and facility scope; no cross-entity implicit access
- **Offline:** Cache published layout
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-001-001:** Same resource identity across views
- **Dependencies:** REQ-08-007; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Stable resource IDs shared by 2D, 3D and architectural blueprint modes.

## REQ-13-002 — 2D editor

Proposed specification group: SPD-02. Proposed; not implemented.

- **Workspaces and workflow:** Drag/drop, snap, align, group, layers, undo, redo, dimensions and accessible keyboard alternatives
- **Individual proposed authorities:** edit geometry; lock layer; measure; duplicate; undo
- **Security:** Validate geometry and bounds; draft isolation
- **Offline:** Local drafts only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-002-001:** Invalid geometry cannot publish
- **Dependencies:** REQ-04-005; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-003 — 3D and materials

Proposed specification group: SPD-03. Proposed; not implemented.

- **Workspaces and workflow:** Immersive view, furniture, lighting, textures, decor and camera controls; low-performance 2D fallback
- **Individual proposed authorities:** view 3D; edit materials; edit lighting; manage furniture
- **Security:** Asset limits and safe rendering
- **Offline:** Published assets cached
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-003-001:** 2D fallback retains operations
- **Dependencies:** REQ-04-005; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-004 — Asset library and import

Proposed specification group: SPD-04. Proposed; not implemented.

- **Workspaces and workflow:** Import plans and images; scale calibration; reusable furniture assets
- **Individual proposed authorities:** upload asset; calibrate; approve asset; archive asset
- **Security:** Quarantine uploads, strip metadata, reject executable content
- **Offline:** Draft import only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-004-001:** Malicious asset rejected
- **Dependencies:** REQ-08-012; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-005 — Layout lifecycle

Proposed specification group: SPD-05. Proposed; not implemented.

- **Workspaces and workflow:** Draft, review, publish, effective date, rollback as new version; preserve occupied resources
- **Individual proposed authorities:** create draft; review; publish; rollback; archive
- **Security:** Independent publish and active resource checks
- **Offline:** Signed published versions only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-005-001:** Active order survives layout change
- **Dependencies:** REQ-08-009; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Reject deletion or incompatible changes to resources with active orders or reservations; preserve historical versions.

## REQ-13-006 — Restaurant live floor

Proposed specification group: SPD-06. Proposed; not implemented.

- **Workspaces and workflow:** Table cards with value, guests, seats, occupied duration, service and cleaning; freshness indicators
- **Individual proposed authorities:** view floor; view value; view guests; view duration; update cleaning
- **Security:** Field and table scope; no default person tracking
- **Offline:** Local state labelled stale
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-006-001:** Unauthorized metric masked
- **Dependencies:** REQ-04-005, REQ-11-006; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-007 — Order split view

Proposed specification group: SPD-07. Proposed; not implemented.

- **Workspaces and workflow:** Click table to show full ordered items, courses, tender, service and permitted actions; add, modify, transfer, merge, split, bill and payment
- **Individual proposed authorities:** view items; add item; modify item; transfer; merge; split order; split bill; accept payment; print check
- **Security:** Shared POS policies, atomic conservation and no bypass
- **Offline:** Approved local operations only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-007-001:** Concurrent transfer conserves items and money
- **Dependencies:** REQ-11-005, REQ-11-006; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Individual item actions, waiter assignment, dietary alerts, partial payments and transaction-specific permissions.

## REQ-13-008 — Reservations and resource scheduling

Proposed specification group: SPD-08. Proposed; not implemented.

- **Workspaces and workflow:** Capacity, waitlist, exclusive bookings, maintenance and cleaning blocks
- **Individual proposed authorities:** reserve; assign; reschedule; release; block resource
- **Security:** Concurrency and scoped customer data
- **Offline:** Provisional shared bookings
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-008-001:** No double booking
- **Dependencies:** REQ-11-009; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-009 — Industry resource views

Proposed specification group: SPD-09. Proposed; not implemented.

- **Workspaces and workflow:** Salon chairs, workshop bays, warehouse bins, retail zones, hotel rooms, fitness resources
- **Individual proposed authorities:** configure resource; assign task; view status; release resource
- **Security:** Industry qualifications and ownership boundaries
- **Offline:** Approved local status
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-009-001:** Resource type does not bypass permissions
- **Dependencies:** REQ-12-011; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-010 — Analytics and digital twin

Proposed specification group: SPD-10. Proposed; not implemented.

- **Workspaces and workflow:** Occupancy, turnover, RevPASH, utilization, service duration, revenue and freshness; no default live person tracking
- **Individual proposed authorities:** view utilization; view revenue; export metrics; configure overlay
- **Security:** Mask sensitive aggregates and avoid duplicate counting
- **Offline:** Cached metrics labelled stale
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-010-001:** Revoked scope blocks export
- **Dependencies:** REQ-08-004; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Define occupied duration, revenue attribution, utilization, freshness and offline indicators with consistent metric contracts.

## REQ-13-011 — AI-assisted design

Proposed specification group: SPD-11. Proposed; not implemented.

- **Workspaces and workflow:** Optional plan/image to editable draft; human verifies scale, accessibility, exits and occupancy
- **Individual proposed authorities:** request suggestion; inspect draft; accept suggestion; discard suggestion
- **Security:** No automatic publish or safety certification; provider minimization
- **Offline:** No provider calls offline
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-011-001:** Disabled AI leaves manual editor functional
- **Dependencies:** REQ-08-002; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-13-012 — Space integrations and safety

Proposed specification group: SPD-12. Proposed; not implemented.

- **Workspaces and workflow:** Scoped resource events, hardware status, accessibility review and emergency route documentation; human validation
- **Individual proposed authorities:** configure connector; review safety; acknowledge alert; reconcile event
- **Security:** Signed events; no automated safety guarantee
- **Offline:** Local safety records retained
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-13-012-001:** Duplicate event does not duplicate booking
- **Dependencies:** REQ-08-011; Volumes 01, 15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## Owner acceptance

Explicit baseline approval including eight review refinements in ATOMS-002.7. No implementation approval or verification implied.
