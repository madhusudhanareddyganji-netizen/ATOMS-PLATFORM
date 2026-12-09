# ATOMS Industry Studio — universal templates and adaptive workspaces

Status: Proposed specification, not implemented. Source anchors: REQ-12-001–012, REQ-02 onboarding, REQ-13 space design, REQ-14 security and REQ-15 technical acceptance. Existing registry identifiers remain unchanged. Template IDs below are proposed configuration identifiers, not permissions.

## IND-01 — Configuration model
A template is an immutable versioned manifest of suggested modules, workspace compositions, product/service types, workflow policies, position suggestions, device capabilities, resource types, localization and acceptance references. Separate tenant configuration from platform defaults. A tenant can operate multiple concepts in one facility or across facilities, brands and legal entities. Effective configuration resolves platform mandatory constraints, jurisdiction policy, template version, tenant, concept, facility and authorized user preferences in that order; lower layers cannot relax mandatory restrictions. Conflicting policies fail closed with an actionable explanation. Entitlements and explicit action/field grants are independent gates. Template activation never grants authority, creates a legal entity implicitly or transfers ownership of stock or money.

## IND-02 — Template catalog
| ID | Operating model | Primary workspace | Distinct workflow and resources | Special controls |
|---|---|---|---|---|
| IT-001 | Full dine-in | Waiter and register | Tables, seats, courses, reservations, split order and bill | Separate item void, transfer, discount and tender authorities |
| IT-002 | Demi dine-in | Counter and floor | Counter order, limited seating, pickup and table delivery | Explicit fulfillment ownership and table release |
| IT-003 | QSR and drive-through | Register and kitchen | Lane, queue, modifiers, prep and handoff | Duplicate order prevention, channel reconciliation |
| IT-004 | Cloud kitchen | Kitchen and dispatch | Multiple virtual brands, shared stations, aggregator orders | Brand allocation, allergens, external order deduplication |
| IT-005 | Grab & Go and cafe | Fast register | Barcode or menu grid, ready stock, takeaway | Expiry and waste, price and tax validation |
| IT-006 | Kiosk and event booth | Kiosk or portable POS | Self-service, temporary facility, limited catalog | Session reset, device enrollment, bounded offline tenders |
| IT-007 | Central kitchen | Production and stock | Recipes, BOM, batches, yield, transfer and QC | Traceability, quarantine, legal ownership |
| IT-008 | Supermarket and grocery | Scan-first register | PLU, barcode, scales, promotions, expiry | Verified scale interface, price override, batch recall |
| IT-009 | Fashion and general retail | Product grid and stock | Variants, size/color, exchanges, omnichannel | Original sale linkage, cumulative refund limits |
| IT-010 | Electronics and jewelry | Assisted sales | Serial/unique item, warranty, valuation | Serial ownership, high-value approvals, audit |
| IT-011 | Hardware and parts | Counter and quotation | Units, pack conversion, compatibility, trade pricing | Exact quantities, credit limits, controlled substitutions |
| IT-012 | Salon, spa and wellness | Appointment calendar | Staff skills, rooms, services, packages, commissions | Treatment notes restricted, consent, no double booking |
| IT-013 | Pharmacy | Regulated checkout | Batch, expiry, prescription evidence, pharmacist review | Independent jurisdiction and qualification validation; fail closed |
| IT-014 | Automotive and workshop | Job board | Vehicle, bay, technician, estimate, parts, job card | Customer approval, vehicle data scope, parts reconciliation |
| IT-015 | Manufacturing | Production planner | BOM version, capacity, work orders, QC, scrap | Mass balance, cost allocation, approved recipe versions |
| IT-016 | Wholesale and distribution | B2B order and warehouse | Quotes, credit, picking, dispatch, partial fulfillment | Credit approval, ownership, receivables reconciliation |
| IT-017 | Rental and repair | Resource calendar and job board | Reservation, deposit, condition, return, repair | Availability concurrency, deposit liability, evidence |
| IT-018 | Hospitality | Resource and service desk | Rooms/resources, bookings, folio and service charges | Guest privacy, occupancy conflicts, jurisdiction review |
| IT-019 | Fitness and membership | Member and class desk | Membership, classes, capacity, check-in | Consent, recurring billing, redemption deduplication |
| IT-020 | Professional services | Appointment and project desk | Time, milestones, quotes, invoicing | Confidential records, qualification where applicable |
| IT-021 | Custom multi-industry | Configurable workspace | Compose approved concepts and shared resources | Dependency validation, legal boundaries, no unrestricted custom code |

## IND-03 — Adaptive workspace composition
Use stable APP/PAGE/FEAT/PERM identifiers from CP-005. Template manifests reference existing identifiers after semantic review; no label-based authority equivalence or invented historical aliases. Candidate workspace families: owner dashboard, manager shift desk, employee tasks, register, waiter floor, kitchen queue, stock scanner, production board, appointment calendar, job board, customer kiosk, display and delivery. A workspace declares slots for navigation, context, primary action, work queue, detail, status and optional analytics. Server returns only authorized data and actions; client intersects with device capabilities and current context. No unauthorized counts, cached search results or hidden sensitive payloads. A user can change density, layout and theme but not policy. Preserve focus, draft safety and explicit context when switching concepts. Shared resources use stable IDs, capacity and scheduling constraints; protect active orders and reservations against incompatible layout changes.

