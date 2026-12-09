# Volume 01 — ATOMS Product Foundation & Commercial Architecture (`01_PRODUCT_FOUNDATION.md`)

> Detailed product specification foundation for **ATOMS POS** and the **ATOMS** universal business operating platform.
> Grounded strictly in `AGENTS.md`, `documentation/MASTER_PRD.md`, `documentation/BUSINESS_RULES.md`, `documentation/DECISION_LOG.md`, and the `ATOMS-002.1` product specification requirements.

---

## 1. Volume Identity & Status

| Field | Value |
|---|---|
| **Volume** | Volume 01 — Product Foundation & Commercial Architecture |
| **File Path** | `documentation/product/01_PRODUCT_FOUNDATION.md` |
| **Product** | ATOMS POS / ATOMS Enterprise SaaS & Universal POS |
| **Version** | `1.0 Draft` |
| **Authoring Assignment** | `ATOMS-002.1` |
| **Volume Specification Status** | **Accepted at specification level by Product Owner (ATOMS-002.1-FINAL)** |
| **Implementation Status** | **Not started** (conceptual product specification; not implemented software) |
| **Governance Baseline Checkpoint** | `3c49eb961c074f300da6c9a19a882c955c2c30c5` |

---

## 2. Detailed Product Requirements (`REQ-01-001` through `REQ-01-016`)

> Note on Approval Status: Each requirement below explicitly distinguishes **Product Owner-approved foundational principles** (established in `AGENTS.md`, `DECISION_LOG.md`, and `ATOMS-CP-003`) from **newly structured Volume 01 specifications and proposed packaging/implementation details**, which remain **Proposed** where they concern unresolved packaging or implementation decisions. The Volume 01 specification baseline is accepted by the Product Owner.

---

### `REQ-01-001` — Product Identity, Vision & Universal Business Operating Platform
- **Requirement ID**: `REQ-01-001`
- **Requirement title**: Product Identity, Vision & Universal Business Operating Platform
- **Requirement description**: Define **ATOMS POS** as a universal, intelligent business operating platform rather than a conventional cashier application. The platform must combine 14 core capability domains: (1) modern point of sale, (2) sales and order management, (3) product and menu management, (4) inventory and warehouse management, (5) purchasing and supplier management, (6) production and manufacturing, (7) customer relationship management, (8) marketing and loyalty, (9) workforce and HR management, (10) accounting and financial management, (11) business intelligence, (12) organization and facility administration, (13) universal integrations, and (14) optional advanced AI. ATOMS must support independent businesses, chains, franchises, multi-brand organizations, multi-company groups, and enterprises, and must never be restricted to restaurants or food businesses.
- **Source or parent requirement**: `PR-001`, `AGENTS.md` §2.A, `ATOMS-002.1` §6
- **Approval status**: Source vision **Approved** (`PR-001`); Volume 01 requirement specification **Proposed** *(accepted baseline; derived implementation details remain proposed)*
- **Applicable industries**: All supported industries (universal multi-industry)
- **Applicable organization scope**: Platform through Independent Business, Chain, Franchise, Multi-Brand, Multi-Company Group, and Enterprise
- **Dependencies**: `REQ-01-003`, `REQ-01-004`, `REQ-01-007`
- **Applicable foundational business rules**: `BR-FOUND-001`, `BR-FOUND-002`
- **Acceptance criteria**: `AC-01-001` — Future platform architecture and domain models accommodate all 14 capability areas for both single-location businesses and multi-entity enterprises without F&B-only assumptions.
- **Open decisions**: Canonical domain boundaries and phasing across releases (`DEVELOPMENT_ROADMAP.md` pending).

---

### `REQ-01-002` — Global Market & Configurable Localization
- **Requirement ID**: `REQ-01-002`
- **Requirement title**: Global Market & Configurable Localization
- **Requirement description**: Target worldwide deployment from small businesses through enterprise organizations with configurable localization covering: (1) languages and right-to-left (RTL) layouts, (2) currency and currency minor-unit precision, (3) country and regional settings, (4) time zones, (5) business-day definitions, (6) tax configurations, (7) regional document formats, (8) industry-specific regulatory requirements, and (9) local payment and accounting integrations. Country support in configuration does not imply verified legal or regulatory compliance; country-specific tax, payroll, fiscalization, privacy, and accounting policies require separate specification and validation, and no country-specific legal rules are assumed or invented.
- **Source or parent requirement**: `PR-001`, `PR-003`, `PR-008`, `AGENTS.md` §§2.A, 2.C, 2.E, 2.H, `ATOMS-002.1` §7
- **Approval status**: Target market & localization principles **Approved** (`PR-001`, `PR-003`); Volume 01 detailed localization scope **Proposed** *(accepted baseline; derived implementation details remain proposed)*
- **Applicable industries**: All supported industries worldwide
- **Applicable organization scope**: Country/Region, Legal Company, Facility, Branch/Outlet, Workstation
- **Dependencies**: `REQ-01-004`, `REQ-01-011`, `REQ-01-013`
- **Applicable foundational business rules**: `BR-FOUND-001`, `BR-FOUND-002`, `BR-FOUND-006`
- **Acceptance criteria**: `AC-01-002` — Localization settings (LTR/RTL, currency precision, time zone, business-day rollover, tax/document templates) are configurable per country/legal entity/facility without hardcoding a single jurisdiction.
- **Open decisions**: Country-specific tax, payroll, fiscalization, e-invoicing, privacy, and statutory accounting specifications (pending country compliance packages and Volumes 04, 07, 12, 14).

---

