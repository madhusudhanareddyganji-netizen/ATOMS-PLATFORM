# ATOMS Universal API & Event Architecture

Status: proposed contracts for review, not implemented. Anchors: REQ-15-006, Volumes 01–15, CP-005 registries, CP-006 design and ATOMS-005.1 DB-D01–24. Routes and event names are candidates, not grants or completed OpenAPI operations.

## API-01 — Boundary and transport

Use a modular NestJS backend with versioned REST /v1, generated OpenAPI contracts and typed clients; WebSocket for authorized notifications, durable HTTP reads for recovery. API port 4000 in local development; isolate ATOMS from MAWRID credentials, origins, databases and cookies. Domain services own mutations; no cross-domain direct writes, generic table CRUD, or privileged client database access. Workers and connectors use the same invariants as interactive callers. Separate public, platform, tenant, customer, device and integration identities; explicit scoped support access never implies tenant ownership. TLS required outside isolated local development. API versions have published compatibility and retirement windows; additive changes must not alter existing semantics. Breaking changes require new versions and offline compatibility review.

## API-02 — Authorization and validation

Deny by default; explicitly allowlist public operations. Authenticate session/token and verify current account, membership, device, entitlement, action, field and resource scope server-side. Resolve tenant and legal entity from verified context; requested IDs are selectors, not authority. Explicit denials and mandatory jurisdiction constraints prevail. Recheck at mutation commit and asynchronous execution where relevant; fail closed on unavailable policy state. Distinguish view, edit, approve, execute, print, export and share; no self-approval where prohibited. Step-up and independent approval bind action, resource, version, amount, expiry and actor. Use secure HttpOnly cookies with CSRF protection for browser sessions, scoped short-lived tokens and protected refresh rotation for native clients; exact CORS allowlist. Never log tokens or return credentials. Validate typed DTOs, reject unknown writable fields, enforce size/depth/count limits and normalize only documented fields. Parameterized queries, safe file quarantine, SSRF controls, rate limits by actor/device/tenant/operation, abuse monitoring. Response projections omit unauthorized fields before serialization; filtering, sorting, counts and exports obey the same policies.

## API-03 — Candidate domain operation catalog

Each row lists representative route suffixes under /v1 and candidate event types; not exhaustive endpoint coverage. GET is read-only; POST commands enforce distinct action authority; PATCH only eligible mutable fields with expected version. Exact FEAT/PERM mapping remains open. Platform routes use separate platform scope.

| DB domain | Representative operations | Candidate event |
|---|---|---|
| DB-D01 | GET /platform/plans; POST /platform/subscriptions/{id}/change-plan | subscription.changed |
| DB-D02 | POST /public/trials; POST /onboarding/imports/{id}/approve | onboarding.activated |
| DB-D03 | GET /organization/facilities; POST /organization/edges | organization.changed |
| DB-D04 | POST /auth/login; POST /auth/refresh; POST /auth/logout | session.revoked |
| DB-D05 | POST /access/grants; POST /access/approvals/{id}/approve | policy.changed |
| DB-D06 | GET /catalog/products; POST /catalog/products; PATCH /catalog/products/{id} | catalog.changed |
| DB-D07 | POST /orders; POST /orders/{id}/lines; POST /orders/{id}/submit; POST /orders/{id}/split | order.changed |
| DB-D08 | POST /payments/attempts; POST /payments/{id}/capture; POST /refunds; POST /drawers/{id}/movements | payment.reconciled |
| DB-D09 | POST /pricing/quotes; POST /promotions/{id}/redeem | pricing.changed |
| DB-D10 | GET /inventory/balances; POST /inventory/reservations; POST /inventory/movements | stock.moved |
| DB-D11 | POST /procurement/orders; POST /procurement/receipts | procurement.received |
| DB-D12 | POST /production/work-orders; POST /production/work-orders/{id}/complete | production.completed |
| DB-D13 | GET /customers; PATCH /customers/{id}; POST /customers/{id}/consents | customer.changed |
| DB-D14 | POST /loyalty/redemptions; POST /gift-cards/{id}/redeem; POST /store-credit/redemptions | loyalty.redeemed |
| DB-D15 | POST /workforce/shifts; POST /workforce/attendance | workforce.changed |
| DB-D16 | POST /payroll/runs; POST /payroll/runs/{id}/approve; POST /payroll/runs/{id}/release | payroll.released |
| DB-D17 | POST /ledger/journals; POST /ledger/journals/{id}/post; POST /ledger/journals/{id}/reverse | journal.posted |
| DB-D18 | GET /finance/receivables; POST /finance/reconciliations | finance.reconciled |
| DB-D19 | GET /spaces/resources; POST /spaces/bookings; POST /spaces/layouts/{id}/publish | resource.changed |
| DB-D20 | POST /industry/configurations/preview; POST /industry/configurations/{id}/activate | configuration.activated |
| DB-D21 | POST /devices/enroll; POST /sync/push; GET /sync/pull | sync.resolved |
| DB-D22 | POST /connect/connectors; POST /connect/webhooks/{connectorId}; POST /connect/reconciliations | connector.reconciled |
| DB-D23 | POST /ai/jobs; POST /ai/jobs/{id}/cancel; POST /platform/ai/disable | ai.policy.changed |
| DB-D24 | GET /audit/events; GET /operations/jobs/{id}; POST /operations/recovery-requests | recovery.recorded |

