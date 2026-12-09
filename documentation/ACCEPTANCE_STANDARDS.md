# ATOMS — Master Acceptance Criteria, Testing Strategy & Performance Targets

Status: approved planning scope and initial targets; detailed measurement protocols proposed for review. No runtime evidence. CP-009 and 008.1 baseline. All existing architecture contracts remain mandatory.

## AC-PLAN-01 — Acceptance governance

Every release-scope requirement must have canonical REQ/PAGE/FEAT/PERM/field/resource/domain/event/AC mapping and test evidence; governance-only requirements use evidence without invented UI. Missing mapping denies activation. Gate IDs below are planning labels, not replacements for canonical AC identifiers. Record applicability by feature and risk, independent reviewer for high-risk changes, actual result and evidence. Unknown, skipped, failed and not run are not pass. N/A requires reason, reviewer and scope; never waive a mandatory invariant.

## AC-PLAN-02 — Constitution category mapping

Preserve AGENTS section P categories as recorded in ROAD-15. The mapping is many-to-many and minimum coverage, not a restriction on additional tests.

| Category | Original testing category | Minimum gate mapping | Evidence |
|---|---|---|---|
| T01 | Unit | 01,02,04,05,06,07,08 | Deterministic rule and boundary assertions |
| T02 | Integration | 01,03,05,06,07,08,11 | Real isolated persistence and adapter contracts |
| T03 | Authorization | 02,03,04,05,06,07,08 | Allow/deny, revocation, direct API and field projection |
| T04 | Tenant isolation | 03,04,06,07,08,10,11 | Cross-tenant attempts across stores, jobs and restore |
| T05 | API validation | 01,02,04,05,07 | Strict schema, bounds, idempotency and errors |
| T06 | Business-rule | 01,05,06,07,08 | State transitions, limits and invariants |
| T07 | Financial integrity | 05,06,07,11 | Exact balanced journals and reconciliation |
| T08 | Offline synchronization | 06,02,03,05,10,11 | Crash, duplicate, reorder, revoke and durable receipts |
| T09 | End-to-end | 01,02,03,05,06,07,08,09,10,11 | Role-based journeys and failure paths |
| T10 | Security regression | 02,03,04,05,06,07,08,11 | Abuse cases, dependency and configuration scans |
| T11 | Accessibility | 09,01 | Keyboard, screen reader, touch, RTL and contrast |

Gate numbers refer to GATE-01–11. Performance, recovery and regulatory evidence supplement these categories. OBL-01 mapping proposed complete at documentation level pending final source reconciliation and approval; no tests executed.

## AC-PLAN-03 — Domain acceptance gates

### GATE-01 — Functional correctness

Acceptance: Complete approved workflows and reject invalid state transitions; test boundary quantities, dates, industry configuration and independent order/payment/fulfillment states.

Blocking condition: Wrong totals, invalid transitions or missing required workflow block affected release.

### GATE-02 — Authorization

Acceptance: Test each canonical action with allowed and denied actors, expired assignment, field masking/export, scope and entitlement; direct API must match UI. Test independent approval and stale policy fencing.

Blocking condition: Any unauthorized access or missing mapping blocks activation.

### GATE-03 — Tenant isolation

Acceptance: Use two or more tenants and multiple legal entities/facilities; attempt cross-scope IDs, joins, search, cache, exports, jobs, webhooks, offline and backup restore.

Blocking condition: Any cross-tenant disclosure or mutation blocks release.

### GATE-04 — Security and privacy

Acceptance: Exercise SEC controls: session rotation, CSRF/CORS, bounded input, injection, SSRF, secret handling, audit redaction, dependency and abuse tests; verify recovery and support access.

Blocking condition: Critical defects block package; unresolved high-risk defects block affected release; no invariant waiver.

### GATE-05 — Financial integrity

Acceptance: Concurrent sale/refund/posting, exact decimals, FX, period locks, immutable balanced journals, source uniqueness, unknown provider outcomes and independent approvals. Reconcile cash, stock, provider and ledger.

Blocking condition: Any imbalance, duplicate effect, unauthorized posting or unexplained discrepancy blocks activation.

### GATE-06 — Offline and devices

Acceptance: Test signed bounded grants, device/actor switch, crash, disk full, clock rollback, partitions, replay, revoked device, durable ack, replacement and hardware failure.

Blocking condition: Lost acknowledged local operation, unsafe grant or duplicate effect blocks offline activation.

### GATE-07 — Universal integrations

Acceptance: Apply INT-01–26 and all 12 category profiles; test sandbox, scoped consent, signatures, mapping, quota, revocation, late responses and unknown effects.

Blocking condition: Unsafe external effect, missing provider evidence or unauthorized dispatch blocks connector.

### GATE-08 — Optional AI

Acceptance: Disable globally and per tenant/capability; verify hidden UI, blocked API/jobs/provider, late output suppression, quota and injection resistance; deterministic core parity.

Blocking condition: Any bypass, unapproved data transfer or mandatory AI dependency blocks capability.

### GATE-09 — Accessibility and localization

