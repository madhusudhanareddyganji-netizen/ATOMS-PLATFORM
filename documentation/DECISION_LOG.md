# ATOMS Decision Log

> Structured record of governance, product, environment, and architectural decisions for **ATOMS-PLATFORM**.
> Unverified historical details, dates, or test outcomes must never be fabricated; unconfirmed items are explicitly marked **Pending**.

---

## Decision Status Legend

| Category | Meaning |
|---|---|
| **Approved Product Requirement** | Authoritative business, functional, security, or UX requirement established by the Product Owner. |
| **Approved Environment Decision** | Verified local workspace, runtime, sandbox, or repository decision confirmed by execution evidence. |
| **Proposed Technical Architecture** | Candidate stack or structural design proposed for ATOMS; requires version and compatibility verification before adoption. |
| **Pending Decision** | Required specification, tooling, or architectural choice not yet approved or verified. |
| **Superseded Decision** | Previous decision replaced by a newer approved decision. |

---

## 1. Approved Product Requirements

| ID | Topic | Decision Summary | Source / Reference |
|---|---|---|---|
| **PR-001** | Universal Multi-Industry Vision | ATOMS is a worldwide multi-industry business OS and universal POS serving small businesses to enterprises. Must not be F&B-only; uses a universal core with configurable industry extensions across 13+ industry verticals. | `ATOMS-001` §3.A |
| **PR-002** | Four-Panel & Multi-Platform Architecture | Maintain four primary panels (Super Admin, Business Owner, Manager, Employee/User), operational apps (POS, waiter, KDS, inventory, workforce, production, delivery, kiosk, customer-facing), web/desktop/Android/iOS targets, and cloud-first + controlled offline operation. | `ATOMS-001` §3.B |
| **PR-003** | Flexible Organization Model | Support configurable relationships across business groups, legal companies, divisions, brands, concepts, countries/regions, facilities, departments, sections, workstations, cost centers, positions, and employees without forcing one rigid hierarchy. | `ATOMS-001` §3.C |
| **PR-004** | Deny-by-Default Access Control | Mandatory server-side authorization across apps, modules, pages, subpages, features, actions, sensitive fields, data scopes, and conditional ops. Explicit deny overrides grants; supports custom owner positions, FOH/BOH templates, SoD, limits, approvals, and temporary grants. Policies and tests required before release. | `ATOMS-001` §3.D |
| **PR-005** | Security-by-Design Baseline | Mandatory tenant isolation, MFA/passkeys, session security, injection/XSS/CSRF/SSRF/IDOR defenses, rate limiting, secure uploads, encryption, secrets management, device enrollment, API/webhook security, audit trails, dependency/secret scanning, fraud prevention, backup/recovery, incident response, and secure offline sync targeting OWASP/NIST. Never weaken security or make unverified compliance claims. | `ATOMS-001` §3.E |
| **PR-006** | Optional AI Governance | AI is strictly optional and never required for core business operations. Super Admin controls availability at global/plan/license/business/module/feature levels; owners may restrict further. Disabling AI shuts off UI, backend endpoints, jobs/agents, and external calls while keeping standard workflows and security active. AI cannot bypass approvals or regulated/safety rules. | `ATOMS-001` §3.F |
| **PR-007** | Universal Integration Ecosystem | Support universal third-party integrations (accounting, marketing, ecommerce, payments, payroll, logistics, CRM, BI, custom connectors, APIs, webhooks, OAuth, scoped service accounts, sync/reconciliation). MAWRID is an optional future native integration only. | `ATOMS-001` §3.G |
| **PR-008** | Double-Entry Financial Integrity | Simple accounting UI backed by full double-entry accounting using exact decimal or integer minor-unit math (never floating point). Balanced journals, legal-entity separation, immutable posted transactions, reversals, reconciliation, audit history, and transactional/reliable workflows. | `ATOMS-001` §3.H |
| **PR-009** | Controlled Offline Operation | Encrypted local storage, scoped/expiring authorization, trusted devices, durable transaction queues, idempotency, reconciliation, duplicate prevention, online verification for high-risk actions, and zero silent data discard. | `ATOMS-001` §3.I |
| **PR-010** | ATOMS Essence Design System | Modern futuristic enterprise UI with light/dark modes, custom user accent colors, responsive accessible components, shared tokens, industry-adaptive workspaces, controlled animations, and clear loading/error/empty states. No unauthorized redesigns. | `ATOMS-001` §3.J |
| **PR-011** | ATOMS Space Designer | Configurable 2D/3D operational spaces (floors, furniture, materials, lighting, zones, tables, industry resources) with authorized operational split views and consistent 2D/3D operational identities across restaurants, salons, workshops, warehouses, retail, and other industries. | `ATOMS-001` §3.K |
| **PR-012** | Public Website & Launch Studio | Industry demos, personalized trials, dynamic onboarding questionnaires, configurable business/org templates, validated migration (Excel, CSV, PDF, DB, APIs), and strict isolation of demo, sandbox, and live data. | `ATOMS-001` §3.L |
| **PR-013** | Modular Agile, DevSecOps & Parallel Rules | Controlled packages with explicit acceptance criteria, shared services, isolated branches/worktrees for parallel work after foundation/contracts are set, mandatory applicability of all 11 testing categories (any inapplicable test category must be explicitly identified with reasons), 17-document governance registry, and 12-item mandatory reporting. | `ATOMS-001` §3.M–R, `ATOMS-001-FINAL` |

