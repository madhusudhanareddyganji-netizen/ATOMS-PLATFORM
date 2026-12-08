# ATOMS Master Product Specification (`MASTER_PRD.md`)

> Central product specification foundation for **ATOMS**. This document defines product scope, governance anchors, the 15-volume specification registry, stable identifier standards, and lifecycle status rules. It contains only requirements grounded in `AGENTS.md` and `documentation/DECISION_LOG.md`.

---

## 1. Document Identity

| Field | Value |
|---|---|
| **Product Name** | ATOMS |
| **Platform** | ATOMS Enterprise SaaS & Universal POS |
| **Repository** | `ATOMS-PLATFORM` |
| **Specification Version** | `1.0 Draft` |
| **Product Owner** | Madhu Sudhana Reddy |
| **Architecture & Review** | ChatGPT |
| **Implementation Agent** | Antigravity |
| **Foundation Status** | **Accepted** (`ATOMS-CP-003`) |
| **Detailed Specification Status** | **In progress** (`0 of 15` detailed volumes completed) |
| **Application Implementation** | **Not started** |
| **Technical & Security Verification** | **Pending** |
| **Governance Baseline Checkpoint** | `daf00fd4cf4a98430ae25a7a26b2f3d1e4e2373e` |

---

## 2. Product Vision & Objectives

### 2.1 Product Vision

- ATOMS is a worldwide, multi-industry business operating system and advanced Point of Sale (POS) platform (`PR-001`, `AGENTS.md` §2.A).
- ATOMS must support small single-location businesses through multi-entity enterprise organizations (`PR-001`, `PR-003`).
- ATOMS must **not** be designed exclusively for food and beverage (F&B) businesses; it uses a **universal business core with configurable industry extensions** (`PR-001`).

### 2.2 Core Product Objectives

Grounded directly in `AGENTS.md` (§§2.A–2.L, §§2.S–2.X) and `documentation/DECISION_LOG.md`:

1. **Universal Multi-Industry Core (`PR-001`)**: Provide core operational, inventory, workforce, financial, customer, and reporting engines extensible across industries without F&B-only assumptions.
2. **Unified Four-Panel & Operational App Ecosystem (`PR-002`)**: Deliver role-appropriate experiences across four primary panels and specialized operational apps on web, desktop, Android, and iOS.
3. **Flexible Organization & Multi-Entity Modeling (`PR-003`)**: Support flexible, typed, and validated business relationships, shared facilities, multi-brand/multi-concept operations, shared services, and legal-entity separation.
4. **Deny-by-Default Authorization & Commercial Entitlements (`PR-004`, `GOV-001`)**: Enforce server-side authorization and subscription/perpetual/enterprise commercial entitlements across every app, module, page, subpage, feature, action, sensitive field, data scope, and conditional operation.
5. **Security & Privacy by Design (`PR-005`, `GOV-001`)**: Embed tenant isolation, MFA/passkeys, encryption, audit trails, input/API/webhook security, fraud prevention, and data minimization targeting OWASP and NIST engineering benchmarks.
6. **Optional, Controllable AI Governance (`PR-006`)**: Support AI capabilities only as strictly optional enhancements controllable at global, plan, license, business, module, and feature levels with full non-AI parity when disabled.
7. **Universal Third-Party Integration Ecosystem (`PR-007`)**: Support open APIs, webhooks, OAuth, scoped service accounts, custom connectors, mapping, sync, and reconciliation across external systems (with MAWRID treated strictly as an optional future native integration).
8. **Double-Entry Financial Integrity (`PR-008`)**: Pair a simple accounting interface with full double-entry accounting using exact decimal or integer minor-unit arithmetic and immutable posted journals.
9. **Cloud-First with Controlled Offline Operation (`PR-009`)**: Support approved offline operations via encrypted local storage, scoped/expiring authorization, trusted devices, durable queues, idempotency, and reconciliation.
10. **ATOMS Essence Design System (`PR-010`)**: Deliver a consistent, modern, futuristic enterprise UI with light/dark modes, custom user accent colors, accessibility, and shared tokens.
11. **ATOMS Space Designer (`PR-011`)**: Provide unified 2D and 3D configurable operational spaces for restaurants, salons, workshops, warehouses, retail, and other industries.
12. **Public Website & Launch Studio (`PR-012`)**: Enable industry-specific demos, personalized trials, dynamic onboarding questionnaires, validated data migration, and strict isolation between demo, sandbox, and live data.

