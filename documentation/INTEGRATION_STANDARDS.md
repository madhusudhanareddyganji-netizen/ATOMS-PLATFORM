# ATOMS Connect — Universal Integration Standards

Status: approved scope; proposed technical contracts for review, not implemented. Anchors: CP-007 database/API, CP-008 security/AI/offline, Volume 08 integration requirements and Volume 15 acceptance. INT-01–26 are section labels, not replacements for canonical identifiers.

## INT-01 — Universal integration architecture

ATOMS Connect is a modular gateway over canonical domain commands, queries and versioned events. Connector adapters translate external protocols; no direct authoritative database writes. Separate control plane, execution workers, credential vault and durable job/outbox/inbox state. Core operations remain independent of optional connectors; required external validation fails closed only for affected operations. Categories: payments and banking; accounting and finance; ecommerce and marketplaces; delivery and logistics; suppliers and procurement; HR and payroll; marketing and CRM; messaging and communications; government and tax; hardware and IoT; optional AI providers; custom APIs and webhooks.

## INT-02 — Super Admin Integration Control Center

Manage approved connector versions, risk classifications, regions, commercial entitlements, provider health, certification and scoped emergency suspension. Separate view, configure, approve, activate, suspend and restore authorities; sensitive expansion requires independent approval and step-up. Platform operators have no implicit tenant credential or payload access. Disabling a connector blocks new dispatch and preserves reconciliation evidence.

## INT-03 — Business Owner Integration Marketplace

Discover approved connectors with capabilities, data categories, pricing terms, region and prerequisites. Preview requested scopes and mapping changes before consent. Separate install, connect, configure, test, activate, pause, disconnect and reconnect. Delegation cannot exceed owner authority or platform policy. Show effective scope, last sync, pending effects and revocation impact; no silent paid activation.

## INT-04 — Connector registry and lifecycle

Version manifest with stable connector ID, owner, supported operations, schemas, authentication, data classes, residency, quotas, dependencies, compatibility and risk. Lifecycle draft, sandbox, reviewed, approved, active, suspended, deprecated, retired. Instance lifecycle separate from connector version. Bind each instance to tenant, legal entity and allowed facilities. Preserve historical mapping and event provenance on retirement.

## INT-05 — Integration SDK and developer portal

Provide typed OpenAPI clients, event schemas, adapter interfaces, test fixtures and isolated sandbox identities. Developer registration and application review precede live access. Separate test/live credentials and endpoints; no production data in sandbox by default. SDK cannot bypass domain policy; restrict third-party executable code to reviewed isolated runtimes, not arbitrary tenant scripts. Document compatibility, error handling and quota contracts.

## INT-06 — Authentication and credential management

Use scoped machine identities, OAuth authorization code with PKCE where applicable, client credentials or approved signed requests. Verify issuer, audience, state, redirect URI and tenant binding; rotate and revoke tokens. Store secrets only through ConnectorCredentialReference in separate vault namespace from identity credentials. Never return secrets in ordinary APIs or logs. Refresh concurrency and revoked consent fail closed; provider-specific authentication reviewed before activation.

## INT-07 — Granular integration permissions

Intersect connector entitlement, instance consent, service identity, actor delegation, canonical action, field, resource, tenant/legal entity/facility and current policy. Missing mapping denies. Separate read, write, sync, export, replay, approve and credential rotation. Revalidate at enqueue, execution, dispatch and commit; use policy epoch fencing. Background jobs do not inherit unrestricted owner authority. High-risk approvals bind exact payload, version, amount and expiry.

## INT-08 — API and webhook standards

Follow API-01–12: versioned REST/OpenAPI, strict bounded schemas, scoped idempotency and safe errors. Verify inbound webhook raw-body signature, timestamp and replay identity before processing; resolve tenant from verified instance, not payload alone. Durable inbox before acknowledgment. Outbound signed events use approved destinations, TLS, SSRF controls including DNS/redirect validation, bounded retries and secret rotation. No arbitrary callback URLs or unbounded payloads.