Acceptance: WCAG 2.2 AA target; keyboard, focus, contrast, screen reader, touch, reduced motion, RTL, locale currency/date and timezone; test real devices.

Blocking condition: Critical inaccessible workflow or incorrect locale financial meaning blocks affected release.

### GATE-10 — Performance and reliability

Acceptance: Run approved workload profiles with correctness assertions, latency, errors, queue age and resource saturation; compare baseline and regression.

Blocking condition: Missed applicable target or unbounded resource growth blocks release until resolved or scope explicitly reduced without weakening invariants.

### GATE-11 — Recovery and release

Acceptance: Isolated restore, migration compatibility, recovery of offline and external effects, deployment rollback/compensation, signed evidence and independent release approval.

Blocking condition: Unverified restore, lost evidence, unresolved critical defects or missing required certification blocks release.

## AC-PLAN-04 — Three-level testing

Level 1 every package: build/type/lint, affected unit and contract checks, critical authorization, isolation, security, migration and financial invariants. Level 2 module completion: applicable T01–11, integration/E2E, concurrency, cross-module regression and evidence review. Level 3 before pilot/release: complete release-scope regression, independent security review, load, restore, devices, jurisdiction and provider certification. Consolidate automated runs; no postponement of essential checks. A failed essential check stops acceptance and checkpoint promotion.

## AC-PLAN-05 — Approved numerical targets

| Metric | Target | Measurement boundary |
|---|---|---|
| Local POS interaction | p95 <= 100 ms | Input to visible committed UI response, not external payment |
| Local product search | p95 <= 200 ms | Query input to rendered results on local index |
| Eligible offline commit | p95 <= 500 ms | Command submission to durable local journal and projection acknowledgment |
| Standard API read | p95 <= 500 ms | Gateway receipt to complete response, including auth and DB |
| Standard API write | p95 <= 1 s | Gateway receipt to durable commit and response, excluding external provider latency separately reported |
| Standard dashboard | p95 <= 2 s | Navigation to usable authorized dashboard with freshness shown |
| Critical cloud RPO | <= 5 min | Latest recoverable committed critical data versus incident cutoff |
| Critical cloud RTO | <= 60 min | Incident declaration to verified critical service recovery |
| Monthly cloud availability | >= 99.9% | Successful eligible service probes / scheduled probes; planned downtime counted |

Report end-to-end provider latency separately; never hide failures by excluding them from availability or reporting only successful latency. Report timeout and error rates with p95. At 30 days 99.9% allows 43.2 minutes unavailable; this is a target, not SLA. RTO is a separate disaster recovery objective, not an availability exemption.

## AC-PLAN-06 — Approved workload sizes and proposed measurement protocol

| Profile | Concurrent users | Products | Daily transactions |
|---|---:|---:|---:|
| Small | 5 | 5000 | 1000 |
| Medium | 50 | 50000 | 10000 |
| Enterprise | 500 | 500000 | 100000 |

Proposed reproducible protocol: synthetic datasets with 30 days history for each profile, 70% reads/30% writes as initial mixed workload, 10 min warmup, 30 min steady run, three repetitions, at least 1000 samples per measured operation where feasible. Report each run p50/p95/p99, throughput, errors, CPU/memory/IO, DB locks and queue age. Do not average percentiles; each run must meet applicable target. Proposed unexpected error budget <= 0.1% of valid requests; zero invariant violations. Record actual CPU, RAM, storage, OS, runtime, DB version, topology, network and dataset seed. Candidate local baseline 4 CPU cores, 8 GB RAM, SSD; candidate isolated cloud baseline 4 vCPU/16 GB app and 4 vCPU/16 GB DB, SSD; validate representative actual devices and production topology separately. These hardware and mix assumptions require final review, not capacity promises.

## AC-PLAN-07 — Additional benchmark profiles

- Multi-tenant: proposed 20 small tenants plus one medium tenant concurrently; burst one tenant to twice its baseline for 5 min; other tenants retain standard API targets and zero isolation violations. Scale to enterprise mix separately.
- Offline sync: proposed 10000 eligible queued events across 10 devices, 10% duplicate replay and reordered delivery; reconnect at 10 Mbps/100 ms RTT; target drain within 15 min after stable reconnect excluding human conflict resolution, zero lost/duplicate effects; report unresolved conflicts separately.
- Analytics: proposed 3 million historical transaction rows and 10 concurrent reports alongside medium transaction workload; standard dashboard p95 <= 2 s, large asynchronous report acknowledgment <= 1 s and completion <= 120 s for defined indexed report; preserve standard transactional targets. Record query shape and freshness.
- Containment: proposed online policy enforcement at next authorization/dispatch/commit boundary, zero new unauthorized effects after effective fence; alert/queue containment p95 <= 5 s in test topology. Disconnected exposure bounded by signed grant, not instantaneous revocation. External in-flight effects reconciled, not guaranteed recalled.
- Recovery: restore isolated backup and replay to verified cutoff; measure RPO/RTO including validation and reconciliation. No unsynced offline evidence deletion. Run interruption and restore drills before release.