### Approved Governance Decisions

| ID | Topic | Decision Summary | Decision History & Reference |
|---|---|---|---|
| **GOV-001** *(formerly **PEND-008**)* | Accepted Governance Sections `S–X` | Accepted permanent governance requirements in `AGENTS.md` covering Requirements Traceability (§S), Change Impact & Regression Protection (§T), Database & Test Environment Safety (§U), Commercial Entitlements (§V), Data Privacy & Information Protection (§W), and Recovery & Completion Gates (§X). | Proposed by ChatGPT as `PEND-008` in `ATOMS-001-FINAL`; accepted by Product Owner in `ATOMS-CP-002` |

---

## 2. Approved Environment Decisions

| ID | Decision | Verified Evidence / Constraints | Reference |
|---|---|---|---|
| **ENV-001** | Baseline Workstation & Runtimes | Verified macOS `12.7.6` (`BuildVersion: 21H1320`, `x86_64` Intel), Node.js `v24.21.0`, npm `11.19.0`, and `pnpm` `10.34.9` inside `/Users/mac/Desktop/ATOMS POS PROJECT/ATOMS-PLATFORM`. | `ATOMS-000`, `ATOMS-000.2` |
| **ENV-002** | Narrowly Scoped `pnpm` Sandbox Access | Resolved `operation not permitted: pnpm` without disabling sandbox protections by granting narrow read access to `/Users/mac/.npm-global/bin/pnpm` and `/Users/mac/.npm-global/lib/node_modules/pnpm`. | `ATOMS-000.1`, `ATOMS-000.2` |
| **ENV-003** | Personal `.npmrc` Isolation Preserved | Personal `/Users/mac/.npmrc` remains inaccessible (`EPERM`) to the agent inside the sandbox; this restriction must remain preserved. | `ATOMS-000.2`, `ATOMS-001` §3.N |
| **ENV-004** | Repository Ignore Hardening & Checkpoint | Hardened `.gitignore` (OS artifacts, `.npmrc`/credentials, private/SSH keys, pnpm/test artifacts, local DB/WAL/SHM/dumps/backups, IDE/agent artifacts with `.vscode/*` + negations for shared files, preserving `.env.example`/`.env.template`/`.npmrc.example` and SQL migrations). Verified on 27 synthetic paths and committed at `88a51afc7e2357160a8ee74cd63238e38312125c`. | `ATOMS-000.3`, `ATOMS-000.3-FINAL`, `ATOMS-CP-001` |
| **ENV-005** | Git Author & Branch Policy | Local branch `main`; Git identity configured with GitHub noreply email (`337321127+madhusudhanareddyganji-netizen@users.noreply.github.com`). | `ATOMS-000.3`, `ATOMS-CP-001` |
| **ENV-006** | Permanent Governance Foundation (Accepted) | Product Owner accepted `AGENTS.md` (Sections A–X), `documentation/DECISION_LOG.md`, and `documentation/PROJECT_CHECKPOINT.md` via `ATOMS-CP-002`; committed locally at `daf00fd4cf4a98430ae25a7a26b2f3d1e4e2373e` and verified synchronized with remote by Product Owner. | `ATOMS-001`, `ATOMS-001-FINAL`, `ATOMS-CP-002`, `ATOMS-002.0` |