## INT-09 — Data mapping and transformation

Version source-to-target mappings, units, currencies, tax, timezone, external identifiers and field ownership. Preview sample transformations with masked data, validate required fields and reject lossy financial conversions. Use declarative allowlisted transforms, not arbitrary code. Maintain scoped external ID aliases and provenance. Define direction and conflict policy per field; prevent synchronization loops with origin and causation references. Never overwrite posted financial history.

## INT-10 — Synchronization and scheduling

Support approved push, pull, scheduled and manual sync. Durable bounded jobs, scoped cursors, checkpoints, pagination and dependency ordering. Use atomic leases/fencing, backoff with jitter, rate budgets and fair scheduling. Track freshness and last successful acknowledgment separately from attempts. Revalidate consent and policy before each batch. Offline clients queue eligible local commands only; no direct provider dispatch from offline grants.

## INT-11 — Event delivery and automation

Use API-06 versioned event envelope, transactional outbox, durable inbox and at-least-once delivery. Deduplicate scoped event identity and payload hash; handle sequence gaps and incompatible schemas explicitly. Automation uses bounded versioned triggers and allowed actions with loop detection and approval checkpoints. Separate deterministic automation from AI; AI invocation must pass AI gateway and kill switch. Replay never implies permission to repeat external financial effects.

## INT-12 — Payment and financial reconciliation

Keep order, authorization, capture, settlement, refund and accounting states distinct. Exact decimal amounts, currency and provider references; permanent source uniqueness and cumulative refund bounds. Provider timeout is unknown outcome; query/reconcile before retry. No PAN/CVV storage. External accounting mappings preserve balanced immutable journals and legal ownership; define system of record and reconcile fees, taxes, FX, payouts and discrepancies. Independent approval for sensitive corrections.

## INT-13 — Data import, export and migration

Support API, CSV, Excel and PDF-assisted import through quarantine, bounded parsing, schema validation, mapping preview and staged dry run. PDF extraction requires human verification of uncertain fields. Separate draft import from authorized commit; resumable batches, per-row errors, stable source IDs and duplicate detection. Export field projection and destination controls apply. No direct bulk database writes; preserve source evidence, retention and rollback/compensation plan.

## INT-14 — MAWRID integration

Optional connector for supplier discovery, product offers, price comparison and procurement workflows. Separate ATOMS and MAWRID identities, databases, credentials and environments. Map supplier/product identifiers, units, currencies, offer validity and provenance; do not assume shared catalog ownership. Purchase order creation requires ordinary procurement authority and approval. No mandatory MAWRID dependency, unrestricted cross-platform data sharing or assumed API availability.

## INT-15 — Industry-specific integrations

Use versioned industry profiles referencing approved connectors and capability constraints: restaurant ordering/delivery, retail commerce, pharmacy regulated validation, salon booking, automotive parts, manufacturing/warehouse, hospitality and other templates. Country-specific tax/fiscal and professional qualification checks remain independent of permissions. Hardware uses approved OFF-14 adapters; AI providers use AI-06/07 gateway. Category and industry profiles are documented in INT-22 and INT-23; provider-specific manifests and certification remain pending.

## INT-16 — Integration monitoring and diagnostics

Expose scoped connector health, queue age, sync freshness, rate limits, error classes, mapping version and reconciliation backlog. Correlation IDs link jobs, events and domain effects; redact secrets and sensitive payloads. Separate diagnostic capture with purpose and expiry. Deterministic alerts continue without AI. Provide tenant-visible safe errors and platform aggregate health without implicit cross-tenant disclosure.

## INT-17 — Failure recovery and conflict management

Classify transient, permanent, authorization, schema, conflict and unknown external effect failures. Bounded retries only when safe; quarantine poison events with durable evidence. Recovery console supports scoped preview, independent approval where required, and replay with original idempotency identity. Reconcile external effects before compensation; no silent deletion or automatic duplicate charge. Suspend affected connector while preserving independent operations and recovery-only access.

## INT-18 — Privacy, residency and compliance

