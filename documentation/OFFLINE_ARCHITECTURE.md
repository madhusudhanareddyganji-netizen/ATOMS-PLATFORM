# ATOMS Universal Offline & Device Architecture

Status: approved scope, proposed technical contracts; not implemented. Anchors: Volume 11 offline requirements, Volume 14 device security, Volume 15 technical acceptance, DB-D21, DB-06, API-07, SEC-03/09/15 and AI-16. OFF-01–16 are section labels, not canonical permission IDs.

## OFF-01 — Universal offline architecture

Cloud PostgreSQL remains authoritative. Support online, authenticated local edge, standalone offline and reconciliation modes. Encrypted SQLite is a candidate device projection and durable command journal, not an independent authoritative ledger. Detect service availability rather than network presence alone; distinguish degraded, disconnected, syncing, conflict and revoked states. Show last successful sync, pending count and policy expiry. Each capability requires explicit offline eligibility by industry, jurisdiction, device and actor; unknown eligibility denies. Core eligible operations do not depend on AI. No promise that all cloud operations work offline.

## OFF-02 — Device registration and enrollment

Enroll online through authorized one-time expiring challenge, verified tenant/facility assignment and device-generated key. Bind device type, installation identity, capabilities, approved software version and enrollment epoch. Separate enrollment, approval, reassignment, suspension and retirement authorities. Never reuse another tenant's local store; reconcile pending work before reassignment. Inventory devices, last contact, version, risk and ownership. Shared registers use individual employee sessions, not shared employee credentials. Lost device replacement creates a new identity; no cloning active credentials.

## OFF-03 — Trusted device identity and cryptographic keys

Use OS keystore or hardware-backed keys where supported; generate nonexportable signing keys where feasible. Sign canonical event envelope including tenant, facility, actor, device, enrollment epoch, sequence, event ID and payload hash. Verify algorithm, key version and signature server-side; protect against replay and key substitution. Separate signing and encryption keys, rotate online and retain verification history for authorized reconciliation. Device attestation is a risk signal, not proof of user authority. Rooted or compromised devices deny sensitive offline operations. No custom crypto or shared fleet secret.

## OFF-04 — Encrypted local database

Store only authorized minimum catalog, prices, tax versions, resource and operational projections; exclude raw card data, credentials and unnecessary HR/customer data. Use reviewed encrypted SQLite implementation, OS-protected key wrapping, encrypted journals and backups; test temporary files and crash dumps. Partition by tenant, facility and actor where appropriate. Lock on employee switch and invalidate prior actor projections without deleting pending evidence. Use transactional schema upgrades, integrity checks and storage quotas; reserve space for pending events. Never evict unsynced commands to free space. Secure deletion is best effort on flash storage; key destruction requires recovery review.

## OFF-05 — Signed offline permissions and expiry

Issue signed grants online with actor, device, tenant, facility, policy version, allowed actions, resource scope, amount/count limits, validity and enrollment epoch. Entitlement and explicit denial remain mandatory. Use trusted server time anchor and monotonic elapsed time; clock rollback, reboot without reliable time evidence or expired grant blocks new restricted actions until revalidation. Local PIN unlock is not privileged approval. No offline role changes, delegation creation or permission expansion. Revocation cannot instantly reach disconnected devices; bound exposure with short grants and quotas. Server evaluates current policy and historical grant evidence on sync; revoked or disputed effects enter controlled reconciliation, not silent loss.

## OFF-06 — Offline transaction engine

Use shared deterministic pricing and validation contracts with versioned catalog, tax, discount and currency snapshots. Allow eligible cash sales, draft order edits, local fulfillment and receipts under valid grants and limits. Persist command and local projection atomically before reporting local success; distinguish provisional from server accepted. Allocate opaque event/order IDs locally; fiscal document numbering requires approved reserved series or provisional identifiers per DB-REF-08. Preserve original customer receipt and cash evidence even if cloud rejects. No unrestricted final journal posting, payroll release, regulated action requiring online verification, privilege change or AI dispatch. Returns and discounts default online unless explicitly bounded and legally eligible.

## OFF-07 — Offline payment and tender policies

Cash records require actor, drawer session, exact amount, currency and local receipt evidence. Card acceptance only through approved terminal/provider offline capability and jurisdiction policy; never collect PAN/CVV in ATOMS or fabricate authorization. Distinguish pending provider outcome, authorized, captured and settled; unknown outcome reconciles before retry. Default deny offline gift card, store credit and loyalty redemption unless preallocated nonoverlapping spend rights and explicit risk policy exist. Mixed tenders retain independent outcomes. Refunds default online; any approved offline exception requires bounded original-sale evidence and nonoverlapping rights. No duplicate charge or automatic refund to resolve sync conflicts.