---

## 3. Document Organization & Specification Architecture Decisions

> Distinct from Product Requirements (`PR-*` / `GOV-*`), these decisions govern how ATOMS specification documents and requirement identifiers are structured.

| ID | Topic | Decision Summary | Status | Source / Reference |
|---|---|---|---|---|
| **DOC-001** | 15-Volume Product Specification Structure | Maintain 15 numbered volumes governed by MASTER_PRD and BUSINESS_RULES. | **Accepted** at CP-003; progress tracked separately. | ATOMS-002.0; ATOMS-CP-003 |
| **DOC-002** | Requirements Identification & Status Standard | Adopt stable prefixed identifiers (`REQ-<VOL>-<NNN>`, `BR-<DOMAIN>-<NNN>`, `APP-*`, `MOD-*`, `PAGE-*`, `SUBPAGE-*`, `FEAT-*`, `PERM-<DOMAIN>-<RESOURCE>-<ACTION>` mapped explicitly to runtime `domain.resource.action`, `SEC-*`, `INT-*`, `AC-*`), preserve existing `PR-*`/`GOV-*`/`ENV-*`/`ARCH-*`/`PEND-*` and historical conceptual IDs, enforce registry uniqueness, and separate specification approval from implementation status. | **Accepted** *(identifier & status conventions accepted via `ATOMS-CP-003`; detailed runtime permission vocabulary pending `PERMISSION_REGISTRY.md`)* | `ATOMS-002.0` §§7–8, `ATOMS-002.0-FINAL` §4, `ATOMS-CP-003` |
| **DOC-003** | Central Foundational Business Rules Baseline | Establish `documentation/BUSINESS_RULES.md` with the 17-field rule schema and 12 foundational rules (`BR-FOUND-001`–`BR-FOUND-012`) distinguishing approved source principles and accepted foundational baseline from proposed/pending derived implementation details without inventing domain-specific rules or numerical thresholds. | **Accepted** *(12-rule baseline accepted at principle/baseline level via `ATOMS-CP-003`; derived implementation details remain proposed/pending)* | `ATOMS-002.0` §9, `ATOMS-002.0-FINAL` §§5–7, `ATOMS-CP-003` |
| **DOC-004** | Specification Foundation Corrections (`ATOMS-002.0-FINAL` & `ATOMS-CP-003`) | Applied reviewer-requested clarifications (`ATOMS-002.0-FINAL`): extensible initial 13 industry coverage, commercial/licensing scope in Volumes 01 & 03, typed/validated effective-dated org relationships, approval non-bypass constraints, AI disablement record retention & cancellation rules, accounting-recognizable journal gating, Super Admin/support access boundaries, and `BR-FOUND-010`–`BR-FOUND-012`. Added two final checkpoint wording corrections (`ATOMS-CP-003`): `BR-FOUND-010` offline data authority/source-of-truth wording and `BR-FOUND-011` non-waivable security change-control & non-guaranteed OWASP/NIST target wording. | **Accepted** *(accepted via `ATOMS-CP-003`; detailed domain workflows remain pending)* | `ATOMS-002.0-FINAL` §§4–8, `ATOMS-CP-003` §§5–8 |
| **DOC-005** | Volume 01 Specification | REQ-01-001–016 and AC-01-001–016; 14 open decision categories retained. | **Accepted at specification level** by Product Owner after ATOMS-002.1-FINAL; unresolved details remain proposed. | ATOMS-002.1-FINAL and explicit owner approval |
| **DOC-006** | Proposed Application Packaging & 50-Module Logical Mapping | Documented the 12 planned application identities (`ATOMS Business` through `ATOMS Global`) as proposed product packaging sharing underlying services, and preserved all 50 logical Business Owner modules including Module 25 mapping historical MAWRID Integration to universal procurement + optional MAWRID. | **Proposed** *(derived packaging details pending explicit approval)* | `ATOMS-002.1` §§11–12 |