## API-04 — Request and response contracts

Opaque IDs, UTC timestamps plus business date and timezone, exact decimal strings for money and quantities, explicit currency and unit; reject invalid scale and overflow. Server calculates authoritative prices, tax, totals and allocations from approved versions; client quote is not authority. Cursor pagination binds filter, scope, sort and expiry; stable ID tie-breaker, bounded page sizes. Allowlist filters and sorting; no arbitrary query expressions. GET returns 200; create 201 with authorized location; asynchronous durable acceptance 202 with scoped job ID, not completion; 204 only when no body. Use RFC 9457-style problem details with stable code, status, safe detail, correlation ID and authorized field errors. 400 malformed, 401 unauthenticated, 403 denied, 404 absent or concealed resource, 409 state/idempotency conflict, 412 failed version precondition, 422 semantic validation, 429 throttled, 503 unavailable. No raw stack traces, SQL or existence leaks. Retry-After when appropriate. Sensitive responses no-store; cache scope and policy version explicit. Export jobs recheck permissions at generation and download; short-lived links, no public buckets.

## API-05 — Commands and transaction safety

Mutations with retry risk require Idempotency-Key, scoped by tenant, operation and authenticated caller namespace; store canonical request hash, outcome and resource reference atomically with mutation. Same key and different payload returns conflict; same key and same payload returns authorized prior outcome, not a bypass of revoked access. Concurrent duplicates coordinate through unique constraints; in-progress response is distinct from completion. Retention must cover documented retry and offline windows; financial source uniqueness survives key expiry. Expected aggregate version or If-Match protects edits; stale commands fail without overwriting. Use short transactions, bounded serialization retries, deterministic lock order and atomic outbox. External calls outside transaction use persisted attempt and provider idempotency; unknown payment outcomes reconcile before retry. Separate order, fulfillment, tender and accounting state transitions. Refund quantity/value limits, stock reservations, loyalty redemption, booking capacity and journal posting enforce DB-05 invariants. Approval, execution and reversal are separate commands; no generic status setter or destructive posted record deletion. Cross-domain operations use explicit orchestration and compensating actions, not silent rollback of settled payments.

## API-06 — Event contract and delivery