Additional numerical targets and measurement configurations are proposals for final approval. No benchmark executed. OBL-04 numerical profiles documented pending final acceptance; actual capacity and recovery evidence remain release gates.

## AC-PLAN-08 — Test environment and evidence

Use synthetic fixtures, isolated databases, separate tenant identities and test/live provider credentials; never production secrets or customer records. Pin dependencies and test seed; record commit, environment, commands, test IDs, expected/actual, pass/fail/skip/N/A, durations, sanitized artifacts, reviewer and recovery. Preserve AGENTS reporting requirements; this supplement does not replace them. Test real DB constraints and transactions, not mocks alone; external mocks cannot certify providers. Record flaky tests as unresolved, not silent retry passes.

## AC-PLAN-09 — Release and defect disposition

Critical security, tenant, financial and data loss defects block acceptance; high-risk defects block affected release. Lower-risk debt needs owner, deadline, impact, regression evidence and explicit review. Feature flags default off until applicable gates pass; flags never bypass authorization. Pilot and production require separate approval, country/provider/hardware eligibility, rollback/compensation plan, monitoring and support readiness.

## AC-PLAN-10 — Final planning handoff

OBL-01 and OBL-04 have documented candidate dispositions, not closed runtime obligations. OBL-02 exact semantic traceability and OBL-03 dependency validation remain open; final consolidation must assign blocking slice gates and owners. ROAD-REF-01–06 approved for 008.FINAL: readiness registry, contract ownership/compatibility, complexity classification, regression impact, activation matrix, evidence/debt tracking. No application implementation, provider connection, benchmark or certification in 008.2.

## AC-PLAN-11 — Final approved benchmark protocol and clarifications

The owner approved AC-PLAN-05–07 targets, workload sizes, hardware assumptions and detailed protocols for engineering acceptance; they are not measured capacity or contractual SLA. The following clarifications govern measurement; new numeric protocol choices are engineering defaults subject to review at checkpoint.

- AC-REF-01 — Samples: require at least 1000 attempted observations per measured operation per steady-state run for p95 acceptance; extend steady-state or run a separately documented equivalent workload when insufficient. Do not pool repetitions to hide failures. Record attempted, successful, timeout and error counts; report successful latency and timeout/error rates separately, and count failures against the error budget. Insufficient samples are inconclusive, never pass. Rare recovery drills use their own explicit scenario evidence, not this latency sample rule.
- AC-REF-02 — Availability: schedule synthetic critical-path probes every 60 seconds from at least two independent locations per supported production region; include authenticated read/write using isolated synthetic tenant, gateway and persistence. Count a scheduled interval unavailable if required probes fail or telemetry is missing unless independently verified equivalent evidence establishes success. Record coverage, region and dependency outages; planned downtime counts. Report per-region and aggregate availability without masking regional failures. No SLA claim.
- AC-REF-03 — Sustained load: before enterprise release run at least 8 hours of representative mixed workload with periodic bursts, queue drain and recovery observation. Track memory, handles, connections, disk, queue age, locks, CPU and latency over time; compare post-warmup and post-drain baselines. Unbounded growth, lost operations, invariant violations or missed applicable targets block release. Document bounded cache growth and investigate sustained resource drift; repeat after fixes.
- AC-REF-04 — Regression: compare same workload, hardware, versions, seed and measurement boundary against accepted baseline. Proposed review trigger: p95 latency increase >10% or throughput decrease >10% at equivalent offered load, or material error/resource regression. Investigate and document variance; unresolved material regression blocks affected release pending correction or explicit reviewed scope disposition. Absolute targets and zero invariant violations remain independent hard gates; baseline improvement never excuses missed targets. No baseline means establish one, not claim regression pass.

## AC-PLAN-12 — CP004 obligation disposition and evidence boundaries

- CP004-OBL-01 — Documentation mapping closed upon CP-010 acceptance: original AGENTS section P eleven categories reconciled by name and order with T01–T11; minimum gate mapping retained. Actual applicable tests and AGENTS reporting requirements remain mandatory at each package. No runtime pass implied.
- CP004-OBL-02 — Open: exact semantic feature/field/permission traceability. Domain owner and security reviewer must approve slice mapping before implementation and verify actual evidence before activation. Missing mapping denies; D13 reviews release-scope completeness.
- CP004-OBL-03 — Partially addressed: foundation dependency graph and cross-domain boundary review in ROAD-22. Detailed feature dependency validation remains open, owned by architecture/domain leads; prerequisite versions and evidence block affected slice entry and release. Structural acyclicity is not semantic completeness.
- CP004-OBL-04 — Target-definition documentation closed upon CP-010 acceptance: nine initial targets, six workload profiles and measurement protocols approved; actual benchmark, availability, recovery and device evidence remains pending and blocks applicable release. No measured capacity, certification or production readiness claimed.

These dispositions supersede historical candidate/pending wording in AC-PLAN-02, 06, 07, 10 and ROAD-20 only for approved planning definitions. Preserve all mandatory invariants and actual test obligations. CP-010 completes planned documentation, not application implementation or release acceptance.