### `REQ-01-003` — Universal Business Core & Extensible Industry Architecture
- **Requirement ID**: `REQ-01-003`
- **Requirement title**: Universal Business Core & Extensible Industry Architecture
- **Requirement description**: Implement a shared universal business core with configurable industry extensions. Initial industry coverage examples include: (1) restaurants and food service, (2) supermarkets and hypermarkets, (3) general retail, (4) fashion and apparel, (5) jewelry and specialty retail, (6) electronics, (7) salons, spas, and beauty services, (8) pharmacies and medical supplies, (9) automotive parts, dealerships, and workshops, (10) hardware and building materials, (11) manufacturing, (12) wholesale and distribution, (13) rental, repair, and professional services, (14) hospitality and accommodation, (15) fitness and wellness, and (16) custom and multi-industry business models. These 16 examples are illustrative initial coverage, not a maximum industry count, and do not replace the canonical industry taxonomy pending Volume 12. Industry extensions must adapt dashboards, navigation, product types, transaction workflows, organization templates, positions and permissions, facility layouts, reports and KPIs, regulatory workflows, integrations, and device configurations, without ever weakening mandatory security, financial integrity, tenant isolation, or access control.
- **Source or parent requirement**: `PR-001`, `PR-004`, `PR-005`, `PR-008`, `AGENTS.md` §2.A, `ATOMS-002.1` §8
- **Approval status**: Universal core + extensible industry principle **Approved** (`PR-001`); Volume 01 adaptation specification **Proposed** *(accepted baseline; derived implementation details remain proposed)*
- **Applicable industries**: All 16 initial industry categories plus custom and multi-industry business models
- **Applicable organization scope**: Platform, Business Group, Brand, Business Concept, Facility
- **Dependencies**: `REQ-01-004`, `REQ-01-007`, Volume 12 (`12_INDUSTRY_STUDIO.md`), `INDUSTRY_TEMPLATES.md`
- **Applicable foundational business rules**: `BR-FOUND-001`, `BR-FOUND-003`, `BR-FOUND-006`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-003` — Industry profiles adapt all 11 specified operational surfaces via configuration while preserving baseline security, double-entry accounting, tenant isolation, and server-side authorization.
- **Open decisions**: Canonical industry taxonomy and industry-specific template schemas (pending Volume 12 & `INDUSTRY_TEMPLATES.md`).

---

### `REQ-01-004` — Flexible, Typed, Validated & Effective-Dated Organization Architecture
- **Requirement ID**: `REQ-01-004`
- **Requirement title**: Flexible, Typed, Validated & Effective-Dated Organization Architecture
- **Requirement description**: Support flexible, typed, validated, effective-dated organization relationships across: business groups, legal companies, divisions, brands, business concepts, countries and regions, facilities, branches and outlets, departments, sections and zones, workstations, cost centers, positions, and employees. Do not impose a single rigid hierarchy on all businesses. Support shared facilities, shared services, multiple brands, multiple concepts, and authorized cross-scope employee assignments while preventing invalid hierarchical cycles and maintaining explicit legal-entity ownership and accounting attribution.
  - **Illustrative Multi-Industry Organization Examples** *(illustrative only, not mandatory organization structures)*:
    - *Food Business Group*: May operate cloud kitchens, grab-and-go outlets, kiosks, event booths, demi dine-in outlets, QSR, full dine-in restaurants, central kitchens, warehouses, and head offices; one facility may host multiple authorized business concepts; a central kitchen or warehouse may serve multiple authorized outlets and brands.
    - *Supermarket Chains*: Business group -> regional legal entities -> retail banners/brands -> hypermarket/supermarket/express branches + central distribution centers -> departments (fresh, grocery, electronics) -> checkout lanes/scales.
    - *Salon and Beauty Chains*: Brand/concept -> multi-service studios/spas -> service stations/treatment rooms + retail counter -> stylists/therapists/receptionists assigned across authorized branches.
    - *Pharmacy Groups*: Regulated legal entities -> retail pharmacies and medical supply depots -> dispensary/cold-chain zones + POS counters -> licensed pharmacists and inventory staff with regulated scope controls.
    - *Automotive Businesses*: Dealership/parts/service group -> legal entities -> showrooms, parts warehouses, and service bays/workshops -> service advisors, technicians, and parts counters.
    - *Hardware and Building-Material Businesses*: Wholesale/retail legal entities -> trade yards, showrooms, and bulk warehouses -> contractor desks, yard loading zones, and delivery fleets.
    - *Manufacturing and Distribution Groups*: Holding group -> manufacturing legal companies + distribution entities -> factories/production lines, raw/finished warehouses, and regional sales hubs -> cost centers per plant/line.
    - *Multi-Industry Business Groups*: Shared holding/legal-entity group operating unrelated brands (e.g., retail, hospitality, salon, and wholesale) sharing head-office finance/HR services and optional shared warehousing with isolated legal-entity ledgers.
- **Source or parent requirement**: `PR-003`, `PR-008`, `AGENTS.md` §§2.C, 2.H, `ATOMS-002.1` §9
- **Approval status**: Flexible org & legal-entity separation **Approved** (`PR-003`, `PR-008`); Volume 01 typed/validated model & illustrative configurations **Proposed** *(accepted baseline; derived implementation details remain proposed)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Business Group through Employee and Cost Center
- **Dependencies**: `REQ-01-002`, `REQ-01-013`, `DATABASE_ARCHITECTURE.md`, Volume 08 (`08_BUSINESS_ADMINISTRATION.md`)
- **Applicable foundational business rules**: `BR-FOUND-002`, `BR-FOUND-006`, `BR-FOUND-009`
- **Acceptance criteria**: `AC-01-004` — Typed organizational relationships enforce cycle prevention, effective dating, shared-facility/multi-concept bindings, and unambiguous legal-entity accounting attribution across all illustrative topologies.
- **Open decisions**: Exact relationship cardinality matrix, intercompany settlement workflows, and database constraints (pending `DATABASE_ARCHITECTURE.md` & Volumes 07/08).

---

### `REQ-01-005` — Four Primary Application Panels & Authority Boundaries
- **Requirement ID**: `REQ-01-005`
- **Requirement title**: Four Primary Application Panels & Authority Boundaries
- **Requirement description**: Preserve and enforce boundaries across the four primary panels:
  1. **Super Admin**: ATOMS platform administration covering business onboarding/administration, commercial plans/subscriptions, license management, module/feature entitlements, global configuration, optional AI enablement/usage controls, application/device administration, ATOMS team access, security/audit oversight, and platform support/monitoring. Super Admin status must not automatically grant unrestricted access to confidential business records; support access requires separate scoped, time-limited, appropriately masked, and audited authorization.
  2. **Business Owner**: Business-wide administration covering organization/facilities, sales/operations, products/inventory, purchasing/suppliers, production, customers/marketing, workforce/finance, reports/analytics, custom positions/access control, business settings, and integrations/automation within granted commercial entitlements and organization scope.
  3. **Manager**: Delegated operational management covering regional/area/brand/facility management, FOH operations, BOH operations, production/warehouse operations, industry-specific operations, workforce/shift management, finance/commercial oversight, customer/marketing operations, and tasks/approvals/reports. Authority must derive from explicit permissions, scope, and conditions—not job title alone.
  4. **Employee / User**: Position-specific operational workspaces for FOH/BOH staff, cashiers, waiters, kitchen employees, warehouse staff, production employees, sales staff, service professionals, technicians, administrative employees, and other configurable positions, exposing only explicitly authorized features and data.
- **Source or parent requirement**: `PR-002`, `PR-004`, `GOV-001`, `AGENTS.md` §§2.B, 2.D, 2.W, `ATOMS-002.1` §10
- **Approval status**: Four-panel architecture & access principles **Approved** (`PR-002`, `PR-004`, `GOV-001`); Volume 01 panel capability breakdown **Proposed** *(accepted baseline; detailed panel specifications remain subject to review in Volumes 03, 08, 09, 10)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Platform, Business, Region/Brand/Facility, Position, Employee
- **Dependencies**: `REQ-01-008`, `REQ-01-009`, `REQ-01-014`, Volumes 03, 08, 09, 10
- **Applicable foundational business rules**: `BR-FOUND-003`, `BR-FOUND-004`, `BR-FOUND-009`, `BR-FOUND-012`
- **Acceptance criteria**: `AC-01-005` — Each panel enforces server-side entitlements and deny-by-default permissions; Super Admin cannot read confidential tenant records without scoped/audited support authorization; Manager/Employee capabilities depend strictly on explicit permissions and scopes.
- **Open decisions**: Detailed page, subpage, and action allocations per panel (pending Volumes 03, 08, 09, 10 & `PAGE_REGISTRY.md`).

---

### `REQ-01-006` — Cross-Platform Application Packaging & Device Ecosystem
- **Requirement ID**: `REQ-01-006`
- **Requirement title**: Cross-Platform Application Packaging & Device Ecosystem
- **Requirement description**: Support web, desktop, Android, and iOS experiences where appropriate. Document the 12 planned application identities as **proposed product packaging** (not confirmed standalone deployment units; identities may share underlying platform services): (1) `ATOMS Business`, (2) `ATOMS Register`, (3) `ATOMS Waiter`, (4) `ATOMS Kitchen`, (5) `ATOMS Stock`, (6) `ATOMS Workforce`, (7) `ATOMS Customer`, (8) `ATOMS Kiosk`, (9) `ATOMS Display`, (10) `ATOMS Delivery`, (11) `ATOMS Production`, and (12) `ATOMS Global`. Support appropriate device categories: computers and POS terminals, tablets and smartphones, barcode scanners, receipt and label printers, cash drawers, payment terminals, weighing scales, kitchen displays, customer-facing displays, and self-service kiosks. Hardware compatibility must be verified before making support claims.
- **Source or parent requirement**: `PR-002`, `AGENTS.md` §2.B, `ATOMS-002.1` §11
- **Approval status**: Multi-platform & operational app direction **Approved** (`PR-002`); 12 application packaging identities & device matrix **Proposed** *(pending deployment packaging & hardware verification)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Business, Facility, Workstation, Device
- **Dependencies**: `REQ-01-009`, `REQ-01-012`, `REQ-01-014`, Volume 11 (`11_UNIVERSAL_POS.md`), `OFFLINE_ARCHITECTURE.md`
- **Applicable foundational business rules**: `BR-FOUND-003`, `BR-FOUND-004`, `BR-FOUND-007`
- **Acceptance criteria**: `AC-01-006` — Proposed app identities map cleanly to shared domain services and entitlements; hardware integration specs explicitly require verified model/protocol compatibility before support claims.
- **Open decisions**: Standalone vs. unified app packaging, desktop/mobile technology selection (`ARCH-002`), supported hardware protocols, and certified device models.

---

### `REQ-01-007` — Universal 50-Module Business Architecture & Historical Mapping
- **Requirement ID**: `REQ-01-007`
- **Requirement title**: Universal 50-Module Business Architecture & Historical Mapping
- **Requirement description**: Preserve the 50 logical Business Owner modules across 8 functional groups as **logical product modules** (not necessarily separate services, databases, applications, or code packages), preserving historical names and identifiers where available:
  - **Business Intelligence (Modules 01–06)**: (1) Executive Dashboard, (2) AI Business Intelligence, (3) Business Health Center, (4) Advanced Analytics, (5) Reports Center, (6) Goals & Targets.
  - **Sales & Operations (Modules 07–16)**: (7) POS & Checkout, (8) Sales Management, (9) Order Management, (10) Menu & Product Management, (11) Table & Reservation Management, (12) Kitchen Display System, (13) Online Ordering, (14) Delivery & Dispatch, (15) Returns & Refunds, (16) Self-Service Kiosk.
  - **Supply Chain (Modules 17–25)**: (17) Inventory Management, (18) Warehouse Management, (19) Purchasing & Procurement, (20) Supplier Management, (21) Recipe & Cost Management, (22) Production & Manufacturing, (23) Stock Transfers, (24) Waste & Expiry Management, (25) External Procurement & Supplier Integrations, including optional MAWRID integration *(explicitly preserving the historical MAWRID Integration module reference via mapping to expanded universal integration scope)*.
  - **Customer & Growth (Modules 26–31)**: (26) Customer Relationship Management, (27) Loyalty & Rewards, (28) Marketing Campaigns, (29) Promotions & Discounts, (30) Gift Cards & Store Credit, (31) Customer Feedback.
  - **Workforce (Modules 32–37)**: (32) Employee Management, (33) Attendance & Timekeeping, (34) Shift Scheduling, (35) Leave Management, (36) Payroll, (37) Performance & Training.
  - **Finance (Modules 38–43)**: (38) Accounting, (39) Accounts Payable & Receivable, (40) Expenses & Petty Cash, (41) Budgeting & Cash Flow, (42) Assets & Depreciation, (43) Tax & Financial Compliance.
  - **Business Administration (Modules 44–48)**: (44) Organization & Branches, (45) Devices & Applications, (46) Tasks & Approval Workflows, (47) Access Studio, (48) Integrations & Automation.
  - **Protection & Settings (Modules 49–50)**: (49) Security & Audit Center, (50) Business Settings.
- **Source or parent requirement**: `PR-001`, `PR-007`, `DOC-002`, `AGENTS.md` §§2.A, 2.G, 2.M, `ATOMS-002.1` §12
- **Approval status**: Logical 50-module preservation & historical mapping rule **Proposed** *(aligned with accepted `DOC-002` historical ID preservation; detailed module/page/feature specs pending Volumes 04–15)*
- **Applicable industries**: All supported industries (industry-irrelevant modules, e.g., KDS/Tables for non-F&B, remain configurable/inactive per `BR-FOUND-001`)
- **Applicable organization scope**: Business, Brand, Concept, Facility, Module
- **Dependencies**: `REQ-01-003`, `REQ-01-008`, `REQ-01-009`, Volumes 04–15, `FEATURE_REGISTRY.md`, `PAGE_REGISTRY.md`
- **Applicable foundational business rules**: `BR-FOUND-001`, `BR-FOUND-004`, `BR-FOUND-010`
- **Acceptance criteria**: `AC-01-007` — All 50 logical modules retain traceable canonical identifiers and preserve historical module mapping (including Module 25 -> universal procurement + optional MAWRID) without forcing separate microservices or databases.
- **Open decisions**: Canonical `MOD-*` codes for historical modules and detailed module/page/feature/permission breakdowns (pending Volumes 04–15 & registries).

---

### `REQ-01-008` — Commercial Architecture & Licensing Direction
- **Requirement ID**: `REQ-01-008`
- **Requirement title**: Commercial Architecture & Licensing Direction
- **Requirement description**: Support the approved commercial direction: subscription-based access, one-time purchase or perpetual licensing options, and enterprise licensing. Document proposed commercial packaging for review: monthly subscriptions, annual subscriptions, perpetual or one-time licenses, enterprise contracts, optional feature add-ons, optional AI service packages, reseller and partner licensing, and trials/promotional entitlements. Support configurable plan and license policies across entitlement dimensions: applications, modules, features, facilities, devices, users, transaction/usage limits, integration capacity, optional AI services, and support arrangements. Perpetual software licensing must be distinguished from recurring cloud hosting, maintenance, support, external services, and optional AI entitlements. Exact contractual terms remain pending Product Owner approval. Commercial limits must be evaluated independently of employee authorization, and no mandatory security protection may be disabled by any commercial plan. **No prices, billing periods, maintenance fees, renewal terms, refund policies, numerical limits, lifetime cloud-hosting commitments, or contractual guarantees are defined or invented.**
- **Source or parent requirement**: `GOV-001` (§2.V), `MASTER_PRD.md` §3.2, `ATOMS-002.1` §13
- **Approval status**: Commercial direction (subscription, perpetual/one-time, enterprise) **Approved** (`ATOMS-002.1` §13); proposed packaging & entitlement dimensions **Proposed** *(pending Volume 03 & Product Owner approval)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Platform, Tenant, Plan/License, Business
- **Dependencies**: `REQ-01-009`, `REQ-01-010`, `REQ-01-014`, Volume 03 (`03_SUPER_ADMIN.md`)
- **Applicable foundational business rules**: `BR-FOUND-004`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-008` — Commercial architecture models subscription, perpetual, and enterprise licensing across specified dimensions without coupling commercial limits to employee RBAC or allowing any plan to disable baseline security.
- **Open decisions**: Pricing, billing periods, maintenance fees, renewal/refund terms, numerical plan/trial limits, perpetual hosting terms, and reseller agreements (pending Volume 03 & Product Owner decision).