Classify data flows, purpose, consent, processor terms, retention, region and legal holds. Minimize field transfer and enforce tenant isolation in caches, queues, logs and backups. Restrict outbound destinations and cross-border processing to approved policy. Disconnect revokes new access but does not erase legally retained evidence; handle deletion and provider revocation separately. Validate PCI and jurisdiction-specific requirements before regulated activation.

## INT-19 — Connector versioning and certification

Version manifest, mappings, API/event schemas and adapters independently with compatibility matrix. Sandbox contract tests, security review, provider certification where required, migration preview and controlled rollout. Preserve pending jobs and historical mappings across upgrades; rollback only if compatible with committed effects and current security policy. Deprecation notice and retirement plan required. No claim of actual provider compatibility until tested.

## INT-20 — Integration acceptance and release gates

Proposed INT-AC-01–20 correspond to the twenty sections: isolation; platform control; tenant consent; lifecycle; SDK sandbox; credentials; permissions; webhook/API abuse; mapping; sync; event deduplication; financial reconciliation; migration; MAWRID independence; industry eligibility; monitoring; recovery; privacy; compatibility; release evidence. Require positive and negative tests, provider outage, duplicate/reordered events, revoked consent, cross-tenant attempts, unknown payment outcomes and AI-disabled parity. Exact REQ/FEAT/PERM/field mappings, numerical targets, provider certification and runtime evidence remain pending. CP004-OBL-01–04 remain open. No application implementation or provider connection in this assignment.

## INT-21 — Standard connector manifest

All profiles inherit INT-01–20. The following 16 required attributes are proposed manifest contracts; missing required values prevent live activation. Category profiles are capability defaults, not executable provider manifests.

- ATTR-01 — Identity and version: stable connector/instance IDs, owner, manifest and adapter versions.
- ATTR-02 — Supported operations: typed commands, queries and events with explicit allowlists.
- ATTR-03 — Authentication: approved protocol, issuer, audience, vault reference, rotation and revocation.
- ATTR-04 — Permissions: canonical action/field/resource mapping and scoped consent; missing mapping denies.
- ATTR-05 — Data ownership: authoritative system per entity and field, legal owner and provenance.
- ATTR-06 — Field mappings: versioned types, units, currencies, tax, timezone, validation and external IDs.
- ATTR-07 — Sync direction: per-field push/pull rules, cursors, causal dependencies and conflict policy.
- ATTR-08 — Event subscriptions: versioned schemas, signed delivery, deduplication and replay restrictions.
- ATTR-09 — Rate and usage limits: bounded batches, concurrency, quotas and provider budgets.
- ATTR-10 — Financial safeguards: exact amounts, stable source uniqueness, unknown outcome reconciliation and approvals.
- ATTR-11 — Failure recovery: classified errors, safe retry, quarantine, compensation and evidence retention.
- ATTR-12 — Privacy and residency: classification, purpose, region, processor terms, retention and deletion.
- ATTR-13 — Compatibility: API/schema/client/adapter versions, hardware and jurisdiction prerequisites.
- ATTR-14 — Acceptance criteria: isolated positive/negative tests, failure drills and evidence owner.
- ATTR-15 — Commercial entitlements: explicit plan/license eligibility, cost and consent; no silent overage.
- ATTR-16 — Activation and retirement: sandbox, review, approval, rollout, suspension, revocation and historical evidence.

## INT-22 — Connector category profiles

### CON-01 — Payments & Banking

Operations: Payment intent, terminal outcome, settlement, bank feed and refund. Ownership: Provider owns external payment outcome; ATOMS owns local order and journal. Direction and safeguards: Signed provider events and scoped queries; reconcile unknown outcomes before retry; no PAN/CVV; bank feed read-only unless separately approved. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Simulate capture timeout and duplicate settlement; reconcile provider reference before retry and prove cumulative refund bounds and balanced posting.

### CON-02 — Accounting & Finance

