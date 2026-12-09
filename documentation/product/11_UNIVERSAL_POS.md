# Volume 11 — Universal POS

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## Panel boundaries

Use the same authoritative domain services as the Business Owner panel. Position templates are not grants. Effective access requires entitlement, explicit permission, current assignment, field and resource scope, device/session conditions and applicable approval. AI and external connectors never bypass these gates. Managers cannot expand their own authority; employees cannot approve their own restricted transactions. Offline access expires and queued events are revalidated on reconnect.

## REQ-11-001 — Universal transaction engine

Historical planning group: POS-01. Proposed; not implemented.

- **Workspaces and workflow:** Versioned sale, quote, deposit, credit, exchange, recurring and scheduled order; independent payment, fulfillment and accounting state machines
- **Individual proposed authorities:** create transaction; transition state; cancel draft; inspect timeline; approve correction
- **Security:** Server validates transitions, tenant, entity and idempotency key; atomic outbox
- **Offline:** Approved local event types only; reconcile conflicts
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-001-001:** Retry and concurrent state transitions preserve one recognized event
- **Dependencies:** REQ-04-001, REQ-04-003, REQ-07-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-002 — Modern checkout and register

Historical planning group: POS-02. Proposed; not implemented.

- **Workspaces and workflow:** Scan, weighted item, service, variants, bundles, suspended carts, receipt and cash session
- **Individual proposed authorities:** open register; scan; change quantity; suspend; resume; print receipt; close register
- **Security:** Trusted device and scoped operator; no client price trust
- **Offline:** Signed catalog and bounded cash sale
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-002-001:** Concurrent resume cannot duplicate checkout
- **Dependencies:** REQ-04-001, REQ-10-002; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate drawer opening, cash in/out, check printing, receipt printing, reprinting and individual report permissions.

## REQ-11-003 — Pricing and promotions

Historical planning group: POS-03. Proposed; not implemented.

- **Workspaces and workflow:** Effective-dated price books, tax, charges, discounts, coupons, stacking and rounding
- **Individual proposed authorities:** override price; open discount; predefined discount; open charge; predefined charge; approve exception
- **Security:** Deterministic calculation and anti-splitting limits
- **Offline:** Signed rules; online global redemption unless reserved rights
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-003-001:** Identical inputs produce identical exact totals
- **Dependencies:** REQ-04-004, REQ-06-004; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Explicit tax-inclusive/exclusive pricing, promotion priority, currency precision and deterministic rounding allocation.

## REQ-11-004 — Payments and mixed tenders

Historical planning group: POS-04. Proposed; not implemented.

- **Workspaces and workflow:** Cash, tokenized card, external payment, split tender, partial settlement, deposits, change and disputes
- **Individual proposed authorities:** accept cash; initiate card; allocate tender; cancel authorization; reconcile; approve refund
- **Security:** No raw card secrets; verify provider callback and amount; uncertain payment not marked paid
- **Offline:** Cash allowed by policy; card only supported authorized provider mode
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-004-001:** Duplicate callback cannot settle twice
- **Dependencies:** REQ-04-001, REQ-07-008; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate authorization, capture, settlement, reversal, timeout recovery and mixed-payment reconciliation; query uncertain provider outcomes before retry.

## REQ-11-005 — Order lifecycle

Historical planning group: POS-05. Proposed; not implemented.

- **Workspaces and workflow:** Order directory, channels, fulfillment, amendments, join and split, scheduled orders
- **Individual proposed authorities:** create; modify; join; split order; cancel; view completed; approve amendment
- **Security:** Version checks and original transaction linkage
- **Offline:** Queue permitted amendments; surface conflicts
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-005-001:** Join and split conserve items and paid amounts
- **Dependencies:** REQ-04-003; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-006 — Restaurant and waiter POS

Historical planning group: POS-06. Proposed; not implemented.

- **Workspaces and workflow:** Floor split view with items, value, guests, occupied duration, courses, seats and cleaning
- **Individual proposed authorities:** seat; add item; send course; transfer; merge; split bill; print check; mark served
- **Security:** Table scope; separately authorize void item and order
- **Offline:** Local floor freshness and conflict handling
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-006-001:** Concurrent transfer preserves items and tender
- **Dependencies:** REQ-04-005, REQ-10-003; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-007 — Kitchen display

Historical planning group: POS-07. Proposed; not implemented.

- **Workspaces and workflow:** Station routing, tickets, courses, timers, expediter, remake and dietary warnings
- **Individual proposed authorities:** accept ticket; start; ready; recall; reroute; approve remake
- **Security:** Minimum customer data and independent safety release
- **Offline:** Durable local ticket delivery
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-007-001:** Replay cannot duplicate preparation
- **Dependencies:** REQ-04-006; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-008 — Retail and supermarket

Historical planning group: POS-08. Proposed; not implemented.