---

## 3. Universal Multi-Industry Architecture & Target Scope

### 3.1 Supported Industry Verticals (`AGENTS.md` §2.A)

The 13 industry verticals below are **initial coverage categories, not a maximum supported industry count**. ATOMS must support configurable custom and multi-industry business models beyond this initial list:

1. Restaurants and hospitality
2. Cloud kitchens and central kitchens
3. QSR, kiosks, and event booths
4. Supermarkets and hypermarkets
5. General and specialty retail
6. Salons, spas, and beauty businesses
7. Pharmacies and regulated retail
8. Automotive dealerships, parts, and workshops
9. Hardware and building materials
10. Manufacturing
11. Wholesale and distribution
12. Rental, repair, and professional services
13. Custom and multi-industry business models

### 3.2 Commercial Architecture Scope (Planned in Volumes 01 & 03)

- ATOMS commercial architecture must support subscription models, perpetual/one-time licensing, enterprise licensing, commercial entitlements, and optional AI services (`PR-006`, `GOV-001`, `AGENTS.md` §§2.F, 2.V), covered in detail within planned **Volume 01 (`01_PRODUCT_FOUNDATION.md`)** and **Volume 03 (`03_SUPER_ADMIN.md`)**.
- Detailed pricing, billing periods, maintenance terms, license limits, and commercial policies remain **pending specification**; no prices or commercial terms are defined or invented in this foundation document.

### 3.3 Target Business Sizes

- Small businesses (single site, single legal entity, streamlined onboarding via Launch Studio).
- Mid-market multi-branch and multi-brand operators.
- Enterprise and multi-country conglomerates (business groups, multiple legal entities, shared services, cost centers, and independent entity accounting).

### 3.4 Four Primary Application Panels (`AGENTS.md` §2.B)

1. **Super Admin** — Platform-level governance, tenant lifecycle, commercial entitlements, global AI controls, system monitoring.
2. **Business Owner** — Organization modeling, legal entities, branding, custom positions/permissions, AI restrictions, financials, cross-facility oversight.
3. **Manager** — Operational supervision, approvals, shift/workforce oversight, inventory, space management, local reporting.
4. **Employee / User** — Role-scoped operational execution across POS, service, production, delivery, and self-service tasks.

### 3.5 Operational Applications & Target Platforms (`AGENTS.md` §2.B)

- **Operational applications**: POS, waiter, kitchen display, inventory, workforce, production, delivery, kiosk, and customer-facing experiences.
- **Target platforms**: Web, Desktop, Android, and iOS.
- **Execution model**: Cloud-first architecture with controlled offline operation.

---

## 4. Approved Governance References

| Document | Role | Status |
|---|---|---|
| [AGENTS.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/AGENTS.md) | Permanent Development Constitution (Sections A–X) | Accepted (`ATOMS-CP-002`) |
| [DECISION_LOG.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/documentation/DECISION_LOG.md) | Authoritative Product, Environment, Organization & Architecture Decisions | Active |
| [PROJECT_CHECKPOINT.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/documentation/PROJECT_CHECKPOINT.md) | Verified Repository, Runtime & Phase State | Active |
| [BUSINESS_RULES.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/documentation/BUSINESS_RULES.md) | Central Foundational Business Rules Registry | `1.0 Draft` — Foundational Baseline Accepted (`ATOMS-CP-003`) |

---

## 5. Specification Volume Registry