Operations: Invoices, journals, expenses and reconciliation. Ownership: Explicit legal-entity system of record per document. Direction and safeguards: Export balanced entries with stable source IDs; import drafts or verified external references; never overwrite posted entries. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Reject unbalanced or wrong-entity journals; replay export and prove one source entry; reconcile FX and fees without rewriting posted history.

### CON-03 — E-commerce & Marketplaces

Operations: Catalog, price, stock, order and return. Ownership: Per-field catalog ownership; ATOMS validates stock and local order. Direction and safeguards: Versioned catalog push and order pull/webhooks; deduplicate orders; reserve stock; reconcile returns and tax. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Replay order and return events out of sequence; prove one order, bounded stock reservations and tax/return reconciliation.

### CON-04 — Delivery & Logistics

Operations: Dispatch, tracking, fulfillment and fees. Ownership: Carrier owns tracking evidence; ATOMS owns order state. Direction and safeguards: Scoped dispatch commands and status events; reconcile cancellation races and fees; minimize address disclosure. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Race cancellation against dispatch and late delivery; reconcile carrier evidence and fees without duplicate dispatch or unauthorized address disclosure.

### CON-05 — Suppliers & Procurement

Operations: Offers, supplier catalog, purchase order and receiving. Ownership: Supplier owns offer validity; ATOMS owns procurement approvals and receipt. Direction and safeguards: Read offers; authorized PO dispatch only; reconcile acknowledgments and units; optional MAWRID with separate identities. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Expire supplier offer and replay purchase acknowledgment; verify unit conversion, approval and no duplicate PO or receipt; demonstrate MAWRID outage independence.

### CON-06 — HR & Payroll

Operations: Employee, attendance, payroll and workforce. Ownership: Explicit field ownership; ATOMS retains local approval and posting evidence. Direction and safeguards: Scoped encrypted transfer; protect salary and bank fields; no automatic payroll release; reconcile pay periods. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Reject unauthorized salary export and duplicate attendance; reconcile locked pay period without automatic payroll release.

### CON-07 — Marketing & CRM

Operations: Segments, campaigns, loyalty and consent. Ownership: Consent and redemption authority explicitly assigned. Direction and safeguards: Consent-filtered exports and unsubscribe events; prevent duplicate rewards; approval before publishing. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Revoke consent during campaign and replay reward redemption; suppress unauthorized sends and prove no duplicate reward.

### CON-08 — Messaging & Communications

Operations: Email, SMS, business messaging and notifications. Ownership: ATOMS owns message intent; provider owns delivery status. Direction and safeguards: Approved templates and destinations; consent and opt-out; bounded retries; reconcile delivery and charges. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Simulate timeout and late delivery receipt; reconcile message identity and charges, suppress opted-out recipients and avoid blind resend.

### CON-09 — Government & Tax

Operations: Fiscal documents, e-invoicing and regulated verification. Ownership: Authority owns external acknowledgment; ATOMS preserves source records. Direction and safeguards: Jurisdiction-approved signing and submission; retain receipt and rejection; fail closed when legally required. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Reject invalid fiscal signature and duplicate submission; retain authority rejection and receipt, block legally required operation when validation unavailable.

### CON-10 — Hardware & IoT

Operations: Printer, scanner, scale, terminal and equipment. Ownership: Device evidence distinct from authoritative business record. Direction and safeguards: OFF-14 approved adapters; scoped commands; calibration and fiscal checks; no arbitrary network commands. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Disconnect printer after committed sale; prove marked reprint without duplicate sale; reject uncalibrated scale and arbitrary device command.

### CON-11 — Optional AI Providers

Operations: Model inference, retrieval and usage. Ownership: ATOMS owns authorization and domain effects; provider reports usage. Direction and safeguards: AI-06/07 gateway only; approved region/model; budget reservation and kill switch; no direct writes. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Disable AI during provider call; suppress late output, reconcile usage and prove deterministic core parity and no unapproved fallback.

### CON-12 — Custom APIs & Webhooks