## OFF-08 — Inventory and stock synchronization

Local stock is a timestamped projection, not global availability. Reserve bounded device or edge allocations where strict availability is required; otherwise explicitly approved provisional stock policy with reconciliation. Track lot, serial, unit, location, expiry and quarantine; regulated or unique serial operations deny when required validation is unavailable. Persist movements with source event IDs and exact quantities; cloud owns valuation and final balance. Reconcile shortages and competing allocations through authorized adjustments, never silently overwrite stock or financial evidence.

## OFF-09 — Multi-terminal concurrency

Use aggregate versions and stable IDs; local edge may coordinate eligible orders and reservations under explicit scoped authority. Avoid last-write-wins for money, stock, payments and bookings. Partition scarce rights by device or use a single fenced edge coordinator; prevent split-brain by disabling shared mutations when coordinator authority cannot be proven. Standalone terminals may create independent orders within limits, not assume exclusive ownership of shared tables. Merge only explicitly commutative operations with reviewed semantics; conflicting edits require reconciliation. Cloud revalidates capacity, versions and financial invariants.

## OFF-10 — Durable event queue and crash recovery

Atomically persist command, local state and sequence allocation; use durable SQLite transaction settings validated against power loss. Queue states include pending, sent, accepted, rejected, conflict and uncertain; sent is not accepted. Retain immutable original payload and hash, attempt metadata and durable server receipt. Retry with bounded backoff and jitter; no deletion before verified receipt and retention eligibility. Recover after crash, disk pressure, app restart and upgrade; detect corruption and quarantine without overwriting evidence. If durable write fails, stop new transactions and display recovery instructions. Backups of pending work must be encrypted, scoped and tested; never restore a cloned active device identity.

## OFF-11 — Synchronization protocol and acknowledgments

Use API-07 scoped push/pull with bounded batches, signed envelopes, event ID, sequence, expected aggregate version and schema version. Authenticate transport and device; server verifies signature, scope, grant, current policy, limits and invariants. Deduplicate durably by scoped event identity; same identity with different payload is a security conflict. Acknowledge only after durable processing; per-event accepted/rejected/conflict/pending results include stable receipt and safe reason. Sequence gaps trigger explicit recovery, not silent skipping. Pull uses scoped cursors, tombstones, versioned snapshots and integrity checks; apply projection and cursor atomically. Reconnect revalidates device and actor; preserve unsynced work during snapshot refresh. At-least-once delivery, not exactly-once network guarantee.

## OFF-12 — Conflict detection and resolution

Classify duplicate, stale version, policy revocation, price/tax change, stock shortage, payment uncertainty, resource collision and invalid schema. Show authorized recovery queue with original evidence, current state, reason and proposed correction. Separate review, approval and execution; preserve original event identity and link corrective commands. Never silently discard cash received, fulfilled goods or printed receipts. Reconcile real-world effects with approved compensating entries; no automatic retry of irreversible payment effects. Restrict sensitive conflict evidence by field and tenant. Track owner, age and outcome; escalate unresolved financial discrepancies.

## OFF-13 — Local network and edge services

Optional authenticated edge service coordinates eligible local workflows such as kitchen routing and register communication. Use mutually authenticated encrypted channels, explicit enrollment and scoped discovery; LAN presence is not trust. Separate guest networks and restrict inbound/egress ports. Edge stores bounded projections and durable queue, not unrestricted cloud credentials or authority. Use fenced coordinator leases with conservative expiry and no unsafe automatic failover. If edge fails, devices fall back only to standalone eligible operations; preserve edge and device evidence and deduplicate on reconnect. No assumption of internet-independent card processing.

## OFF-14 — Hardware and peripheral management

Version device capability profiles and approved adapters for printers, drawers, scanners, scales, customer displays, payment terminals and kitchen screens. Validate device identity and supported protocol; restrict arbitrary commands and network destinations. Drawer open, reprint and manual override have distinct permissions and audit. Receipt print failure does not reverse a committed sale; reprint marked and linked to original. Payment terminal outcomes verified via approved adapter, not user-entered approval. Scales and fiscal hardware require jurisdiction-specific validation. Maintain driver compatibility, health and safe fallback; no claim all hardware supported.

## OFF-15 — Device revocation and remote containment

Authorized security staff may suspend or revoke enrollment, sessions, grants and keys; block new sync mutations and isolate compromised device evidence through a restricted recovery path. Remote lock or wipe is best effort when device reconnects; cannot guarantee disconnected execution. Prefer quarantine and preserve unsynced evidence before destructive wipe where safe; urgent containment may require explicit risk decision and audit. Revalidate on every reconnect and grant refresh. Recovery access cannot authorize new sales or expose unrelated tenant data. Require independent review for reactivation, replacement or recovery of sensitive records.