---

## 4. Proposed Technical Architecture (Unverified — Pending Compatibility Review)

| ID | Proposal | Notes & Verification Gate | Source |
|---|---|---|---|
| **ARCH-001** | Modular Monolith First | Start with a modular monolith enforcing explicit domain boundaries; extract microservices only when justified by documented requirements. | `ATOMS-001` §3.M |
| **ARCH-002** | Proposed Core Stack | TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, `pnpm`, React Native, and suitable desktop/offline technologies. Exact package versions and compatibility with Node.js `v24.21.0` and macOS `12.7.6` (`x86_64`) **must be verified before adoption**. | `ATOMS-001` §3.M |

---

## 5. Pending Decisions

| ID | Topic | Status | Notes |
|---|---|---|---|
| **PEND-001** | Remaining Planned Documentation & 15 Volumes | **Pending** | 15 authored and accepted at baseline; final audit review and 13 cross-cutting documents pending. |
| **PEND-002** | Technology Version & OS Compatibility Verification | **Pending** | Must verify Next.js, NestJS, Prisma, React Native, desktop/offline runtime, and native addon compatibility against Node.js `v24.21.0` and macOS `12.7.6` Intel before installing dependencies. |
| **PEND-003** | Dependency Installation & Sandbox Store Strategy | **Pending** | No packages installed yet; workspace-local/sandbox-compatible `pnpm` store and registry workflow to be approved before workspace initialization (while keeping personal `.npmrc` inaccessible). |
| **PEND-004** | Automated Secret Scanning Tooling | **Pending** | Selection and CI/pre-commit integration of automated secret scanning remains pending. |
| **PEND-005** | Shared `.npmrc` Policy | **Pending** | `.gitignore` currently ignores `.npmrc`; if a sanitized shared repository `.npmrc` is needed later, decide between `!.npmrc` negation or `.npmrc.example` template workflow. |
| **PEND-006** | Desktop & Offline Persistence Engine | **Pending** | Specific desktop shell and encrypted offline local storage/sync stack to be evaluated in `OFFLINE_ARCHITECTURE.md` and `DATABASE_ARCHITECTURE.md`. |
| **PEND-007** | Production Security & Penetration Testing | **Pending** | Application coding has not started; security verification, SAST/DAST, and penetration testing are future gates. |

---

## 6. Superseded Decisions

- None recorded to date.

## ATOMS-002.2 — Current specification status

Volume 01 accepted by Product Owner after ATOMS-002.1-FINAL review. Volumes 02 and 03 authored as proposed drafts pending review and acceptance. Current totals: **3 of 15 authored; 1 of 15 accepted**. Earlier status entries describe the prior checkpoint and are superseded for current progress only. CP-003 remains the last verified synchronized commit. No application implementation or security testing has started.

## ATOMS-002.2-FINAL — Review corrections

Volume 01 owner acceptance recorded consistently. Volumes 02–03 reviewed and corrected; pending Product Owner acceptance. Module-specific proposed authorities, migration recovery, owner provisioning, AI disablement and license lifecycle clarified. No application implementation or testing. CP-003 remains the last verified synchronized commit.

## ATOMS-002.3 — Current status

Owner explicitly accepted Volumes 02–03 at specification baseline level. Earlier progress entries are historical. 8 authored, 3 accepted, 106 requirement groups. Volumes 04–08 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## ATOMS-002.4 — Current status

Owner explicitly accepted Volumes 04–08 including eight review clarifications. Earlier progress entries are historical. 10 authored, 8 accepted, 128 requirement groups. Volumes 09–10 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## ATOMS-002.5 — Current status

Owner explicitly accepted Volumes 09–10 including eight review refinements. Earlier progress entries are historical. 12 authored, 10 accepted, 155 requirement groups. Volumes 11–12 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## ATOMS-002.6 — Prior refinement traceability

The eight ATOMS-002.5 refinements comprise seven inline clarifications in REQ-09-002, REQ-09-011, REQ-10-001, REQ-10-002, REQ-10-003, REQ-10-008 and REQ-10-010, plus the 128-entry acceptance identifier crosswalk in MASTER_PRD.md. The eighth is a cross-cutting traceability correction, not a missing domain requirement.

