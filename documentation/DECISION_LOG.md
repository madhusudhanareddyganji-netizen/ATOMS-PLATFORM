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
| **ENV-006** | Permanent Governance Foundation (Accepted) | Product Owner accepted `AGENTS.md` (Sections A–X), `documentation/DECISION_LOG.md`, and `documentation/PROJECT_CHECKPOINT.md` via `ATOMS-CP-002`; approved for local checkpoint commit (not pushed to remote). | `ATOMS-001`, `ATOMS-001-FINAL`, `ATOMS-CP-002` |

---

## 3. Proposed Technical Architecture (Unverified — Pending Compatibility Review)

| ID | Proposal | Notes & Verification Gate | Source |
|---|---|---|---|
| **ARCH-001** | Modular Monolith First | Start with a modular monolith enforcing explicit domain boundaries; extract microservices only when justified by documented requirements. | `ATOMS-001` §3.M |
| **ARCH-002** | Proposed Core Stack | TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, `pnpm`, React Native, and suitable desktop/offline technologies. Exact package versions and compatibility with Node.js `v24.21.0` and macOS `12.7.6` (`x86_64`) **must be verified before adoption**. | `ATOMS-001` §3.M |

---

## 4. Pending Decisions

| ID | Topic | Status | Notes |
|---|---|---|---|
| **PEND-001** | Remaining Planned Documentation Suite | **Pending** | 15 planned documents (`MASTER_PRD.md` through `ACCEPTANCE_CRITERIA.md` listed in `AGENTS.md` §Q) are not yet created; next phase starts with `MASTER_PRD.md`. |
| **PEND-002** | Technology Version & OS Compatibility Verification | **Pending** | Must verify Next.js, NestJS, Prisma, React Native, desktop/offline runtime, and native addon compatibility against Node.js `v24.21.0` and macOS `12.7.6` Intel before installing dependencies. |
| **PEND-003** | Dependency Installation & Sandbox Store Strategy | **Pending** | No packages installed yet; workspace-local/sandbox-compatible `pnpm` store and registry workflow to be approved before workspace initialization (while keeping personal `.npmrc` inaccessible). |
| **PEND-004** | Automated Secret Scanning Tooling | **Pending** | Selection and CI/pre-commit integration of automated secret scanning remains pending. |
| **PEND-005** | Shared `.npmrc` Policy | **Pending** | `.gitignore` currently ignores `.npmrc`; if a sanitized shared repository `.npmrc` is needed later, decide between `!.npmrc` negation or `.npmrc.example` template workflow. |
| **PEND-006** | Desktop & Offline Persistence Engine | **Pending** | Specific desktop shell and encrypted offline local storage/sync stack to be evaluated in `OFFLINE_ARCHITECTURE.md` and `DATABASE_ARCHITECTURE.md`. |
| **PEND-007** | Production Security & Penetration Testing | **Pending** | Application coding has not started; security verification, SAST/DAST, and penetration testing are future gates. |

---

## 5. Superseded Decisions

- None recorded to date.
