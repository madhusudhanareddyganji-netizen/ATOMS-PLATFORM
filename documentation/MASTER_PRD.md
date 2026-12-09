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
| **Implementation Workflow** | ChatGPT-guided manual development in Antigravity IDE; AI agent optional |
| **Foundation Status** | **Accepted** (`ATOMS-CP-003`) |
| **Detailed Specification Status** | **Accepted at baseline** (`15 of 15` authored; `15 of 15` accepted; final audit review pending) |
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
| [AGENTS.md](../AGENTS.md) | Permanent Development Constitution (Sections A–X) | Accepted (`ATOMS-CP-002`) |
| [DECISION_LOG.md](DECISION_LOG.md) | Authoritative Product, Environment, Organization & Architecture Decisions | Active |
| [PROJECT_CHECKPOINT.md](PROJECT_CHECKPOINT.md) | Verified Repository, Runtime & Phase State | Active |
| [BUSINESS_RULES.md](BUSINESS_RULES.md) | Central Foundational Business Rules Registry | `1.0 Draft` — Foundational Baseline Accepted (`ATOMS-CP-003`) |

---

## 5. Specification Volume Registry

Detailed product requirements are organized across 15 volumes. **Detailed volumes authored: `15 of 15`; Detailed volumes accepted: `15 of 15`.**

| Volume # | Planned File Path | Scope Summary | Specification Status |
|---|---|---|---|
| 01 | [01_PRODUCT_FOUNDATION.md](product/01_PRODUCT_FOUNDATION.md) | Product core, universal domain model, flexible org hierarchy, multi-entity foundation, commercial architecture & licensing models (`REQ-01-001`–`REQ-01-016`) | Accepted at specification baseline level |
| 02 | [02_LAUNCH_STUDIO.md](product/02_LAUNCH_STUDIO.md) | Public website, industry demos, trials, onboarding questionnaires, data migration | Accepted at specification baseline level |
| 03 | [03_SUPER_ADMIN.md](product/03_SUPER_ADMIN.md) | Super Admin panel, tenant management, subscription/perpetual/enterprise plans, entitlements, optional AI service controls | Accepted at specification baseline level |
| 04 | [04_SALES_OPERATIONS.md](product/04_SALES_OPERATIONS.md) | Sales, orders, billing, payments, pricing, discounts, returns, invoicing | Accepted at specification baseline level |
| 05 | [05_SUPPLY_CHAIN.md](product/05_SUPPLY_CHAIN.md) | Inventory, purchasing, warehouses, suppliers, transfers, production/BOM | Accepted at specification baseline level |
| 06 | [06_CUSTOMER_GROWTH.md](product/06_CUSTOMER_GROWTH.md) | Customers, loyalty, promotions, CRM, digital channels, customer-facing flows | Accepted at specification baseline level |
| 07 | [07_WORKFORCE_FINANCE.md](product/07_WORKFORCE_FINANCE.md) | Workforce management, shifts, payroll inputs, double-entry accounting, reconciliation | Accepted at specification baseline level |
| 08 | [08_BUSINESS_ADMINISTRATION.md](product/08_BUSINESS_ADMINISTRATION.md) | Business Owner panel, org setup, custom roles, policies, multi-entity settings | Accepted at specification baseline level |
| 09 | [09_MANAGER_PLATFORM.md](product/09_MANAGER_PLATFORM.md) | Manager panel, operational approvals, shift oversight, exception handling | Accepted at specification baseline level |
| 10 | [10_EMPLOYEE_PLATFORM.md](product/10_EMPLOYEE_PLATFORM.md) | Employee/User panel, task execution, self-service, role-scoped operations | Accepted at specification baseline level |
| 11 | [11_UNIVERSAL_POS.md](product/11_UNIVERSAL_POS.md) | Universal POS, waiter, KDS, kiosk, delivery, offline-capable terminal workflows | Accepted at specification baseline level |
| 12 | [12_INDUSTRY_STUDIO.md](product/12_INDUSTRY_STUDIO.md) | Configurable industry extensions across all 13+ industry verticals | Accepted at specification baseline level |
| 13 | [13_SPACE_DESIGNER.md](product/13_SPACE_DESIGNER.md) | 2D/3D Space Designer, floors, resources, split views, cross-industry spaces | Accepted at specification baseline level |
| 14 | [14_SECURITY_ACCESS_AI.md](product/14_SECURITY_ACCESS_AI.md) | Deny-by-default RBAC/ABAC, security controls, audit, optional AI governance | Accepted at specification baseline level |
| 15 | [15_TECHNICAL_ACCEPTANCE.md](product/15_TECHNICAL_ACCEPTANCE.md) | Technical architecture alignment, integration standards, 11-category acceptance gates | Accepted at specification baseline level |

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