## ATOMS-002.6 — Current status

Owner explicitly accepted Volumes 11–12 including eight review refinements. Earlier progress entries are historical. 14 authored, 12 accepted, 185 requirement groups. Volumes 13–14 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## ATOMS-002.7 — Current status

Owner explicitly accepted Volumes 13–14 including eight review refinements. Earlier progress entries are historical. 15 authored, 14 accepted, 203 requirement groups. Volume 15 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## ATOMS-002.FINAL — Current status

Owner explicitly accepted Volume 15 and eight final refinements. 15 authored, 15 accepted, 203 requirement groups. Final audit report review and governance category mapping remain pending; 13 cross-cutting documents pending. CP-003 remains last verified synchronized checkpoint. No implementation or security testing. Earlier progress entries are historical.

## ATOMS-CP-004 — Product Owner checkpoint authorization

All 15 volumes and 203 requirement groups accepted at specification baseline level. Preserve 50 historical module mappings, 128 acceptance aliases and 12 foundational business rules. Structural report reviewed; no implementation or security certification. The following obligations remain open and mandatory before affected implementation:

- CP004-OBL-01: Map all 11 original governance testing categories to domain acceptance gates in ATOMS-008; explicit reviewed reasons for non-applicability.
- CP004-OBL-02: Complete page, feature, field and permission traceability in ATOMS-003.
- CP004-OBL-03: Validate semantic dependencies across ATOMS-003–008.
- CP004-OBL-04: Define numerical performance targets and workload benchmarks in ATOMS-008.

Next assignment: ATOMS-003 after verified CP-004 synchronization. CP-003 is the previously verified remote checkpoint; CP-004 commit identity and synchronization evidence are recorded externally in the execution report. No application coding, database changes or dependency installation authorized. Earlier entries are historical.

## ATOMS-003.1 — Registry foundation

Proposed eight registry documents: standards, application, module, page/subpage, feature, permission, sensitive field and traceability. 17 application/panel entries, 50 historical module mappings, 203 indexed requirements; detailed records pending ATOMS-003.2–FINAL. CP004-OBL-01–04 remain open. No implementation, staging, commit or push.

## ATOMS-003.2 — Proposed registries

Owner accepted ATOMS-003.1 foundation and six refinements. ATOMS-003.2 proposes 40 module groups, 231 page/subpage records, 221 source authority features, 221 permission candidates and 20 field candidates. Exact action placement, field permission links, shared permission deduplication, historical individual aliases and semantic contracts pending. CP004-OBL-01–04 remain open. No implementation, staging, commit or push.

## ATOMS-003.3 — Proposed registries

Owner accepted ATOMS-003.2 baseline and REG-REF-07–12. ATOMS-003.3 proposes 50 module groups, 350 page/subpage records, 356 source authority features, 356 permission candidates and 14 field candidates. Exact action placement, field permission links, shared permission deduplication, historical individual aliases and semantic contracts pending. CP004-OBL-01–04 remain open. No implementation, staging, commit or push.

## ATOMS-003.4 — Proposed registries

Owner accepted ATOMS-003.3 baseline and REG-REF-13–18. ATOMS-003.4 proposes 22 groups, 127 page/subpage records, 154 feature candidates, 154 permission candidates and 26 field candidates. Exact placement, shared action equivalence, field links, individual historical aliases and semantic contracts remain pending. CP004-OBL-01–04 open. No implementation, staging, commit or push.

## ATOMS-003.5 — Proposed registries

Owner accepted ATOMS-003.4 baseline and REG-REF-19–24. ATOMS-003.5 proposes 27 groups, 184 page/subpage records, 184 feature candidates, 184 permission candidates and 16 field candidates; 84 label-match reconciliation rows. Exact placement, canonical action equivalence, field links, individual aliases and semantic contracts remain pending. CP004-OBL-01–04 open. No implementation, staging, commit or push.

## ATOMS-003.6 — Proposed registries

Owner accepted ATOMS-003.5 baseline and REG-REF-25–30. ATOMS-003.6 proposes 30 groups, 184 page/subpage records, 149 feature candidates, 149 permission candidates and 18 field candidates; 48 label-match reconciliation rows. Exact placement, canonical action equivalence, field links, individual aliases and semantic contracts remain pending. CP004-OBL-01–04 open. No implementation, staging, commit or push.