Proposed envelope: event_id, event_type, schema_version, occurred_at, tenant_id (required for tenant events), legal_entity_id and facility_id when applicable, aggregate_type, aggregate_id, aggregate_version, correlation_id, causation_id, producer, minimal payload. Platform events use distinct schema and routing. Actor references only where necessary; no credentials, raw card data or unnecessary PII. Immutable event identity; event schema version independent of API version. Publish only committed outbox records; relay retries with backoff and jitter, durable consumer inbox deduplication, acknowledge after commit. Ordering per aggregate via version/sequence; gaps trigger replay or authoritative read, not invented state. At-least-once delivery, no exactly-once network promise. Dead-letter records restricted, redacted, alertable; replay requires authorization, preserves identity and revalidates invariants. Redis/BullMQ transport is not authoritative evidence; durable outbox and inbox support restart and reconciliation. Event consumers own their projections; no unauthorized direct writes to other domains. Accounting consumes approved posting events with unique source reference, not every order notification.

## API-07 — Real-time and offline

Authenticate WebSocket handshake and every subscription; server derives permitted tenant/facility/resource channels, rejects wildcard escalation, revalidates on policy changes and disconnects revoked sessions. Minimal notifications or invalidation hints; authoritative scoped GET after reconnect, cursor gap or stale state. Backpressure, bounded buffers, heartbeat and reconnect jitter; no secrets in URL. Offline push carries device identity, actor, signed grant version, event ID, sequence, expected aggregate version and payload hash. Server validates signature, scope, expiry, revocation, limits and business invariants; return per-event accepted/rejected/conflict/pending with durable reference. Partial batch outcomes explicit; never acknowledge before durable processing. Pull uses scoped cursor, tombstones and snapshot recovery; policy change invalidates stale projections. Preserve unsynced events across restart and upgrades; actor switching isolates cached data and never transfers authority. No offline privilege changes, unrestricted financial posting or regulated actions requiring online validation. Detailed grant and conflict policies deferred to ATOMS-006.

## API-08 — Integrations and AI

Connector identity separate from user identity; scoped credentials in vault, rotation and revocation, explicit source ownership, mapping version and tenant binding. Inbound webhooks verify signature over raw body, timestamp window and replay identity before processing; persist receipt and deduplicate, reject invalid scope. Outbound delivery signed with rotating keys, bounded retries and reconciliation; validate destinations against SSRF and redirect risks. External systems cannot bypass native transaction commands; MAWRID optional. AI entitlement checked at platform, plan, business, module and feature levels before enqueue, execution and provider call; usage limits atomic, kill switch blocks new work and contains running jobs. AI-disabled UI hidden and API denied; deterministic workflows remain. AI outputs are untrusted proposals, never direct privileged writes; human approval and ordinary authorization for actions. Minimize/redact data, provenance, retention and authorized history; no secrets in prompts. Detailed integration and AI policy deferred to ATOMS-006/007.

## API-09 — Observability, compatibility and acceptance

Generate correlation IDs, structured redacted logs, traces and scoped audit evidence; distinguish actor, device, tenant, action, decision and outcome. Health endpoints disclose minimal public status; readiness checks dependencies without leaking credentials. Monitor latency, error rate, queue age, retries, reconciliation discrepancies and denied access; avoid sensitive or high-cardinality labels. Bound request timeouts and concurrency, use circuit breakers for external dependencies; fail closed for security and financial decisions. Contract tests compare OpenAPI changes and event schemas, validate old clients and offline versions; staged deployment and rollback preserve durable events. Numerical limits, SLOs and load profiles require ATOMS-008 approval and evidence.

Proposed acceptance categories: API-AC-01 identity and tenant isolation; 02 action/field authorization and approval; 03 validation and safe errors; 04 idempotency and concurrency; 05 payment uncertainty and financial reconciliation; 06 outbox/inbox crash and replay; 07 WebSocket revocation and reconnect; 08 offline partial outcomes and recovery; 09 signed webhook replay and SSRF; 10 AI-disabled parity and kill switch; 11 compatibility and migration; 12 observability and load benchmarks. Each operation ultimately requires exact request/response schema, actor/scope, permission ID, domain invariant, event contract and positive/negative acceptance references. Candidate catalog is not a complete endpoint inventory or semantic traceability closure. All four CP004 obligations remain open. No runtime code, OpenAPI file, database or infrastructure created.

## API-10 — Approved database refinements carried forward