Operations: Scoped developer commands, queries and subscriptions. Ownership: Explicit entity/field ownership in approved manifest. Direction and safeguards: Typed API, signed events, sandbox and quotas; no arbitrary scripts or database access. Acceptance: verify scoped authorization, schema compatibility, revocation, duplicate delivery and category-specific failure/reconciliation before activation. All ATTR-01–16 require provider-specific completion. Category-specific acceptance: Reject cross-tenant token, replayed signature, SSRF destination and incompatible schema; prove scoped idempotency and bounded webhook retry.

## INT-23 — Industry integration profiles

Profiles reference existing IT identifiers; connector combinations are optional candidates unless jurisdiction requires validation. No profile grants permissions or overrides mandatory controls.

- IT-001 — Full dine-in: candidate CON profiles 01,03,04,08,10; acceptance focus: Table/order identity and split tender reconciliation.
- IT-002 — Demi dine-in: candidate CON profiles 01,03,04,10; acceptance focus: Mixed counter/table fulfillment.
- IT-003 — QSR / drive-through: candidate CON profiles 01,03,04,10; acceptance focus: Order sequence and dispatch deduplication.
- IT-004 — Cloud kitchen: candidate CON profiles 03,04,05,10; acceptance focus: Concept-specific routing and shared kitchen scope.
- IT-005 — Grab & Go / café: candidate CON profiles 01,03,05,10; acceptance focus: Fast checkout and stock freshness.
- IT-006 — Kiosk / event: candidate CON profiles 01,08,10; acceptance focus: Bounded offline eligibility and device scope.
- IT-007 — Central kitchen: candidate CON profiles 02,05,10,12; acceptance focus: Batch traceability and transfer ownership.
- IT-008 — Supermarket: candidate CON profiles 01,03,05,10; acceptance focus: Scale calibration, lot and expiry.
- IT-009 — Fashion / general retail: candidate CON profiles 01,03,07; acceptance focus: Variant stock and return reconciliation.
- IT-010 — Electronics / jewelry: candidate CON profiles 01,03,05,10; acceptance focus: Serial identity and high-value approvals.
- IT-011 — Hardware / parts: candidate CON profiles 03,05,12; acceptance focus: Part aliases and unit conversion.
- IT-012 — Salon / spa / wellness: candidate CON profiles 01,07,08,12; acceptance focus: Booking capacity and sensitive customer fields.
- IT-013 — Pharmacy: candidate CON profiles 05,09,10,12; acceptance focus: Independent professional and regulated product validation.
- IT-014 — Automotive / workshop: candidate CON profiles 01,05,12; acceptance focus: Vehicle/part identity and service approval.
- IT-015 — Manufacturing: candidate CON profiles 02,05,10,12; acceptance focus: Production batch and material provenance.
- IT-016 — Wholesale / distribution: candidate CON profiles 02,04,05,12; acceptance focus: Legal entity, credit and shipment reconciliation.
- IT-017 — Rental / repair: candidate CON profiles 01,08,12; acceptance focus: Asset availability, deposits and custody.
- IT-018 — Hospitality: candidate CON profiles 01,03,08,12; acceptance focus: Reservation capacity and guest privacy.
- IT-019 — Fitness: candidate CON profiles 01,07,08,12; acceptance focus: Membership entitlement and access revocation.
- IT-020 — Professional services: candidate CON profiles 02,08,12; acceptance focus: Appointment scope and invoice ownership.
- IT-021 — Custom multi-industry: candidate CON profiles 01–12; acceptance focus: Explicit concept/facility mapping and dependency review.

## INT-24 — Profile activation and evidence

Complete all manifest attributes for each actual provider and instance. Validate effective tenant/legal entity/facility scope, consent, data ownership, credentials, mappings and prerequisites in isolated sandbox. Test duplicate and reordered events, outage, revocation, unknown effects, compatibility and recovery; prove independent core operations and AI-disabled parity. Require independent review for sensitive expansion and regulated certification where applicable. No actual provider, pricing, credentials or certification selected. Exact permission mappings and numerical targets remain pending. CP004-OBL-01–04 remain open.

## INT-25 — Approved refinements consolidated in 007.FINAL

