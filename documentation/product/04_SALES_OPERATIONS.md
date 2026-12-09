# Volume 04 — Sales Operations

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## REQ-04-001 — POS & Checkout

Historical module: 07. Proposed; not implemented.

- **Workspaces and workflow:** Register, cart, barcode, weighted goods, services, modifiers, split and mixed tender, suspended sale, receipt, drawer, closing; deterministic pricing and separate payment/fulfillment/accounting states
- **Individual proposed authorities:** open register; add item; override price; discount; accept tender; suspend; resume; open drawer; close register; reprint
- **Security:** Trusted device, idempotency, no raw card secrets
- **Accounting:** Sales, tax, clearing, COGS under policy
- **Offline:** Approved bounded local sales; reconcile tender and stock
- **Future acceptance AC-04-001:** Retry cannot duplicate sale or journal
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Separately authorize open discount, predefined discount, void item, void order, open charge, predefined charge, print check, print receipt, and transaction-specific manager override; enforce limits and original transaction linkage.

## REQ-04-002 — Sales Management

Historical module: 08. Proposed; not implemented.

- **Workspaces and workflow:** Sales dashboard, transaction directory, channels, targets, sessions, variance by entity and business day
- **Individual proposed authorities:** view sales; view cost; drill down; export; set target; approve correction
- **Security:** Scoped reports and immutable posted records
- **Accounting:** Reconcile net sales, tax and refunds
- **Offline:** Cached reports marked stale
- **Future acceptance AC-04-002:** Totals reconcile to ledger
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-003 — Order Management

Historical module: 09. Proposed; not implemented.

- **Workspaces and workflow:** Directory, timeline, quotes, deposits, scheduled and recurring orders, fulfillment, exceptions
- **Individual proposed authorities:** create; edit item; cancel item; transfer; merge; split; approve cancellation; change fulfillment
- **Security:** Version and state checks
- **Accounting:** Deposits and revenue under recognition policy
- **Offline:** Eligible mutations queue with conflict detection
- **Future acceptance AC-04-003:** Concurrent edits cannot lose items
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-004 — Menu & Product Management

Historical module: 10. Proposed; not implemented.

- **Workspaces and workflow:** Universal PIM, categories, variants, modifiers, bundles, price books, allergens, availability, services and rentals
- **Individual proposed authorities:** create product; edit barcode; edit cost; edit price; publish menu; manage modifiers; manage allergens; approve price; archive
- **Security:** Unit validation, price precedence, confidential costs
- **Accounting:** Master edits non-posting
- **Offline:** Cache approved versions
- **Future acceptance AC-04-004:** Identical pricing inputs yield identical results
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-005 — Table & Reservation Management

Historical module: 11. Proposed; not implemented.

- **Workspaces and workflow:** Floor, seats, waitlist, reservations, stable resource split view with items, value, duration, guests, seats, service status
- **Individual proposed authorities:** reserve; seat; assign; add item; modify; transfer; merge; split order; split bill; pay; close
- **Security:** Prevent double booking and unauthorized access
- **Accounting:** Deposits and sales under policy
- **Offline:** Local occupancy freshness and conflicts
- **Future acceptance AC-04-005:** Table opens full authorized split view
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Show live order value, occupied duration, guest count, cleaning and service status and full ordered items in the authorized split view; customize furniture, lights, materials and interior via versioned Space Designer.

## REQ-04-006 — Kitchen Display System

Historical module: 12. Proposed; not implemented.

- **Workspaces and workflow:** Queues, stations, routing, courses, timers, expediter, quality and handoff
- **Individual proposed authorities:** accept ticket; start; ready; recall; reroute; approve remake; view dietary warnings
- **Security:** Scoped BOH and durable delivery
- **Accounting:** Status non-posting; consumption under policy
- **Offline:** Local durable tickets
- **Future acceptance AC-04-006:** No duplicate ticket on replay
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-007 — Online Ordering

Historical module: 13. Proposed; not implemented.

- **Workspaces and workflow:** Storefront, catalog, checkout, availability, tracking, native and external channels
- **Individual proposed authorities:** publish; edit menu; configure availability; accept; reject; approve cancellation
- **Security:** Rate limits and signed payment callbacks
- **Accounting:** Deposits, sales, fees
- **Offline:** Cloud may continue; facility freshness
- **Future acceptance AC-04-007:** Forged callback cannot mark paid
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-008 — Delivery & Dispatch

Historical module: 14. Proposed; not implemented.

- **Workspaces and workflow:** Dispatch board, zones, assignments, tracking, handoff and exceptions
- **Individual proposed authorities:** assign driver; change route; update status; view address; confirm handoff; approve redelivery
- **Security:** Minimize location exposure
- **Accounting:** Charges and commissions under policy
- **Offline:** Queue handoff; external routing online
- **Future acceptance AC-04-008:** Unrelated addresses inaccessible
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-009 — Returns & Refunds

Historical module: 15. Proposed; not implemented.

- **Workspaces and workflow:** Original sale, inspection, exchange, refund, credit and disputes
- **Individual proposed authorities:** request; inspect; approve return; approve refund; issue credit; exchange; restock; write off
- **Security:** Prevent over-refund and self approval
- **Accounting:** Authorized reversals and stock effects
- **Offline:** Requests queue; high-risk refund online
- **Future acceptance AC-04-009:** Concurrent refunds bounded by original sale
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-04-010 — Self-Service Kiosk

Historical module: 16. Proposed; not implemented.

- **Workspaces and workflow:** Catalog, accessible cart, checkout, status and device configuration
- **Individual proposed authorities:** configure; publish; set availability; assist checkout; manage device; review orders
- **Security:** Isolated session and device lockdown
- **Accounting:** Shared transaction engine
- **Offline:** Approved local modes only
- **Future acceptance AC-04-010:** Next customer cannot see prior session
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## Owner acceptance

Explicit baseline approval including eight review clarifications in ATOMS-002.4. No implementation approval or verification implied.