DB-REF-01–12 and credential ownership clarification are approved for ATOMS-005.FINAL: internal IDs versus business numbering; historical versions; multi-currency and FX sources; deduplication and merge; analytical isolation; retention and legal hold; residency; transactional sequencing; effective-dated policies; resumable imports/exports; reconciliation; release/offline compatibility. Identity credential references and connector credential references require distinct ownership and access paths. ATOMS-005.FINAL incorporates these requirements in DB-09 and DB-10; the prior ATOMS-005.2 assignment preserved the database document unchanged.

## API-11 — Approved API refinements

- API-REF-01: Assign stable operation IDs independent of route labels; map each to canonical feature/action and field policies, actor and resource scope. Shared operations reuse reviewed authority semantics; no inferred grants from matching names.
- API-REF-02: Bulk commands declare atomic or partial mode, bounded item count, per-item authority and idempotency, explicit outcomes and retry eligibility. Never silently partially post an atomic financial operation.
- API-REF-03: Durable jobs expose scoped status, progress, checkpoints, cancellation and recovery. Revalidate authority at execution and download; cancellation cannot undo settled effects. Resume with deduplication and reconciliation.
- API-REF-04: Apply versioned quotas by plan, tenant, connector and operation with atomic usage accounting, safe throttling and audited exceptions. Quotas never grant access or block required safety/recovery controls without an alternative.
- API-REF-05: Developer portal publishes approved versioned contracts and examples; sandbox uses synthetic data, isolated credentials and endpoints, no live payments or notifications. Production activation requires scoped approval.
- API-REF-06: Machine identities use narrowly scoped short-lived credentials, audience binding, rotation, revocation and audited ownership. No shared human sessions or unrestricted service accounts; distinguish platform and tenant namespaces.
- API-REF-07: Maintain versioned event schema registry with producer ownership, compatibility checks and consumer contracts; incompatible changes require explicit migration. Reject or quarantine unsupported payloads without losing evidence.
- API-REF-08: Recovery console supports scoped replay preview, gap detection, reconciliation and independent approval for sensitive replay. Preserve original event identity and deduplication; never replay external payment effects blindly.
- API-REF-09: Standard approval contract binds request, resource/version, action, amount, actor, scope, expiry and independent approver; execution revalidates all conditions and consumes approval atomically where applicable. Reject stale or reused approvals.
- API-REF-10: Attachments use scoped metadata, bounded upload, quarantine, type/content validation, malware scanning, authorized short-lived download and retention/hold policies. Prevent path traversal, unsafe rendering and public exposure; recheck authorization on retrieval.
- API-REF-11: Publish API/event/client compatibility and retirement windows; use contract tests, staged rollout and rollback with durable event preservation. Unsupported offline clients retain unsynced work and receive a safe upgrade/recovery path.
- API-REF-12: Maintain operation-to-REQ/PAGE/FEAT/PERM/field/domain/event/acceptance mapping with explicit unresolved entries and reviewed equivalence. No operation released without positive and negative authorization, integrity and recovery evidence.

## API-12 — Consolidated dependency and acceptance boundary

All 24 DB-D01–24 groups have representative API rows, not exhaustive operation mappings. DB-D03–05 establish verified scope before domain mutations; DB-D06/09 supply versioned catalog and price snapshots to DB-D07; DB-D08/10/14 enforce tender, stock and redemption invariants; DB-D17 consumes approved posting events, DB-D18 reconciles; DB-D19/20 enforce resource and configuration versions; DB-D21–23 use the same domain commands; DB-D24 supplies durable event and audit evidence. These are candidate dependency contracts, not a validated complete dependency graph. API-05 caller-scoped idempotency matches DB-06; DB-10 separates credential ownership. For every operation review request/response schemas, state transitions, source ownership, exact permission/field scope, transaction boundary, event version, migration compatibility and acceptance evidence. ATOMS-006 owns detailed security, AI and offline policies; ATOMS-007 connector contracts; ATOMS-008 numerical targets, governance gate mapping and acceptance evidence. CP004-OBL-01–04 remain open. No physical schema, executable OpenAPI, implementation or runtime test is claimed.