Detailed product requirements will be authored across 15 structured volumes under `documentation/product/`. **All 15 volumes are currently pending detailed specification (`0 of 15 completed`) and have not been created.**

| Volume # | Planned File Path | Scope Summary | Specification Status |
|---|---|---|---|
| 01 | `documentation/product/01_PRODUCT_FOUNDATION.md` | Product core, universal domain model, flexible org hierarchy, multi-entity foundation, commercial architecture & licensing models | Pending Detailed Specification |
| 02 | `documentation/product/02_LAUNCH_STUDIO.md` | Public website, industry demos, trials, onboarding questionnaires, data migration | Pending Detailed Specification |
| 03 | `documentation/product/03_SUPER_ADMIN.md` | Super Admin panel, tenant management, subscription/perpetual/enterprise plans, entitlements, optional AI service controls | Pending Detailed Specification |
| 04 | `documentation/product/04_SALES_OPERATIONS.md` | Sales, orders, billing, payments, pricing, discounts, returns, invoicing | Pending Detailed Specification |
| 05 | `documentation/product/05_SUPPLY_CHAIN.md` | Inventory, purchasing, warehouses, suppliers, transfers, production/BOM | Pending Detailed Specification |
| 06 | `documentation/product/06_CUSTOMER_GROWTH.md` | Customers, loyalty, promotions, CRM, digital channels, customer-facing flows | Pending Detailed Specification |
| 07 | `documentation/product/07_WORKFORCE_FINANCE.md` | Workforce management, shifts, payroll inputs, double-entry accounting, reconciliation | Pending Detailed Specification |
| 08 | `documentation/product/08_BUSINESS_ADMINISTRATION.md` | Business Owner panel, org setup, custom roles, policies, multi-entity settings | Pending Detailed Specification |
| 09 | `documentation/product/09_MANAGER_PLATFORM.md` | Manager panel, operational approvals, shift oversight, exception handling | Pending Detailed Specification |
| 10 | `documentation/product/10_EMPLOYEE_PLATFORM.md` | Employee/User panel, task execution, self-service, role-scoped operations | Pending Detailed Specification |
| 11 | `documentation/product/11_UNIVERSAL_POS.md` | Universal POS, waiter, KDS, kiosk, delivery, offline-capable terminal workflows | Pending Detailed Specification |
| 12 | `documentation/product/12_INDUSTRY_STUDIO.md` | Configurable industry extensions across all 13+ industry verticals | Pending Detailed Specification |
| 13 | `documentation/product/13_SPACE_DESIGNER.md` | 2D/3D Space Designer, floors, resources, split views, cross-industry spaces | Pending Detailed Specification |
| 14 | `documentation/product/14_SECURITY_ACCESS_AI.md` | Deny-by-default RBAC/ABAC, security controls, audit, optional AI governance | Pending Detailed Specification |
| 15 | `documentation/product/15_TECHNICAL_ACCEPTANCE.md` | Technical architecture alignment, integration standards, 11-category acceptance gates | Pending Detailed Specification |

---

## 6. Requirements Identification Standard

All requirements and specification artifacts must use stable, unique, human-readable identifiers for full traceability (`AGENTS.md` §2.S). Existing approved decision identifiers in `DECISION_LOG.md` (`PR-001`–`PR-013`, `GOV-001`, `ENV-001`–`ENV-006`, `ARCH-001`–`ARCH-002`, `PEND-001`–`PEND-007`) are preserved permanently and must never be renumbered.