## ATOMS-003.FINAL — Structural consolidation

ATOMS-003.FINAL structural consolidation: 203 source groups indexed; 169 with feature candidates; 34 governance-only mappings; 1076 pages/subpages; 1064 features; 1064 permissions; 94 fields; 712 incorrect BO scope descriptions corrected. REG-REF-31–36 recorded. Semantic acceptance and CP004 obligations remain open. No implementation, staging, commit or push.

## ATOMS-CP-005 — Structural registry checkpoint authorization

Preserve 203 indexed requirements, 1076 pages/subpages, 1064 feature and permission candidates each, 94 field candidates and 36 refinements. Structural baseline only; no runtime grants or semantic acceptance. CP004-OBL-01–04 remain open, including detailed action placement, field mapping, dependency validation and measurable acceptance benchmarks. Next: ATOMS-004 after verified synchronization. No application implementation authorized. Commit identity and synchronization evidence are recorded in the execution report.

## ATOMS-CP-006 — Design specification checkpoint

ATOMS-004 documentation accepted: 18 component families, 21 industry templates, ESS-REF-01–06 and IND-REF-01–08. Preserve CP-005 identifiers and mandatory security constraints. Design tokens and manifests are specifications, not implemented or runtime-tested. CP004-OBL-01–04 remain open. Next: ATOMS-005 after verified synchronization. Commit and remote evidence are recorded in the execution report.

## ATOMS-CP-007 — Universal architecture checkpoint

ATOMS-005 documentation accepted: 24 logical database domains, 24 representative API domain groups, DB-REF-01–12 and API-REF-01–12. Separate identity and connector credential ownership; align caller-scoped idempotency and permanent financial source uniqueness. Preserve mandatory security and existing registry identifiers. Physical schemas, executable OpenAPI, complete semantic mappings and runtime tests remain pending. CP004-OBL-01–04 remain open. Next: ATOMS-006 security, AI and offline architecture after verified synchronization. Commit and remote evidence are recorded in the execution report.

## ATOMS-CP-008 — Security, AI and offline architecture checkpoint

ATOMS-006 documentation accepted: 48 architecture domains, 36 approved refinements and 48 proposed acceptance categories. Preserve mandatory security, optional AI, bounded offline grants, durable transaction evidence and shared authorization/domain contracts. Three historical wording clarifications approved. No runtime implementation or certification; CP004-OBL-01–04 remain open. Next: ATOMS-007 universal integration standards after verified synchronization. Commit and remote evidence are recorded in the execution report.

## ATOMS-CP-009 — Universal Integration Standards checkpoint

ATOMS-007 documentation accepted: 26 sections, 12 connector category profiles, 21 industry profiles, 16 manifest attributes, 12 approved refinements and category-specific acceptance scenarios. Preserve optional MAWRID and AI, scoped connector credentials, mandatory authorization, financial reconciliation and suspension fencing. Correct introductory section range to INT-01–26. Provider-specific manifests, certification, semantic mappings, numerical targets and runtime evidence remain pending. CP004-OBL-01–04 remain open. Next: ATOMS-008 development and acceptance roadmap; no application implementation yet.

## ATOMS-CP-010 — Final master planning checkpoint

Owner accepted ATOMS-008 final planning documents: 23 roadmap sections, 203 requirement routing candidates, 14 workstreams, 12 acceptance planning sections, 11 domain gates, 11 constitution testing categories, six roadmap refinements and four acceptance clarifications. Approved benchmark defaults include 1000 attempted observations per operation per run, 60-second probes from two independent locations per region, missing telemetry counted unavailable unless independently verified, eight-hour enterprise sustained test and 10% regression review triggers. Absolute targets and zero security/financial invariant violations remain mandatory. CP004-OBL-01 and OBL-04 closed at documentation level only; OBL-02 remains open and OBL-03 partially addressed with detailed slice entry and release gates as specified in ROAD-22 and AC-PLAN-12. No runtime acceptance, capacity, certification or production readiness claimed. Planned documentation complete upon verified checkpoint. Next D00 engineering foundation requires explicit authorization; no live operations.