- **Workspaces and workflow:** Barcode, PLU, scale, unit conversion, batch expiry, serial and queue lanes
- **Individual proposed authorities:** scan; weigh; enter PLU; approve price check; verify age restriction; suspend sale
- **Security:** Validated scale input and regulated checks
- **Offline:** Only approved local sales and valid price versions
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-008-001:** Invalid weight or restricted sale rejected
- **Dependencies:** REQ-04-004, REQ-05-001; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-009 — Service and appointment POS

Historical planning group: POS-09. Proposed; not implemented.

- **Workspaces and workflow:** Appointment, resource allocation, service package, deposit, completion and tip
- **Individual proposed authorities:** book; check in; assign resource; complete service; accept deposit; approve cancellation
- **Security:** Prevent double booking and unauthorized customer access
- **Offline:** Local updates provisional when shared availability uncertain
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-009-001:** Concurrent booking cannot double allocate resource
- **Dependencies:** REQ-04-003, REQ-08-007; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-010 — Returns refunds exchanges

Historical planning group: POS-10. Proposed; not implemented.

- **Workspaces and workflow:** Original receipt lookup, inspection, partial refund, exchange, store credit and reversal
- **Individual proposed authorities:** request return; inspect; approve return; approve refund; issue credit; restock; reverse
- **Security:** Original tender linkage, cumulative bounds and no self approval
- **Offline:** High-risk refund online; requests queued
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-010-001:** Concurrent refund cannot exceed original eligible amount
- **Dependencies:** REQ-04-009, REQ-06-005; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Separate gift card and store credit ledgers; enforce cumulative refund quantity and value limits atomically.

## REQ-11-011 — Self-service kiosk

Historical planning group: POS-11. Proposed; not implemented.

- **Workspaces and workflow:** Accessible catalog, modifiers, checkout, order number and session reset
- **Individual proposed authorities:** publish catalog; configure kiosk; assist checkout; revoke device; review order
- **Security:** Isolated customer session and locked device
- **Offline:** Approved local modes only
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-011-001:** Next customer cannot see prior session
- **Dependencies:** REQ-04-010; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-012 — Delivery dispatch

Historical planning group: POS-12. Proposed; not implemented.

- **Workspaces and workflow:** Order intake, assignment, handoff, failed delivery and channel settlement
- **Individual proposed authorities:** accept order; assign driver; confirm handoff; report failure; approve redelivery
- **Security:** Scoped address and verified channel events
- **Offline:** Queue handoff evidence
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-012-001:** Duplicate external order cannot create duplicate sale
- **Dependencies:** REQ-04-007, REQ-04-008; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-013 — Hardware and devices

Historical planning group: POS-13. Proposed; not implemented.

- **Workspaces and workflow:** Enrollment, printer routing, scanner, scale, drawer, display and terminal adapters
- **Individual proposed authorities:** enroll; bind peripheral; test print; open drawer; approve update; revoke trust
- **Security:** Signed releases, unique device identity, no unrestricted shell
- **Offline:** Expiring device trust; safe local print retry
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-013-001:** Revoked device cannot submit online transactions
- **Dependencies:** REQ-08-008; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## REQ-11-014 — Offline transaction processing

Historical planning group: POS-14. Proposed; not implemented.

- **Workspaces and workflow:** Encrypted local queue, signed grants, event identity, sync status, conflict and recovery
- **Individual proposed authorities:** view queue; retry sync; submit conflict; approve reconciliation; revoke device
- **Security:** No offline privilege changes; isolate employee cache; retain rejected events
- **Offline:** Explicit allowlist, expiry, clock anomaly handling and durable recovery
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-014-001:** Replay after outage cannot duplicate stock or journal
- **Dependencies:** REQ-08-010, REQ-10-010; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.
- **Accepted review clarification:** Define offline limits, multi-terminal conflicts, device revocation, rejected-event recovery and duplicate redemption prevention; global redemption online unless bounded exclusive rights exist.

## REQ-11-015 — Financial reconciliation and closing

Historical planning group: POS-15. Proposed; not implemented.

- **Workspaces and workflow:** Drawer counts, cash movements, end of day, tender variance, settlement, tax and ledger reconciliation
- **Individual proposed authorities:** cash in; cash out; blind count; view individual report; close shift; approve variance; reopen period
- **Security:** Independent approval, exact money and immutable journals
- **Offline:** Local count draft; high-risk closing approval online
- **Accounting:** Use shared authorized domain services; no direct ledger mutation or duplicate recognition.
- **Future acceptance AC-REQ-11-015-001:** Unbalanced journal or unauthorized reopening rejected
- **Dependencies:** REQ-07-007, REQ-07-009; Volumes 01, 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, limits, integration and industry-specific contracts.

## Owner acceptance

Explicit baseline approval including eight review refinements in ATOMS-002.6. No implementation approval or verification implied.