1. Volumes 01–15 accepted at baseline level; final consistency audit review pending.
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
| `1.0 Draft` | `ATOMS-CP-003` | Recorded specification foundation and identifier conventions as **Accepted**; retained `1.0 Draft` version with detailed volumes (`0 of 15`), implementation (`Not started`), and technical/security verification (`Pending`) tracked separately. | Accepted baseline (`3c49eb961c074f300da6c9a19a882c955c2c30c5`) |
| `1.0 Draft` | `ATOMS-002.1` | Authored Volume 01 (`documentation/product/01_PRODUCT_FOUNDATION.md`, `REQ-01-001`–`REQ-01-016`); updated registry (`1 of 15` authored, `0 of 15` accepted). | Pending independent review & Product Owner acceptance |

## ATOMS-002.2 — Current specification status

Volume 01 accepted by Product Owner after ATOMS-002.1-FINAL review. Volumes 02 and 03 authored as proposed drafts pending review and acceptance. Current totals: **3 of 15 authored; 1 of 15 accepted**. Earlier status entries describe the prior checkpoint and are superseded for current progress only. CP-003 remains the last verified synchronized commit. No application implementation or security testing has started.

## ATOMS-002.2-FINAL — Review corrections

Volume 01 owner acceptance recorded consistently. Volumes 02–03 reviewed and corrected; pending Product Owner acceptance. Module-specific proposed authorities, migration recovery, owner provisioning, AI disablement and license lifecycle clarified. No application implementation or testing. CP-003 remains the last verified synchronized commit.

## ATOMS-002.3 — Current status

Owner explicitly accepted Volumes 02–03 at specification baseline level. Earlier progress entries are historical. 8 authored, 3 accepted, 106 requirement groups. Volumes 04–08 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## Business Owner historical module mapping

| Module | Name | Requirement |
|---|---|---|
| 01 | Executive Dashboard | REQ-08-001 |
| 02 | AI Business Intelligence | REQ-08-002 |
| 03 | Business Health Center | REQ-08-003 |
| 04 | Advanced Analytics | REQ-08-004 |
| 05 | Reports Center | REQ-08-005 |
| 06 | Goals & Targets | REQ-08-006 |
| 07 | POS & Checkout | REQ-04-001 |
| 08 | Sales Management | REQ-04-002 |
| 09 | Order Management | REQ-04-003 |
| 10 | Menu & Product Management | REQ-04-004 |
| 11 | Table & Reservation Management | REQ-04-005 |
| 12 | Kitchen Display System | REQ-04-006 |
| 13 | Online Ordering | REQ-04-007 |
| 14 | Delivery & Dispatch | REQ-04-008 |
| 15 | Returns & Refunds | REQ-04-009 |
| 16 | Self-Service Kiosk | REQ-04-010 |
| 17 | Inventory Management | REQ-05-001 |
| 18 | Warehouse Management | REQ-05-002 |
| 19 | Purchasing & Procurement | REQ-05-003 |
| 20 | Supplier Management | REQ-05-004 |
| 21 | Recipe & Cost Management | REQ-05-005 |
| 22 | Production & Manufacturing | REQ-05-006 |
| 23 | Stock Transfers | REQ-05-007 |
| 24 | Waste & Expiry Management | REQ-05-008 |
| 25 | External Procurement & Supplier Integrations | REQ-05-009 |
| 26 | Customer Relationship Management | REQ-06-001 |
| 27 | Loyalty & Rewards | REQ-06-002 |
| 28 | Marketing Campaigns | REQ-06-003 |
| 29 | Promotions & Discounts | REQ-06-004 |
| 30 | Gift Cards & Store Credit | REQ-06-005 |
| 31 | Customer Feedback | REQ-06-006 |
| 32 | Employee Management | REQ-07-001 |
| 33 | Attendance & Timekeeping | REQ-07-002 |
| 34 | Shift Scheduling | REQ-07-003 |
| 35 | Leave Management | REQ-07-004 |
| 36 | Payroll | REQ-07-005 |
| 37 | Performance & Training | REQ-07-006 |
| 38 | Accounting | REQ-07-007 |
| 39 | Accounts Payable & Receivable | REQ-07-008 |
| 40 | Expenses & Petty Cash | REQ-07-009 |
| 41 | Budgeting & Cash Flow | REQ-07-010 |
| 42 | Assets & Depreciation | REQ-07-011 |
| 43 | Tax & Financial Compliance | REQ-07-012 |
| 44 | Organization & Branches | REQ-08-007 |
| 45 | Devices & Applications | REQ-08-008 |
| 46 | Tasks & Approval Workflows | REQ-08-009 |
| 47 | Access Studio | REQ-08-010 |
| 48 | Integrations & Automation | REQ-08-011 |
| 49 | Security & Audit Center | REQ-08-012 |
| 50 | Business Settings | REQ-08-013 |