---

### `REQ-01-009` — Commercial Entitlement Engine & Lifecycle Enforcement
- **Requirement ID**: `REQ-01-009`
- **Requirement title**: Commercial Entitlement Engine & Lifecycle Enforcement
- **Requirement description**: Require every commercially controlled feature to satisfy both the applicable entitlement policy and user authorization policy. Support: platform availability, plan entitlements, license entitlements, business-level enablement, organization-level restrictions, application availability, module availability, feature availability, usage limits, effective dates and expiration, and authorized suspension and restoration. Business Owners may further restrict features but cannot exceed granted entitlements; Managers and employees cannot activate commercially unavailable features. Backend services must enforce entitlements (UI visibility alone is insufficient). Offline entitlements must use trusted, scoped, expiring authorization mechanisms. Commercial expiration or suspension must never silently destroy business records.
- **Source or parent requirement**: `GOV-001` (§2.V), `PR-004`, `PR-009`, `ATOMS-002.1` §14
- **Approval status**: Dual-gate entitlement & non-destruction principle **Approved** (`GOV-001` §V, `BR-FOUND-004`); detailed entitlement engine mechanics **Proposed** *(pending Volume 03, Volume 14, and commercial/legal specification)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Platform, Tenant, Business, Organization Unit, Application, Module, Feature, Device
- **Dependencies**: `REQ-01-005`, `REQ-01-008`, `REQ-01-012`, `REQ-01-014`
- **Applicable foundational business rules**: `BR-FOUND-003`, `BR-FOUND-004`, `BR-FOUND-007`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-009` — Server rejects requests lacking valid entitlement or authorization; Business Owners cannot exceed plan limits; offline tokens expire cleanly; suspension/expiration retains business records intact under defined retention/export policies.
- **Open decisions**: Licensing cryptographic signatures, grace periods, revocation propagation, data retention duration, export access, and read-only access policies (pending commercial/legal spec & Volumes 03/14/15).

---

### `REQ-01-010` — Optional AI Commercial & Governance Architecture
- **Requirement ID**: `REQ-01-010`
- **Requirement title**: Optional AI Commercial & Governance Architecture
- **Requirement description**: Enforce AI strictly as an optional product capability, never a mandatory dependency for core business operations. Super Admin must control AI availability (enable, restrict, disable) at global platform, commercial plan, license, individual business, module, and feature levels; Business Owners may further restrict AI by organization scope, position, and employee permissions. Support configurable usage limits and an emergency disable mechanism. When AI is disabled: hide unavailable AI controls and entry points; enforce the restriction independently on the server; block new AI requests, jobs, automations, and external AI provider calls; safely contain or cancel queued and running operations where possible; prevent direct API execution of unavailable AI functionality; keep authorized historical AI-generated records accessible under ordinary permissions; keep deterministic business workflows functional; and keep mandatory security active. AI must never bypass permissions, commercial entitlements, financial approvals, regulatory workflows, or human oversight. AI service packages and usage-based charging are proposed commercial options (no invented prices, quotas, or provider contracts).
- **Source or parent requirement**: `PR-006`, `AGENTS.md` §2.F, `ATOMS-002.1` §15
- **Approval status**: Optional AI & non-bypass principles **Approved** (`PR-006`); AI commercial packaging & usage charging **Proposed** *(pending Volume 03, Volume 14, and `AI_GOVERNANCE.md`)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Global, Plan, License, Business, Org Scope, Module, Feature, Position, Employee
- **Dependencies**: `REQ-01-008`, `REQ-01-009`, `REQ-01-014`, Volume 14 (`14_SECURITY_ACCESS_AI.md`), `AI_GOVERNANCE.md`
- **Applicable foundational business rules**: `BR-FOUND-004`, `BR-FOUND-005`, `BR-FOUND-009`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-010` — Core workflows execute deterministically with AI disabled at any scope; disabled AI hides unavailable controls, rejects direct APIs, stops jobs/calls, preserves authorized historical AI records, and respects all security/approval controls.
- **Open decisions**: AI provider selection, usage quotas/metering, commercial AI pricing, and in-flight external job cancellation behavior (pending `AI_GOVERNANCE.md` & Volumes 03/14).