## OFF-16 — Offline recovery and acceptance criteria

Require isolated tests for OFF-AC-01–16 corresponding to operating modes, enrollment, key lifecycle, encrypted storage, grant expiry and clock tampering, local transaction durability, tender uncertainty, stock allocation, multi-terminal conflict, crash/upgrade, sync deduplication, reconciliation, edge partition, hardware failure, revocation and end-to-end recovery. Include power loss, disk full, corrupted queue, duplicate/reordered events, revoked actor, stolen device, incompatible client and AI-disabled parity. Reconcile receipts, cash, payments, stock and ledger after reconnect; prove no silent loss or duplicate financial effect. Define measured offline duration, quotas, queue capacity, sync latency and recovery targets in ATOMS-008; no numerical guarantees yet. Exact action/field mappings, hardware/provider certification and jurisdiction review remain pending. All four CP004 obligations remain open.

## Approved refinements carried forward

SEC-REF-01–12 and AI-REF-01–12 are approved for ATOMS-006.FINAL. AI refinements: capability registry and risk classification; versioned prompts; evaluation sandbox; citations and uncertainty; scoped knowledge retention; content review; forecast accuracy; departmental/facility/employee budgets; provider-independent routing; automation simulation; artifact classification and sharing; incident investigation and containment verification. ATOMS-006.3 preserved existing security and AI documents unchanged before 006.FINAL consolidation. No runtime code, database, device enrollment, provider connection, infrastructure or tests executed.

## Approved refinements — ATOMS-006.FINAL

- OFF-REF-01 — Fleet dashboard: Show scoped enrollment, trust, version, grant expiry and pending work; separate view and containment authorities.
- OFF-REF-02 — Offline limits: Version duration, amount and count caps by capability and jurisdiction; allocate nonoverlapping rights; lower limits cannot expand higher policy.
- OFF-REF-03 — Sync health: Display last durable acknowledgment, queue age, conflicts and unknown outcomes; distinguish local from cloud success.
- OFF-REF-04 — Readiness checks: Verify grant, clock, storage, catalog versions and required peripherals before eligible operation; fail closed on missing prerequisites.
- OFF-REF-05 — Device replacement: Enroll new identity, quarantine old credentials and recover encrypted pending evidence through approved reconciliation; never clone active identity.
- OFF-REF-06 — Dependency ordering: Prioritize bounded batches without skipping causal dependencies or sequence gaps; avoid starvation and retain stable event IDs.
- OFF-REF-07 — Application updates: Check compatibility, preserve encrypted pending work, use transactional migrations and tested recovery; block unsafe upgrade or downgrade.
- OFF-REF-08 — Edge topology: Monitor authenticated peers, coordinator epoch and lease health; disable shared mutations when fencing cannot be proven.
- OFF-REF-09 — Hardware diagnostics: Test approved adapters with nonfinancial diagnostic commands; separate test and live actions; audit drawer and fiscal device operations.
- OFF-REF-10 — Policy simulation: Preview eligibility, affected devices and grant limits without issuing live grants; require authorized activation and current policy checks.
- OFF-REF-11 — Storage protection: Reserve durable queue capacity, warn before exhaustion, stop new writes when durability fails; never evict pending evidence.
- OFF-REF-12 — End-of-day reconciliation: Compare drawer, receipt, payment, stock and ledger evidence across terminals; flag pending or uncertain effects and require authorized correction before final close.

## Shared architecture contracts — ATOMS-006.FINAL

Mandatory security restrictions prevail over AI entitlement and offline eligibility. All channels use canonical action, field and resource policies; missing mapping denies. Current policy and historical offline grant evidence are distinct; revoked events enter restricted reconciliation rather than silent deletion. AI gateway and device enrollment epochs fence new work; disconnected revocation and already-dispatched provider calls have bounded but nonzero exposure. Neither AI nor edge services may directly write authoritative domain records. Preserve exact monetary values, scoped idempotency, immutable source evidence and independent approvals; reconcile uncertain external effects before retry. Recovery-only access cannot grant new business operations. Audit, privacy, key lifecycle and tenant isolation apply to derived artifacts, local queues and backups. Deterministic security and eligible core operations remain independent of AI.

Acceptance boundary: 48 existing evidence categories are proposed, not executed. Cross-channel policy mapping, jurisdiction/provider/hardware validation, numerical limits, containment latency, recovery targets and semantic dependency verification remain pending. ATOMS-007 extends connector contracts; ATOMS-008 reconciles governance gates and measurable acceptance. CP004-OBL-01–04 remain open. No runtime implementation or certification is implied.
