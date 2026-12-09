# Volume 05 — Supply Chain

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## REQ-05-001 — Inventory Management

Historical module: 17. Proposed; not implemented.

- **Workspaces and workflow:** Item master, levels, movements, counts, batches, serials, expiry, units and valuation
- **Individual proposed authorities:** create item; view cost; receive; issue; blind count; approve adjustment; trace batch; export
- **Security:** Exact quantities and concurrency
- **Accounting:** Append-only stock and approved valuation
- **Offline:** Queue approved movements
- **Future acceptance AC-05-001:** Balance reconciles to ledger
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Separate physical stock ledger from financial valuation; negative stock policy must be explicit, scoped and validated with approved exceptions and reconciliation.

## REQ-05-002 — Warehouse Management

Historical module: 18. Proposed; not implemented.

- **Workspaces and workflow:** Hierarchy, bins, receiving, putaway, picking, packing, dispatch, FIFO/FEFO
- **Individual proposed authorities:** create location; receive; put away; reserve; pick; pack; dispatch; quarantine; release
- **Security:** Ownership and quarantine controls
- **Accounting:** Relocation non-posting unless policy requires
- **Offline:** Trusted scanners queue
- **Future acceptance AC-05-002:** Dispatch bounded by allocation
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-003 — Purchasing & Procurement

Historical module: 19. Proposed; not implemented.

- **Workspaces and workflow:** Requisition, RFQ, sealed tender, comparison, PO, partial receipt, three-way match, landed cost
- **Individual proposed authorities:** request; issue RFQ; open bid; compare; approve PO; receive; match invoice; approve variance
- **Security:** Independent approval and anti-splitting
- **Accounting:** GRNI, AP, advances, landed costs
- **Offline:** Drafts and approved receipt queue; commitment online
- **Future acceptance AC-05-003:** Variance cannot bypass matching
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-004 — Supplier Management

Historical module: 20. Proposed; not implemented.

- **Workspaces and workflow:** Directory, contacts, catalogs, contracts, compliance, scorecards, bank details
- **Individual proposed authorities:** create; verify; edit contact; view bank; request bank change; approve bank change; suspend
- **Security:** Independent bank verification and masking
- **Accounting:** Master edits non-posting
- **Offline:** Bank and contract changes online
- **Future acceptance AC-05-004:** Unverified bank change cannot redirect payment
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-005 — Recipe & Cost Management

Historical module: 21. Proposed; not implemented.

- **Workspaces and workflow:** Recipe, multi-level BOM, yield, waste, scaling, nutrition, allergens, simulation
- **Individual proposed authorities:** create; view formula; edit ingredient; simulate; approve; publish; export formula
- **Security:** Recipe Vault, circular BOM prevention
- **Accounting:** Simulation non-posting; actual consumption valued
- **Offline:** Cache approved versions
- **Future acceptance AC-05-005:** Reject circular BOM
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-006 — Production & Manufacturing

Historical module: 22. Proposed; not implemented.

- **Workspaces and workflow:** MRP, work orders, material issue, output, QC, rework, recall, mass balance
- **Individual proposed authorities:** plan; release order; issue material; record output; inspect; approve rework; close batch; recall
- **Security:** Independent quality release and traceability
- **Accounting:** Raw, WIP, finished goods, labor, overhead, loss
- **Offline:** Approved execution queue
- **Future acceptance AC-05-006:** Inputs and outputs reconcile
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-007 — Stock Transfers

Historical module: 23. Proposed; not implemented.

- **Workspaces and workflow:** Request, dispatch, transit, receipt, discrepancy, ownership
- **Individual proposed authorities:** request; approve; allocate; dispatch; receive; report discrepancy; approve correction
- **Security:** Prevent duplicate receipt and unauthorized source
- **Accounting:** Separate same-entity and intercompany treatment
- **Offline:** Approved dispatch and receipt queue
- **Future acceptance AC-05-007:** Replay cannot increase stock twice
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-008 — Waste & Expiry Management

Historical module: 24. Proposed; not implemented.

- **Workspaces and workflow:** Waste, expiry, quarantine, disposal, evidence and reasons
- **Individual proposed authorities:** report; quarantine; approve write-off; confirm disposal; review; export
- **Security:** Prevent unsafe release and unauthorized write-off
- **Accounting:** Approved loss and stock reduction
- **Offline:** Capture evidence; enforce limits
- **Future acceptance AC-05-008:** Unapproved waste cannot post write-off
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-05-009 — External Procurement & Supplier Integrations

Historical module: 25. Proposed; not implemented.

- **Workspaces and workflow:** Catalog, mapping, price feeds, sync and optional MAWRID
- **Individual proposed authorities:** connect; map item; approve import; sync; pause; reconcile
- **Security:** Scoped credentials and source ownership
- **Accounting:** Validated native recognition only
- **Offline:** Cache approved catalogs
- **Future acceptance AC-05-009:** Native procurement works without MAWRID
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## Owner acceptance

Explicit baseline approval including eight review clarifications in ATOMS-002.4. No implementation approval or verification implied.