---

### `REQ-01-011` — Universal Third-Party Integration Ecosystem (`ATOMS Connect`)
- **Requirement ID**: `REQ-01-011`
- **Requirement title**: Universal Third-Party Integration Ecosystem (`ATOMS Connect`)
- **Requirement description**: Define **ATOMS Connect** as the planned universal integration ecosystem, never restricted to MAWRID. Support configurable integrations across external: accounting systems, ERP systems, marketing platforms, CRM systems, payroll systems, payment services, e-commerce platforms, delivery services, supplier platforms, banking services, business intelligence tools, identity providers, hardware/device services, and custom business applications. MAWRID remains an optional future native supplier and procurement integration. External integrations must enforce scoped authentication, explicit authoritative data ownership, field mapping, validation, idempotency, reconciliation, monitoring, and auditability, without bypassing mandatory security or access controls. Native ATOMS functionality must remain available without requiring MAWRID or external providers unless a feature inherently depends on that provider. No confirmed commercial partnerships or completed connectors are claimed.
- **Source or parent requirement**: `PR-007`, `AGENTS.md` §2.G, `ATOMS-002.1` §16
- **Approval status**: Universal integration principle **Approved** (`PR-007`); `ATOMS Connect` packaging & ecosystem scope **Proposed** *(pending `INTEGRATION_STANDARDS.md` & Volume 15)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Platform, Business, Legal Company, Brand, Facility
- **Dependencies**: `REQ-01-007` (Module 25 & 48), `REQ-01-014`, `INTEGRATION_STANDARDS.md`, Volume 15
- **Applicable foundational business rules**: `BR-FOUND-009`, `BR-FOUND-010`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-011` — Native core workflows function without mandatory MAWRID integration or unrelated external providers; inherently provider-dependent features require an authorized configured provider; integration channels enforce scoped auth, explicit data ownership, validation, idempotency, reconciliation, and audit logging.
- **Open decisions**: Connector implementation priorities, webhook/retry SLAs, conflict policies, and external partner certification rules (pending `INTEGRATION_STANDARDS.md`).

---

### `REQ-01-012` — Cloud-First & Controlled Offline Architecture
- **Requirement ID**: `REQ-01-012`
- **Requirement title**: Cloud-First & Controlled Offline Architecture
- **Requirement description**: Implement cloud-first plus controlled offline operation so core eligible business operations continue during temporary connectivity loss within explicit security and consistency limits. Offline capabilities must support: trusted enrolled devices, encrypted local data, minimized cached records, scoped and expiring permissions, scoped commercial entitlements, durable pending transactions, idempotent synchronization, reconciliation, conflict handling, recovery, and auditable synchronization history. Local cached data does not automatically become authoritative when disconnected. High-risk operations requiring current authorization, financial approval, regulated validation, or online verification must be restricted or deferred. Do not promise that every feature operates offline.
- **Source or parent requirement**: `PR-009`, `AGENTS.md` §2.I, `ATOMS-002.1` §17
- **Approval status**: Cloud-first + controlled offline principle **Approved** (`PR-009`); Volume 01 capability baseline **Proposed** *(pending `OFFLINE_ARCHITECTURE.md` & Volume 11/15)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Facility, Branch/Outlet, Workstation, Enrolled Device
- **Dependencies**: `REQ-01-006`, `REQ-01-009`, `REQ-01-014`, `OFFLINE_ARCHITECTURE.md`, Volume 11
- **Applicable foundational business rules**: `BR-FOUND-003`, `BR-FOUND-004`, `BR-FOUND-007`, `BR-FOUND-010`, `BR-FOUND-011`, `BR-FOUND-012`
- **Acceptance criteria**: `AC-01-012` — Disconnected devices operate only within trusted, encrypted, expiring scope; queued transactions sync idempotently without silent loss; high-risk operations fail closed offline.
- **Open decisions**: Offline feature eligibility matrix, token expiration/grace windows, conflict resolution policies, and desktop/mobile offline storage engine (`PEND-006`, `OFFLINE_ARCHITECTURE.md`).

---

### `REQ-01-013` — Double-Entry Accounting Foundation
- **Requirement ID**: `REQ-01-013`
- **Requirement title**: Double-Entry Accounting Foundation
- **Requirement description**: Provide a simple, accessible accounting interface backed by a complete double-entry accounting engine. Enforce: exact decimal or integer minor-unit monetary arithmetic (never floating point), explicit currency precision, legal-entity separation, balanced journal entries, explicit accounting recognition policies, immutable posted journals, authorized reversals and adjustments, idempotent financial posting, reconciliation, and full auditability. Only accounting-recognizable events create ledger postings according to approved accounting policies; operational non-posting events must not automatically generate ledger entries.
- **Source or parent requirement**: `PR-008`, `AGENTS.md` §2.H, `ATOMS-002.1` §18
- **Approval status**: Double-entry & exact-math principle **Approved** (`PR-008`); Volume 01 accounting scope **Proposed** *(pending Volume 07)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Legal Company, Facility, Cost Center
- **Dependencies**: `REQ-01-002`, `REQ-01-004`, `REQ-01-012`, Volume 07 (`07_WORKFORCE_FINANCE.md`)
- **Applicable foundational business rules**: `BR-FOUND-002`, `BR-FOUND-006`, `BR-FOUND-012`
- **Acceptance criteria**: `AC-01-013` — Authoritative monetary math uses exact decimal/minor-unit representations; non-posting events generate zero ledger entries; posted journals are balanced, entity-isolated, and immutable with reversal-only corrections.
- **Open decisions**: Chart-of-accounts templates, accounting recognition, accrual, tax, rounding, payroll costing, and intercompany settlement rules (pending Volume 07).

---

### `REQ-01-014` — Mandatory Baseline Security Architecture
- **Requirement ID**: `REQ-01-014`
- **Requirement title**: Mandatory Baseline Security Architecture
- **Requirement description**: Enforce baseline security across all industries, commercial plans, application panels, devices, and connectivity modes. Document foundational requirements for: secure identity and authentication, deny-by-default authorization, explicit denial precedence, tenant and legal-entity isolation, feature-level access control, sensitive field-level access control, organization and data scopes, conditional access, device trust, secure sessions, encryption, input and API validation, transaction integrity, separation of duties, audit logging, secure integrations, optional AI security, backup and recovery, and security testing/release gates. Approvals cannot bypass missing authorization, explicit denial, commercial restrictions, or mandatory security. Mandatory security must not depend on optional AI. OWASP, NIST, and other applicable standards are engineering and verification targets, not claims of verified compliance or certification.
- **Source or parent requirement**: `PR-004`, `PR-005`, `GOV-001`, `AGENTS.md` §§2.D, 2.E, 2.T–W, `ATOMS-002.1` §19
- **Approval status**: Security-by-design & non-waivable baseline principles **Approved** (`PR-004`, `PR-005`, `GOV-001`); Volume 01 security consolidation **Proposed** *(pending Volume 14 & `SECURITY_ARCHITECTURE.md`)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: All scopes (Platform through Device and Field)
- **Dependencies**: `REQ-01-005`, `REQ-01-009`, `REQ-01-010`, `REQ-01-011`, `REQ-01-012`, Volume 14, `SECURITY_ARCHITECTURE.md`
- **Applicable foundational business rules**: `BR-FOUND-003`, `BR-FOUND-004`, `BR-FOUND-005`, `BR-FOUND-007`, `BR-FOUND-008`, `BR-FOUND-009`, `BR-FOUND-010`, `BR-FOUND-011`, `BR-FOUND-012`
- **Acceptance criteria**: `AC-01-014` — All 19 foundational security control areas are mapped into `SECURITY_ARCHITECTURE.md` and Volume 14 with corresponding negative/regression test criteria across every plan and connectivity mode.
- **Open decisions**: Runtime permission vocabulary (`PERMISSION_REGISTRY.md`), secret scanning tooling (`PEND-004`), cryptographic key management, and production security testing gates (`PEND-007`).

---

### `REQ-01-015` — ATOMS Essence Design System & Space Designer Foundation
- **Requirement ID**: `REQ-01-015`
- **Requirement title**: ATOMS Essence Design System & Space Designer Foundation
- **Requirement description**: Preserve the **ATOMS Essence** design direction and **ATOMS Space Designer** concept:
  - *ATOMS Essence*: Modern futuristic enterprise UI, clean spacious layouts, graphite navigation surfaces, orange brand accent direction, light and dark themes, configurable user accent colors, responsive layouts, accessible typography and contrast, purposeful animations (must not interfere with transaction speed or accessibility), consistent interaction patterns, industry-adaptive dashboards, position-adaptive workspaces, clear operational states, and efficient touchscreen workflows.
  - *ATOMS Space Designer*: Customizable facility layouts, realistic 2D operational views, optional advanced 3D visualization, configurable flooring/furniture/lighting/interiors, clickable operational resources, split-view operational details, live analytics, and industry-specific layouts. For dine-in operations, selecting a table must open an authorized operational split view showing ordered items, current order value, occupied duration, guest count, seat details, and service status. Authorized users must be able to access applicable order actions directly from the table view, including adding or modifying items, transfers, merging and splitting orders, bill splitting, and payment workflows. All actions remain subject to commercial entitlements, feature-level permissions, transaction rules, and offline eligibility.
  - No new visual assets are created in Volume 01; detailed design tokens, logo assets, accessibility criteria, and UI specifications remain pending `DESIGN_SYSTEM.md` and Volume 13.
- **Source or parent requirement**: `PR-010`, `PR-011`, `AGENTS.md` §§2.J, 2.K, `ATOMS-002.1` §20
- **Approval status**: Design system & Space Designer direction **Approved** (`PR-010`, `PR-011`); Volume 01 visual/spatial summary **Proposed** *(pending `DESIGN_SYSTEM.md` & Volume 13)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Panel, Application, Facility, Zone, Operational Resource
- **Dependencies**: `REQ-01-003`, `REQ-01-005`, `DESIGN_SYSTEM.md`, Volume 13 (`13_SPACE_DESIGNER.md`)
- **Applicable foundational business rules**: `BR-FOUND-001`, `BR-FOUND-003`, `BR-FOUND-009`
- **Acceptance criteria**: `AC-01-015` — UI components honor theme/accent/accessibility tokens without impairing POS transaction speed; 2D/3D space resources share consistent operational identities and enforce split-view authorization. Dine-in table selection exposes current order items, order value, occupied duration, guest count, and authorized order actions with appropriate data freshness indicators.
- **Open decisions**: Complete design token set, logo/brand assets, WCAG target specifics, and 2D/3D rendering engine selection (`DESIGN_SYSTEM.md` & Volume 13).

---

### `REQ-01-016` — Design-First Product Lifecycle & Modular Delivery
- **Requirement ID**: `REQ-01-016`
- **Requirement title**: Design-First Product Lifecycle & Modular Delivery
- **Requirement description**: Enforce the design-first development lifecycle: complete product specifications and applicable technical requirements before beginning production implementation. Deliver via modular packages with security built in throughout the lifecycle, supporting phased delivery, dependency-aware implementation, automated verification, controlled releases, and reviewed Git recovery checkpoints. Do not assume all planned modules launch simultaneously, and do not treat the proposed technology stack (`ARCH-002`) as verified or installed.
- **Source or parent requirement**: `PR-013`, `GOV-001` (§2.X), `ARCH-001`, `ARCH-002`, `AGENTS.md` §§2.M, 2.O, 2.P, 2.X, `ATOMS-002.1` §21
- **Approval status**: Design-first & modular DevSecOps methodology **Approved** (`PR-013`, `GOV-001` §X); Volume 01 lifecycle framing **Proposed** *(pending `DEVELOPMENT_ROADMAP.md` & `ACCEPTANCE_CRITERIA.md`)*
- **Applicable industries**: All supported industries
- **Applicable organization scope**: Platform Engineering & Release Governance
- **Dependencies**: Volumes 02–15, `DEVELOPMENT_ROADMAP.md`, `ACCEPTANCE_CRITERIA.md`, `PEND-002`, `PEND-003`
- **Applicable foundational business rules**: `BR-FOUND-008`, `BR-FOUND-011`
- **Acceptance criteria**: `AC-01-016` — No production module enters coding before its specification, authorization policies, compatibility checks, and acceptance criteria are reviewed and approved.
- **Open decisions**: Release wave sequencing (`DEVELOPMENT_ROADMAP.md`), stack compatibility verification (`PEND-002`), and sandbox package installation workflow (`PEND-003`).

---

## 3. Volume 01 Acceptance Criteria Matrix

> All acceptance criteria below describe **expected future verification behavior** prior to production release. They do **not** claim that any software has been implemented or that any tests have been executed.

| Acceptance ID | Parent Requirement | Future Verification Scope | Applicable Test Categories (`AGENTS.md` §2.P) |
|---|---|---|---|
| **AC-01-001** | `REQ-01-001` | Universal 14-domain core operates for non-F&B and multi-entity organizations without F&B-only assumptions | Unit, Integration, Business-rule |
| **AC-01-002** | `REQ-01-002` | Configurable localization (LTR/RTL, currency minor units, time zones, business day, tax/document configs) without hardcoded country legal claims | Unit, Business-rule, Accessibility |
| **AC-01-003** | `REQ-01-003` | Industry profiles adapt all 11 operational surfaces without weakening security, tenant isolation, or financial integrity | Business-rule, Authorization, Security regression |
| **AC-01-004** | `REQ-01-004` | Typed, effective-dated org relationships prevent invalid cycles, support shared facilities/multi-concept setups, and isolate legal-entity ledgers | Unit, Integration, Tenant isolation, Financial integrity |
| **AC-01-005** | `REQ-01-005` | Four panels enforce server-side scopes; Super Admin blocked from unrestricted business-record access; Manager/Employee gated by explicit permissions | Authorization, Tenant isolation, Security regression |
| **AC-01-006** | `REQ-01-006` | App packaging identities map to shared services; hardware/device specs require verified compatibility before support claims | Integration, Security regression |
| **AC-01-007** | `REQ-01-007` | All 50 logical modules retain unique IDs and preserve historical mappings (including Module 25 -> universal procurement + optional MAWRID) | Traceability, Integration |
| **AC-01-008** | `REQ-01-008` | Subscription, perpetual, and enterprise commercial models enforce entitlement dimensions independently of employee permissions and never disable security | Business-rule, Authorization, Security regression |
| **AC-01-009** | `REQ-01-009` | Backend dual-gate (entitlement + authorization) blocks unavailable features; expiration/suspension retains records safely; offline entitlements expire | Authorization, Business-rule, Offline sync, Security regression |
| **AC-01-010** | `REQ-01-010` | Disabling AI at any level hides unavailable controls, blocks new requests/jobs/calls, safely contains running ops, preserves historical AI records, and keeps deterministic flows active | Integration, Authorization, Business-rule, Security regression |
| **AC-01-011** | `REQ-01-011` | `ATOMS Connect` enforces scoped auth, data ownership, validation, idempotency, reconciliation, and auditability; native core runs without MAWRID | Integration, API validation, Security regression |
| **AC-01-012** | `REQ-01-012` | Trusted enrolled devices encrypt local cache, enforce expiring offline scopes, queue idempotently, and reject high-risk offline ops | Offline sync, Security regression, Financial integrity |
| **AC-01-013** | `REQ-01-013` | Double-entry engine uses exact decimal/minor-unit math, posts only accounting-recognizable events, enforces immutability, and reverses cleanly | Financial integrity, Unit, Integration |
| **AC-01-014** | `REQ-01-014` | All 19 security areas have policy definitions and negative regression tests across plans, industries, and online/offline modes | Authorization, Tenant isolation, API validation, Security regression |
| **AC-01-015** | `REQ-01-015` | ATOMS Essence theme/accent/a11y rules maintain POS transaction speed; 2D/3D Space Designer shares consistent identities and authorized split views with live table metrics, ordered items, and permitted order actions | Accessibility, E2E, Authorization |
| **AC-01-016** | `REQ-01-016` | Phased delivery gates enforce spec completeness, compatibility verification, and test evidence prior to package completion | Release/Governance gate review |

---

## 4. Open Decisions & Unresolved Specification Gaps

The following decisions are explicitly **open and unresolved** and must not be resolved without Product Owner or architecture authorization (`ATOMS-002.1` §22):

1. **Commercial prices and license terms** (subscription pricing, perpetual license pricing, enterprise pricing).
2. **Plan limits and feature packaging** (which modules/features belong to each commercial tier).
3. **Trial duration and trial limits** (time limits, usage caps, conversion rules).
4. **Perpetual license hosting and maintenance terms** (self-hosted vs. cloud hosting, support/upgrade maintenance terms).
5. **Country-specific regulatory policies** (tax, fiscalization, e-invoicing, payroll, data residency, statutory accounting).
6. **Application packaging** (standalone binaries/apps vs. unified multi-mode shell across the 12 planned app identities).
7. **Hardware compatibility** (verified printer, scanner, scale, cash drawer, payment terminal, kiosk, and KDS protocols/models).
8. **Detailed organization relationship constraints** (exact cardinality matrix, intercompany transfers/settlements, DB constraints).
9. **Runtime permission vocabulary** (canonical `domain.resource.action` keys mapped to `PERM-*` in `PERMISSION_REGISTRY.md`).
10. **Offline eligibility and expiration policies** (exact feature eligibility matrix, offline token TTLs, conflict resolution rules).
11. **AI provider selection and usage limits** (supported LLM/AI providers, metering/quota models, in-flight cancellation handling).
12. **Connector implementation priorities** (ordered roadmap for accounting, payment, delivery, e-commerce, and optional MAWRID connectors).
13. **Framework and operating-system compatibility** (verification of `ARCH-002` stack against Node.js `v24.21.0` and macOS `12.7.6` Intel).
14. **Production infrastructure and security verification** (hosting topology, KMS/secrets, CI/CD secret scanning, and future security testing).