## IND-04 — Onboarding and lifecycle
1. Collect industry, operating concepts, legal entities, countries, facilities, channels, devices, currencies, tax rules, staffing and existing systems. Do not assume one fixed hierarchy.
2. Recommend templates and explain required versus optional capabilities, plan entitlements, unresolved regulatory requirements and dependency conflicts. AI recommendations optional; deterministic questionnaire remains available.
3. Preview organization graph, workspace navigation, role suggestions, workflow and accounting mappings. Owner approves configuration; separate authorized approvals for sensitive changes. No role auto-grants.
4. Import via scoped API or staged CSV/Excel/PDF workflow: quarantine, mapping, validation, duplicate detection, preview, reconciliation, approval and auditable commit. Demo/trial/live isolated; no automatic production import.
5. Activate version only after dependency, jurisdiction, entitlement, device and policy validation. Record actor, version, scope and effective time. Failed validation leaves prior configuration active.
6. Upgrade with diff, impact preview, migration plan, independent backup and controlled rollback. Protect active orders, unsynced events, posted journals and resource reservations. Rollback configuration only where compatible; financial corrections use authorized reversals. No silent destructive downgrade.

## IND-05 — Cross-industry operational contracts
Transactions share the universal engine; independent order, fulfillment, payment and accounting states. Exact currency precision, tax and rounding policies, idempotency, immutable posted journals and balanced entries. Deposits, gift cards, store credit and revenue remain distinct; recognition depends on approved accounting policy. Shared facility resources do not imply shared legal ownership; explicit inter-entity transfers, cost allocation and reconciliation. Inventory supports physical movement separately from valuation, units, serials, batches, expiry and quarantine as applicable. Offline only explicitly allowlisted actions with encrypted scoped cache, signed expiring grants, limits, durable queues and conflict recovery. Regulated or high-risk actions require fresh online validation where policy requires it. Device or employee switching isolates sessions and cached data. External connectors use scoped credentials, signed events, idempotency and reconciliation; MAWRID optional. AI disabled hides controls and blocks execution, jobs and provider calls while retaining deterministic workflows.

## IND-06 — Proposed template acceptance gates
For each template verify onboarding, valid and invalid configuration, dependency and entitlement checks, authorized and denied actions, field isolation, facility and legal entity switching, representative transaction and accounting reconciliation, resource concurrency where applicable, offline/reconnect or explicit online-only rejection, device switching, import recovery, upgrade/rollback, AI-disabled parity, accessibility and localization. Regulated templates additionally require independent jurisdiction and professional review before activation. Record exact requirement/page/feature/permission and acceptance references when semantic mapping is reviewed; this document does not close CP004 obligations. Test with synthetic isolated data, never production records. No compliance, runtime or performance claim.

## IND-07 — Approved Essence refinements carried forward
ESS-REF-01 saved dashboard widget layouts with permission revalidation; ESS-REF-02 comfortable/compact density; ESS-REF-03 accessible POS keyboard shortcuts; ESS-REF-04 explicit online/offline/sync/rejected indicators; ESS-REF-05 secure screen lock and employee switching; ESS-REF-06 versioned themes, safe custom colors and reset. Incorporated into DESIGN_SYSTEM.md in ATOMS-004.FINAL; the original ATOMS-004.2 package did not modify that file.

## IND-08 — Approved industry refinements
- IND-REF-01: Visual workspace builder uses a versioned allowlist of components and typed slots; support drag-and-drop and keyboard alternatives, preview, validation, publish and rollback. No arbitrary scripts, HTML or policy bypass. Revalidate every referenced action and field.
- IND-REF-02: Custom fields and labels use stable IDs, typed schemas, localized labels, validation, sensitivity classification, retention and separate view/edit/export grants. Renaming never changes canonical meaning or authority; reserved financial and regulatory fields cannot be overridden.
- IND-REF-03: KPI library defines formula, unit, source, time window, currency, business day, scope, freshness and owner. Version definitions; reconcile financial metrics to approved sources. Suppress unauthorized values and distinguish missing from zero.
- IND-REF-04: Declarative workflow builder supports typed statuses, transitions, guards, approvals, escalation and audit. Validate reachability and dependencies; prohibit bypass of mandatory state machines, independent approvals, regulatory checks and posted journal integrity. No unrestricted code execution.
- IND-REF-05: Clone configuration manifests without credentials, personal data, transactions or grants. Preview facility differences, dependencies and legal boundaries; approve scoped rollout, record per-facility outcomes and retain compatible rollback versions.
- IND-REF-06: Isolated template sandbox uses synthetic data and separate credentials, storage and integration endpoints. No production side effects, payment capture or live notifications. Promote only validated configuration artifacts with approval and audit.
- IND-REF-07: Hardware profiles declare capabilities, driver/protocol versions, enrollment, trust, supported operations, health and offline limits for printers, scanners, scales, payment terminals and displays. Validate compatibility and regulated scale/payment requirements; fail safely without exposing credentials or card data.
- IND-REF-08: Effective configuration preview explains source layer, version, scope, mandatory constraints and conflicts. Facility exceptions require explicit authority, reason, effective dates and audit; cannot weaken mandatory restrictions. Revalidate dependencies and active transactions before activation.

## IND-09 — Consolidated acceptance boundary
All 21 templates remain proposed configuration manifests. For each refinement record positive and negative acceptance evidence, scope and rollback behavior, and existing requirement/page/feature/permission references after semantic review. Verify isolation, concurrency, financial reconciliation, offline recovery and AI-disabled parity in implementation. No regulatory compliance or runtime acceptance is claimed.