| Artifact Category | Identifier Pattern | Format Rules & Example Pattern *(Notation Only)* | Notes |
|---|---|---|---|
| **Baseline Decision / Foundational Requirement** | `PR-<NNN>` / `GOV-<NNN>` | Preserved 3-digit sequence (e.g., `PR-001`..`PR-013`, `GOV-001`) | Established in `DECISION_LOG.md`; never renumber |
| **Detailed Product Requirement** | `REQ-<VOL>-<NNN>` | 2-digit volume + 3-digit sequence (e.g., `REQ-01-001`) | Detailed requirements authored in Volumes 01–15 |
| **Business Rule** | `BR-<DOMAIN>-<NNN>` | Short domain code + 3-digit sequence (e.g., `BR-FOUND-001`) | Recorded in `BUSINESS_RULES.md` |
| **Application** | `APP-<CODE>` | Uppercase short identifier (e.g., `APP-SUPER-ADMIN`, `APP-POS`) | Panels and operational apps |
| **Module** | `MOD-<CODE>` | Uppercase module code (e.g., `MOD-ORG`, `MOD-LEDGER`) | Bounded domain modules |
| **Page** | `PAGE-<APP>-<NNN>` | App code + 3-digit sequence | Registered in future `PAGE_REGISTRY.md` |
| **Subpage** | `SUBPAGE-<APP>-<NNN>-<NN>` | Parent page reference + 2-digit subpage sequence | Registered in future `PAGE_REGISTRY.md` |
| **Feature** | `FEAT-<MOD>-<NNN>` | Module code + 3-digit sequence | Registered in future `FEATURE_REGISTRY.md` |
| **Permission (Documentation ID)** | `PERM-<DOMAIN>-<RESOURCE>-<ACTION>` | Uppercase hyphen-delimited canonical documentation ID | Registered in future `PERMISSION_REGISTRY.md` |
| **Permission (Runtime Key)** | `domain.resource.action` | Lowercase dot-delimited proposed runtime permission key | Must map explicitly to a `PERM-*` documentation ID |
| **Security Control** | `SEC-<DOMAIN>-<NNN>` | Security domain + 3-digit sequence | Registered in future `SECURITY_ARCHITECTURE.md` |
| **Integration Requirement** | `INT-<DOMAIN>-<NNN>` | Integration domain + 3-digit sequence | Registered in future `INTEGRATION_STANDARDS.md` |
| **Acceptance Criterion** | `AC-<REF>-<NNN>` | Parent requirement/rule ID + 3-digit sequence | Registered in volumes & `ACCEPTANCE_CRITERIA.md` |

Identifier governance rules (documentation identifier conventions **Accepted** via `DOC-002` / `ATOMS-CP-003`):
- **Documentation vs. Runtime Permission Separation**: `PERM-<DOMAIN>-<RESOURCE>-<ACTION>` is the canonical uppercase hyphen-delimited documentation identifier, while `domain.resource.action` is the proposed runtime permission key convention. Every runtime key must maintain an explicit 1:1 or documented mapping to its canonical `PERM-*` documentation identifier. Detailed resource/action vocabulary and runtime key assignments remain **pending `PERMISSION_REGISTRY.md`** (not yet complete).
- **Historical & Conceptual Identifier Preservation**: Previously designed conceptual module, page, subpage, and feature identifiers must be preserved or explicitly mapped to canonical registry identifiers. Never silently renumber, discard, or overwrite historical identifiers.
- **Registry Integrity**: Future registries (`PAGE_REGISTRY.md`, `FEATURE_REGISTRY.md`, `PERMISSION_REGISTRY.md`, and specification volumes) must enforce global uniqueness, stable identity, and cross-reference integrity.
- **No Fictional Population**: Identifier rules above establish the naming standard only. Fictional detailed requirements must **not** be invented to populate registries prematurely.

---

## 7. Requirement Status Definitions

Specification approval status and engineering implementation status must always be tracked **independently**.

### 7.1 Specification Lifecycle Statuses

| Status | Definition |
|---|---|
| **Approved** | Formally reviewed and accepted by the Product Owner as an authoritative specification requirement. |
| **Proposed** | Drafted by architecture or implementation agents for review; **not** yet approved for implementation. |
| **Pending clarification** | Blocked on missing business rules, edge-case decisions, or Product Owner input. |
| **Deferred** | Valid requirement explicitly postponed to a later release or phase. |
| **Superseded** | Replaced by a newer approved requirement (must reference successor ID). |
| **Rejected** | Explicitly declined by the Product Owner and excluded from scope (preserved for audit history). |