## ATOMS-002.4 — Current status

Owner explicitly accepted Volumes 04–08 including eight review clarifications. Earlier progress entries are historical. 10 authored, 8 accepted, 128 requirement groups. Volumes 09–10 proposed. CP-003 remains last verified synchronized checkpoint. No implementation or security testing.

## Acceptance identifier crosswalk — ATOMS-002.5

Legacy IDs remain unchanged; canonical aliases reference the same criterion, not additional tests.

| Legacy | Canonical |
|---|---|
| AC-01-001 | AC-REQ-01-001-001 |
| AC-01-002 | AC-REQ-01-002-001 |
| AC-01-003 | AC-REQ-01-003-001 |
| AC-01-004 | AC-REQ-01-004-001 |
| AC-01-005 | AC-REQ-01-005-001 |
| AC-01-006 | AC-REQ-01-006-001 |
| AC-01-007 | AC-REQ-01-007-001 |
| AC-01-008 | AC-REQ-01-008-001 |
| AC-01-009 | AC-REQ-01-009-001 |
| AC-01-010 | AC-REQ-01-010-001 |
| AC-01-011 | AC-REQ-01-011-001 |
| AC-01-012 | AC-REQ-01-012-001 |
| AC-01-013 | AC-REQ-01-013-001 |
| AC-01-014 | AC-REQ-01-014-001 |
| AC-01-015 | AC-REQ-01-015-001 |
| AC-01-016 | AC-REQ-01-016-001 |
| AC-02-001 | AC-REQ-02-001-001 |
| AC-02-002 | AC-REQ-02-002-001 |
| AC-02-003 | AC-REQ-02-003-001 |
| AC-02-004 | AC-REQ-02-004-001 |
| AC-02-005 | AC-REQ-02-005-001 |
| AC-02-006 | AC-REQ-02-006-001 |
| AC-02-007 | AC-REQ-02-007-001 |
| AC-02-008 | AC-REQ-02-008-001 |
| AC-02-009 | AC-REQ-02-009-001 |
| AC-02-010 | AC-REQ-02-010-001 |
| AC-03-001 | AC-REQ-03-001-001 |
| AC-03-002 | AC-REQ-03-002-001 |
| AC-03-003 | AC-REQ-03-003-001 |
| AC-03-004 | AC-REQ-03-004-001 |
| AC-03-005 | AC-REQ-03-005-001 |
| AC-03-006 | AC-REQ-03-006-001 |
| AC-03-007 | AC-REQ-03-007-001 |
| AC-03-008 | AC-REQ-03-008-001 |
| AC-03-009 | AC-REQ-03-009-001 |
| AC-03-010 | AC-REQ-03-010-001 |
| AC-03-011 | AC-REQ-03-011-001 |
| AC-03-012 | AC-REQ-03-012-001 |
| AC-03-013 | AC-REQ-03-013-001 |
| AC-03-014 | AC-REQ-03-014-001 |
| AC-03-015 | AC-REQ-03-015-001 |
| AC-03-016 | AC-REQ-03-016-001 |
| AC-03-017 | AC-REQ-03-017-001 |
| AC-03-018 | AC-REQ-03-018-001 |
| AC-03-019 | AC-REQ-03-019-001 |
| AC-03-020 | AC-REQ-03-020-001 |
| AC-03-021 | AC-REQ-03-021-001 |
| AC-03-022 | AC-REQ-03-022-001 |
| AC-03-023 | AC-REQ-03-023-001 |
| AC-03-024 | AC-REQ-03-024-001 |
| AC-03-025 | AC-REQ-03-025-001 |
| AC-03-026 | AC-REQ-03-026-001 |
| AC-03-027 | AC-REQ-03-027-001 |
| AC-03-028 | AC-REQ-03-028-001 |
| AC-03-029 | AC-REQ-03-029-001 |
| AC-03-030 | AC-REQ-03-030-001 |
| AC-04-001 | AC-REQ-04-001-001 |
| AC-04-002 | AC-REQ-04-002-001 |
| AC-04-003 | AC-REQ-04-003-001 |
| AC-04-004 | AC-REQ-04-004-001 |
| AC-04-005 | AC-REQ-04-005-001 |
| AC-04-006 | AC-REQ-04-006-001 |
| AC-04-007 | AC-REQ-04-007-001 |
| AC-04-008 | AC-REQ-04-008-001 |
| AC-04-009 | AC-REQ-04-009-001 |
| AC-04-010 | AC-REQ-04-010-001 |
| AC-05-001 | AC-REQ-05-001-001 |
| AC-05-002 | AC-REQ-05-002-001 |
| AC-05-003 | AC-REQ-05-003-001 |
| AC-05-004 | AC-REQ-05-004-001 |
| AC-05-005 | AC-REQ-05-005-001 |
| AC-05-006 | AC-REQ-05-006-001 |
| AC-05-007 | AC-REQ-05-007-001 |
| AC-05-008 | AC-REQ-05-008-001 |
| AC-05-009 | AC-REQ-05-009-001 |
| AC-06-001 | AC-REQ-06-001-001 |
| AC-06-002 | AC-REQ-06-002-001 |
| AC-06-003 | AC-REQ-06-003-001 |
| AC-06-004 | AC-REQ-06-004-001 |
| AC-06-005 | AC-REQ-06-005-001 |
| AC-06-006 | AC-REQ-06-006-001 |
| AC-07-001 | AC-REQ-07-001-001 |
| AC-07-002 | AC-REQ-07-002-001 |
| AC-07-003 | AC-REQ-07-003-001 |
| AC-07-004 | AC-REQ-07-004-001 |
| AC-07-005 | AC-REQ-07-005-001 |
| AC-07-006 | AC-REQ-07-006-001 |
| AC-07-007 | AC-REQ-07-007-001 |
| AC-07-008 | AC-REQ-07-008-001 |
| AC-07-009 | AC-REQ-07-009-001 |
| AC-07-010 | AC-REQ-07-010-001 |
| AC-07-011 | AC-REQ-07-011-001 |
| AC-07-012 | AC-REQ-07-012-001 |
| AC-08-001 | AC-REQ-08-001-001 |
| AC-08-002 | AC-REQ-08-002-001 |
| AC-08-003 | AC-REQ-08-003-001 |
| AC-08-004 | AC-REQ-08-004-001 |
| AC-08-005 | AC-REQ-08-005-001 |
| AC-08-006 | AC-REQ-08-006-001 |
| AC-08-007 | AC-REQ-08-007-001 |
| AC-08-008 | AC-REQ-08-008-001 |
| AC-08-009 | AC-REQ-08-009-001 |
| AC-08-010 | AC-REQ-08-010-001 |
| AC-08-011 | AC-REQ-08-011-001 |
| AC-08-012 | AC-REQ-08-012-001 |
| AC-08-013 | AC-REQ-08-013-001 |
| AC-09-001 | AC-REQ-09-001-001 |
| AC-09-002 | AC-REQ-09-002-001 |
| AC-09-003 | AC-REQ-09-003-001 |
| AC-09-004 | AC-REQ-09-004-001 |
| AC-09-005 | AC-REQ-09-005-001 |
| AC-09-006 | AC-REQ-09-006-001 |
| AC-09-007 | AC-REQ-09-007-001 |
| AC-09-008 | AC-REQ-09-008-001 |
| AC-09-009 | AC-REQ-09-009-001 |
| AC-09-010 | AC-REQ-09-010-001 |
| AC-09-011 | AC-REQ-09-011-001 |
| AC-09-012 | AC-REQ-09-012-001 |
| AC-10-001 | AC-REQ-10-001-001 |
| AC-10-002 | AC-REQ-10-002-001 |
| AC-10-003 | AC-REQ-10-003-001 |
| AC-10-004 | AC-REQ-10-004-001 |
| AC-10-005 | AC-REQ-10-005-001 |
| AC-10-006 | AC-REQ-10-006-001 |
| AC-10-007 | AC-REQ-10-007-001 |
| AC-10-008 | AC-REQ-10-008-001 |
| AC-10-009 | AC-REQ-10-009-001 |
| AC-10-010 | AC-REQ-10-010-001 |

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