- INT-REF-01 — Visual workflow builder: Version declarative trigger/action graphs with typed conditions, allowlisted commands, bounded steps and loop detection. Preview exact effects; revalidate actor and service scope at each step; require independent approval for sensitive actions.
- INT-REF-02 — Reusable mapping templates: Version templates with source/target schemas, ownership, exact units and currency rules. Preview masked samples, validate lossless conversions and approve instance overrides; retain historical mapping for replay.
- INT-REF-03 — Dependency and impact analysis: Maintain typed dependency graph of connectors, workflows, facilities and required validations. Preview activation, suspension and upgrades; reject cycles and unsafe changes; distinguish optional outages from mandatory validation failures.
- INT-REF-04 — Multi-account and multi-facility management: Bind each instance to verified external account, tenant, legal entity and allowed facilities. Separate vault references, cursors, quotas and external ID namespaces; prevent overlapping write ownership unless explicitly coordinated.
- INT-REF-05 — Usage metering and commercial billing: Reserve bounded usage atomically, record versioned price and currency, reconcile actual and unknown provider costs with stable references. No silent overage or duplicate billing; separate recurring connector costs from perpetual license.
- INT-REF-06 — Credential expiry and health alerts: Track expiry metadata without exposing secrets; notify scoped owners before expiry and on revocation, sync lag or repeated failures. Deduplicate alerts and fail closed when authorization cannot be verified.
- INT-REF-07 — Versioned configuration and rollback: Separate draft, preview, approval and activation; fence changes by epoch. Preserve historical mappings and pending work; rollback only to compatible configuration satisfying current policy; compensate committed effects rather than erase them.
- INT-REF-08 — Testing and simulation center: Use isolated sandbox credentials, synthetic or approved sanitized data and simulated external effects. Test contract, security, quotas, outage and recovery; simulation never dispatches live commands or posts financial records.
- INT-REF-09 — Developer and partner marketplace: Verify developer identity and ownership; review manifest, code provenance, permissions, privacy and commercial terms before listing. Separate listing approval from live instance consent; suspend unsafe versions and preserve evidence.
- INT-REF-10 — Data ownership and conflict policy studio: Define authoritative entity and field owner, direction, legal scope and conflict strategy. Preview changes and reject ambiguous ownership; no last-write-wins for money, stock or bookings; route conflicts to authorized reconciliation.
- INT-REF-11 — Controlled provider migration: Inventory dependencies and pending effects; stage new credentials and mappings, reconcile old account and fence old dispatch before cutover. Preserve source identities across providers; never retry uncertain charges through replacement; rollback only after reconciliation.
- INT-REF-12 — Audit and reconciliation reporting: Expose scoped correlation, mapping versions, acknowledgments, exact amounts, fees and discrepancies. Separate view/export/review/approve/execute; preserve original evidence and correction links, redact sensitive fields and enforce retention.

## INT-26 — Suspension, containment and shared contracts

Suspension or consent revocation increments authoritative instance or connector policy epoch and fences new enqueue, dispatch and domain commit. Pause schedules and cancel or quarantine queued jobs without deleting evidence; revalidate at each dispatch and record races. Revoke scoped credentials where feasible and request cancellation of in-flight work. Already transmitted data and external effects cannot be guaranteed recalled. Late responses cannot authorize new operations; verify provenance and route minimal evidence to restricted reconciliation. Unknown external outcomes remain uncertain until verified through approved recovery-only access or independent evidence; never blindly retry, refund or migrate them. Recovery-only access cannot initiate new business operations. Restore requires current consent, policy, compatibility and authorized review; no automatic replay.

Mandatory security, exact action/field/resource authorization, tenant isolation, immutable financial evidence, scoped idempotency and independent approvals prevail over connector entitlements. Offline grants cannot authorize provider dispatch; AI providers remain subject to the AI gateway and kill switch. No direct authoritative writes. Numerical containment latency, quotas, provider-specific acceptance, semantic traceability and runtime evidence remain pending for roadmap and implementation. All four CP004 obligations remain open.