### 7.2 Separation of Specification vs. Implementation Status

- Marking a requirement **Approved** means only that its product/governance definition is accepted.
- **Approved parent requirements do not automatically approve newly derived implementation details.**
- Foundational principles may be **Approved** while detailed workflows, edge cases, and derived rules remain **Proposed** or **Pending clarification**.
- **Proposed technical implementation decisions** (such as `ARCH-001`, `ARCH-002`, and runtime conventions) must remain separately identified from approved product requirements and require compatibility/architecture verification before adoption.
- **No requirement may be marked implemented or verified without recorded evidence** (code, migrations, authorization policies, and applicable tests in `AGENTS.md` §§2.P and 2.X passing with actual results).

---

## 8. Dependencies, Cross-References & Open Specification Gaps

### 8.1 Planned Registry Dependencies (`AGENTS.md` §2.Q)

In addition to the 15 specification volumes in Section 5, the following cross-cutting specifications remain **Pending**:
- `PAGE_REGISTRY.md`, `FEATURE_REGISTRY.md`, `PERMISSION_REGISTRY.md`, `DESIGN_SYSTEM.md`, `INDUSTRY_TEMPLATES.md`, `DATABASE_ARCHITECTURE.md`, `API_SPECIFICATION.md`, `SECURITY_ARCHITECTURE.md`, `AI_GOVERNANCE.md`, `OFFLINE_ARCHITECTURE.md`, `INTEGRATION_STANDARDS.md`, `DEVELOPMENT_ROADMAP.md`, and `ACCEPTANCE_CRITERIA.md`.

### 8.2 Open Specification & Verification Gaps

1. All 15 product specification volumes (`01_PRODUCT_FOUNDATION.md` through `15_TECHNICAL_ACCEPTANCE.md`) remain pending authoring (`0 of 15 completed`).
2. Proposed technology stack (`ARCH-002`) compatibility with Node.js `v24.21.0` and macOS `12.7.6` (`x86_64`) remains unverified (`PEND-002`).
3. Dependency installation, sandbox `pnpm` store strategy, automated secret scanning, shared `.npmrc` policy, desktop/offline persistence selection, and production security testing remain pending (`PEND-003`–`PEND-007`).

---

## 9. Acceptance, Approval Process & Change History

### 9.1 Acceptance and Approval Process

1. **Authoring**: Draft specifications strictly within authorized scope using approved governance requirements and mark missing details as `Pending clarification`.
2. **Independent Review**: Architecture and security review by ChatGPT against `AGENTS.md` Sections A–X.
3. **Product Owner Approval**: Explicit approval by Madhu Sudhana Reddy before baseline status moves from `Proposed` to `Approved`.
4. **Checkpoint Commit**: Reviewed Git commit referencing exact requirement/decision IDs (`AGENTS.md` §§2.S, 2.X).

### 9.2 Change History

| Version | Assignment | Summary | Status |
|---|---|---|---|
| `1.0 Draft` | `ATOMS-002.0` | Established Master PRD foundation, 15-volume registry, identifier standards, and status model. | Verified repository state; specification review identified required corrections |
| `1.0 Draft` | `ATOMS-002.0-FINAL` | Applied review corrections: `PERM-*` vs `domain.resource.action` mapping, historical ID preservation, approval/implementation separation, commercial scope in Volumes 01 & 03, and extensible industry coverage. | Reviewed & accepted at foundation level in `ATOMS-CP-003` |
| `1.0 Draft` | `ATOMS-CP-003` | Recorded specification foundation and identifier conventions as **Accepted**; retained `1.0 Draft` version with detailed volumes (`0 of 15`), implementation (`Not started`), and technical/security verification (`Pending`) tracked separately. | Local recovery checkpoint authorized |
