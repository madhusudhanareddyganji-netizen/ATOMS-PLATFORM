# ATOMS Central Business Rules (`BUSINESS_RULES.md`)

> Authoritative registry of business rules for **ATOMS**. This document defines the standard business rule schema and records only foundational rules directly supported by `AGENTS.md` and `documentation/DECISION_LOG.md`.
> Detailed domain-specific business rules will be added in subsequent specification assignments.

---

## 1. Document Metadata

| Field | Value |
|---|---|
| **Document** | `documentation/BUSINESS_RULES.md` |
| **Version** | `1.0 Draft` |
| **Parent Specification** | [MASTER_PRD.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/documentation/MASTER_PRD.md) |
| **Governance Baseline** | [AGENTS.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/AGENTS.md), [DECISION_LOG.md](file:///Users/mac/Desktop/ATOMS%20POS%20PROJECT/ATOMS-PLATFORM/documentation/DECISION_LOG.md) |
| **Identifier Pattern** | `BR-<DOMAIN>-<NNN>` |
| **Status** | Draft — 12-Rule Foundational Baseline **Accepted** (`ATOMS-CP-003`); Detailed Domain Policies Pending |

---

## 2. Standard Business Rule Schema

Every business rule recorded in this document must specify all 17 attributes below:

1. **Rule ID**
2. **Rule name**
3. **Business domain**
4. **Requirement reference**
5. **Rule description**
6. **Applicable industries**
7. **Applicable organization scope**
8. **Preconditions**
9. **Expected behavior**
10. **Exceptions**
11. **Required permissions**
12. **Approval requirements**
13. **Offline behavior**
14. **Accounting implications**
15. **Security implications**
16. **Acceptance criteria**
17. **Approval status**

---

## 3. Foundational Business Rules

### `BR-FOUND-001` — Universal Core and Industry Extension Separation
- **Rule ID**: `BR-FOUND-001`
- **Rule name**: Universal Core and Industry Extension Separation
- **Business domain**: Platform Core & Industry Architecture
- **Requirement reference**: `PR-001` (`AGENTS.md` §2.A)
- **Rule description**: Core platform domains must remain industry-agnostic; industry-specific behaviors across the 13+ supported verticals must be delivered as configurable industry extensions rather than hardcoded F&B-only assumptions.
- **Applicable industries**: All supported industries (13+ verticals and custom/multi-industry models).
- **Applicable organization scope**: Platform, Business Group, Brand, Business Concept, Facility.
- **Preconditions**: Business or concept is configured with one or more industry profiles.
- **Expected behavior**: Core workflows operate for any configured industry; industry extensions activate only for matching concepts/facilities/modules.
- **Exceptions**: Multi-industry organizations may combine extensions across different brands, concepts, or facilities.
- **Required permissions**: Pending detailed specification in `PERMISSION_REGISTRY.md` / Volume `12_INDUSTRY_STUDIO.md`.
- **Approval requirements**: Product Owner / authorized Business Owner configuration for industry activation (detailed workflow pending Volume `08` / `12`).
- **Offline behavior**: Active industry profile configuration must persist consistently in encrypted local offline state when offline operation is enabled.
- **Accounting implications**: Industry extensions must map revenue, tax, COGS, and inventory events cleanly into the shared legal-entity double-entry ledger (`PR-008`).
- **Security implications**: Industry extensions remain subject to all baseline platform security, tenant isolation, and authorization controls.
- **Acceptance criteria**: Core capabilities function without requiring F&B-specific entities (e.g., kitchen/table models) for non-F&B businesses (detailed criteria pending Volume `01` & `12`).
- **Approval status**: Source principle **Approved** (`PR-001`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived extension architecture and detailed rules **Proposed / Pending detailed specification** (not automatically approved).

---

### `BR-FOUND-002` — Flexible, Typed & Validated Organization Relationships and Legal-Entity Separation
- **Rule ID**: `BR-FOUND-002`
- **Rule name**: Flexible, Typed & Validated Organization Relationships and Legal-Entity Separation
- **Business domain**: Organization & Multi-Entity Governance
- **Requirement reference**: `PR-003`, `PR-008` (`AGENTS.md` §§2.C, 2.H)
- **Rule description**: Organizations may configure flexible, **typed, and validated** relationships across groups, legal companies, divisions, brands, concepts, regions, facilities, departments, sections, workstations, cost centers, positions, and employees without forcing a single rigid organization hierarchy, while preserving strict legal-entity ownership and accounting attribution.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Business Group through Employee and Cost Center.
- **Preconditions**: Tenant workspace initialized with at least one legal company/entity and valid relationship type definitions.
- **Expected behavior**:
  - Only valid relationship types may be established.
  - Organizational assignments are **effective-dated** (`effective_from` / `effective_to` or equivalent validity window).
  - Invalid hierarchical cycles (circular parent/child relationships) must be prevented.
  - Legal-entity ownership and accounting attribution must be explicit.
  - Shared facilities and shared services are supported without forcing a single rigid organization hierarchy.
- **Exceptions**: Inter-company / shared-service allocations must follow explicit accounting rules (detailed inter-company rules, relationship cardinality, and database constraints remain pending technical specification in `DATABASE_ARCHITECTURE.md` and Volumes `01` & `07`).
- **Required permissions**: Pending detailed specification in Volume `08_BUSINESS_ADMINISTRATION.md` & `PERMISSION_REGISTRY.md`.
- **Approval requirements**: Legal-entity creation and structural changes require Business Owner / authorized admin authority (detailed approvals pending).
- **Offline behavior**: Facility/workstation scope bindings must be cached securely on enrolled offline devices and cannot be altered offline.
- **Accounting implications**: Every posted accounting-recognizable journal must balance within a single legal entity; no unattributed cross-entity journal imbalance is permitted.
- **Security implications**: Organization scopes must enforce strict tenant and entity isolation (`AGENTS.md` §§2.E, 2.W).
- **Acceptance criteria**: Multi-brand shared facility and multi-legal-entity topologies are configurable using valid typed relationships, cycle prevention, effective dating, and zero cross-entity ledger leakage (detailed cardinality and DB constraints pending `DATABASE_ARCHITECTURE.md` & Volumes `01` & `07`).
- **Approval status**: Source principles **Approved** (`PR-003`, `PR-008`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived typed relationship rules, effective-dating mechanics, cardinality, and DB constraints **Proposed / Pending technical specification** (not automatically approved).

---

### `BR-FOUND-003` — Deny-by-Default Server Authorization & Explicit Deny Precedence
- **Rule ID**: `BR-FOUND-003`
- **Rule name**: Deny-by-Default Server Authorization & Explicit Deny Precedence
- **Business domain**: Access Control & Authorization
- **Requirement reference**: `PR-004` (`AGENTS.md` §2.D)
- **Rule description**: Every application, module, page, subpage, feature, business action, sensitive field, data scope, and conditional operation is denied by default unless explicitly permitted and enforced server-side; explicit denial overrides ordinary permission grants.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: All organization scopes and panels.
- **Preconditions**: Authenticated session/device context with resolved tenant, organization scope, and position/permission assignments.
- **Expected behavior**: Server rejects unauthorized requests regardless of UI state; explicit deny rules always take precedence; privilege escalation, unauthorized delegation, and cross-tenant access are blocked. **An approval satisfies an approval requirement; it does not independently grant missing authorization.**
- **Exceptions**: Scoped temporary permissions and manager/owner approvals may operate only within explicit time, scope, and transaction limits. Neither temporary access nor manager approvals may bypass:
  - Explicit denial
  - Missing commercial entitlement
  - Tenant or legal-entity boundaries
  - Mandatory security controls
  - Device trust requirements
  - Required separation of duties
  - Applicable online verification requirements
- **Required permissions**: Explicit positive permission grant without matching explicit deny (exact permission keys and override policies pending `PERMISSION_REGISTRY.md` & Volume `14_SECURITY_ACCESS_AI.md`).
- **Approval requirements**: High-risk actions, separation-of-duties workflows, and threshold overrides require dual control / scoped approval; detailed override policies remain pending specification (Volume `14_SECURITY_ACCESS_AI.md`).
- **Offline behavior**: Offline operations are limited to scoped, expiring authorizations on trusted enrolled devices; high-risk operations require online verification (`PR-009`).
- **Accounting implications**: Unauthorized users cannot post, reverse, or view restricted financial records or cost-center figures.
- **Security implications**: Prevents IDOR, broken access control, horizontal/vertical privilege escalation, and UI-only bypasses; every authorization check must be auditable.
- **Acceptance criteria**: Server rejects requests lacking explicit permission or matching explicit deny; approvals/temporary access cannot bypass any listed boundary; authorization tests exist for every feature (`AGENTS.md` §2.D).
- **Approval status**: Source principle **Approved** (`PR-004`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); detailed override policies, permission matrix, and derived enforcement rules **Proposed / Pending detailed specification** (not automatically approved).

---

### `BR-FOUND-004` — Commercial Entitlement & Permission Dual-Gate
- **Rule ID**: `BR-FOUND-004`
- **Rule name**: Commercial Entitlement & Permission Dual-Gate
- **Business domain**: Commercial Licensing & Entitlements
- **Requirement reference**: `GOV-001` (`AGENTS.md` §2.V)
- **Rule description**: Access to commercial features requires **both** a valid server-enforced subscription/license entitlement and applicable user authorization; entitlement never auto-grants employee permissions, and commercial tiers must never disable mandatory baseline security.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Platform, Tenant, Business, Module, Feature.
- **Preconditions**: Active tenant subscription/license record evaluated server-side.
- **Expected behavior**: Platform blocks features outside granted commercial entitlements; users within entitled tenants still require explicit role/position permission; baseline security controls remain active across all tiers.
- **Exceptions**: None for mandatory baseline security controls.
- **Required permissions**: Valid commercial entitlement + corresponding feature permission.
- **Approval requirements**: Plan/license/entitlement changes controlled by Super Admin (`AGENTS.md` §§2.B, 2.V).
- **Offline behavior**: Offline devices receive scoped entitlement snapshots tied to expiring offline tokens (detailed sync behavior pending Volume `14` & `15`).
- **Accounting implications**: Subscription billing/entitlement state must align with commercial records (detailed billing rules pending Volume `03_SUPER_ADMIN.md`).
- **Security implications**: Enforced server-side; prevents tenant/owner/manager/employee bypassing commercial caps; security controls cannot be sold away or disabled by plan limits.
- **Acceptance criteria**: Feature fails closed if either commercial entitlement or user authorization is absent; baseline security remains active on lowest tier.
- **Approval status**: Source principle **Approved** (`GOV-001` §V); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived entitlement matrix and commercial catalog **Proposed / Pending detailed specification** (not automatically approved).

---

### `BR-FOUND-005` — Optional AI Availability & Non-Bypass Governance
- **Rule ID**: `BR-FOUND-005`
- **Rule name**: Optional AI Availability & Non-Bypass Governance
- **Business domain**: AI Governance
- **Requirement reference**: `PR-006` (`AGENTS.md` §2.F)
- **Rule description**: AI is strictly optional. Super Admin controls AI at global, plan, license, business, module, and feature levels; Business Owners may restrict further. Disabling AI blocks new requests, jobs, automations, and external provider calls, while authorized historical AI-generated business records remain accessible under ordinary permissions and deterministic non-AI workflows continue unaffected.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Global, Plan, License, Business, Module, Feature, User.
- **Preconditions**: Governing AI enablement flags evaluated server-side across all hierarchy levels.
- **Expected behavior**:
  - Disabling AI hides AI UI and blocks new backend requests, jobs, scheduled automations, and external AI provider calls.
  - Queued and running AI operations must be safely cancelled, contained, or prevented from producing unauthorized effects.
  - In-flight external provider cancellation limitations must be documented.
  - AI disablement must not delete business records or disable mandatory security controls.
  - Authorized historical AI-generated business records remain accessible under ordinary permissions when AI is disabled.
  - Deterministic non-AI workflows remain fully available; AI may never bypass authorization, financial approvals, food safety rules, regulated workflows, or human oversight.
- **Exceptions**: None — managers and employees cannot exceed granted AI permissions, and AI cannot be mandatory for core business operations (detailed cancellation and provider-specific behavior remains pending `AI_GOVERNANCE.md`).
- **Required permissions**: Valid entitlement + AI toggle enabled at all governing scopes + user AI permission (ordinary record permissions govern historical AI-generated records).
- **Approval requirements**: Super Admin enablement and Business Owner opt-in/restriction; human oversight required for regulated/financial/safety actions.
- **Offline behavior**: External AI provider calls cannot occur offline; core deterministic offline business workflows must operate normally without AI.
- **Accounting implications**: AI cannot authorize or post financial entries bypassing accounting controls or human approvals.
- **Security implications**: Prevents unauthorized data exfiltration to external AI providers, preserves audit/business records on disablement, and enforces field/tenant privacy across AI services (`GOV-001` §W).
- **Acceptance criteria**: Core deterministic flows pass with AI disabled; new requests/jobs/calls blocked; queued/running operations contained; historical records remain accessible under ordinary permissions (detailed cancellation criteria pending `AI_GOVERNANCE.md` & Volume `14`).
- **Approval status**: Source principle **Approved** (`PR-006`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived cancellation, containment, and historical-access policies **Proposed / Pending `AI_GOVERNANCE.md`** (not automatically approved).

---

### `BR-FOUND-006` — Exact Monetary Math & Double-Entry Accounting Integrity
- **Rule ID**: `BR-FOUND-006`
- **Rule name**: Exact Monetary Math & Double-Entry Accounting Integrity
- **Business domain**: Accounting & Financial Integrity
- **Requirement reference**: `PR-008` (`AGENTS.md` §2.H)
- **Rule description**: All authoritative financial calculations must use exact decimal or integer minor-unit arithmetic (never floating point). Only **accounting-recognizable events** generate balanced journal entries according to approved accounting policies; non-posting operational events must not automatically create ledger entries. Posted journals remain immutable within a single legal entity.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Legal Company, Facility, Cost Center.
- **Preconditions**: Active chart of accounts, legal-entity fiscal context, and approved accounting recognition policies (detailed recognition, accrual, tax, rounding, and posting rules remain pending Volume `07_WORKFORCE_FINANCE.md`).
- **Expected behavior**: Accounting-recognizable events generate balanced double-entry journals (debits equal credits) within a single legal entity inside database transactions or documented idempotent workflows; non-posting operational events (e.g., quotes, non-billable operational drafts) do not automatically create ledger entries; posted transactions are immutable (corrections occur via authorized reversal or adjustment workflows).
- **Exceptions**: Draft/unposted entries may be edited prior to posting according to workflow rules (detailed exceptions pending Volume `07`).
- **Required permissions**: Pending detailed specification in Volume `07` & `PERMISSION_REGISTRY.md`.
- **Approval requirements**: Reversals, manual journals, and period close require documented financial approval controls (pending Volume `07`).
- **Offline behavior**: Offline sales/receipts queue idempotently and reconcile into balanced ledger entries for accounting-recognizable events upon sync without creating duplicate postings (`PR-009`).
- **Accounting implications**: Directly governs journal recognition, tax calculations, rounding, currency minor units, reconciliation, and audit trails (detailed policies pending Volume `07`).
- **Security implications**: Immutable posted history prevents tampering and supports forensic financial auditability.
- **Acceptance criteria**: Zero floating-point monetary arithmetic in authoritative paths; non-posting events create zero ledger entries; imbalanced journals rejected; posted entries immutable with full reversal audit trail.
- **Approval status**: Source principle **Approved** (`PR-008`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived non-posting separation and detailed recognition/accrual/tax/rounding rules **Proposed / Pending Volume `07`** (not automatically approved).

---

### `BR-FOUND-007` — Controlled Offline Execution, Idempotency & Data Preservation
- **Rule ID**: `BR-FOUND-007`
- **Rule name**: Controlled Offline Execution, Idempotency & Data Preservation
- **Business domain**: Offline Operations & Synchronization
- **Requirement reference**: `PR-009` (`AGENTS.md` §2.I)
- **Rule description**: Approved offline operations may run only on trusted enrolled devices using encrypted local storage, scoped expiring authorization, and durable idempotent queues; high-risk actions require online verification, and unsynchronized records must never be silently discarded.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Device / Workstation, Facility, Business.
- **Preconditions**: Device enrolled as trusted; valid scoped, unexpired offline authorization token present locally.
- **Expected behavior**: Offline transactions are persisted durably in encrypted local storage with idempotency keys, replayed and reconciled safely upon reconnect without duplicates; conflicts or failures surface explicitly rather than dropping data.
- **Exceptions**: High-risk operations (exact catalog pending `OFFLINE_ARCHITECTURE.md` & Volume `11`/`14`) are blocked while offline and require online verification.
- **Required permissions**: Offline operation permission + valid device trust + scoped offline grant.
- **Approval requirements**: Device enrollment and offline policy activation require authorized administrative approval.
- **Offline behavior**: Core rule governing offline execution, queuing, conflict handling, and sync recovery.
- **Accounting implications**: Prevents duplicate revenue/payment/inventory postings during unstable connectivity and preserves reconciliation parity.
- **Security implications**: Protects local sensitive data via encryption, enforces token expiry offline, and prevents replay/tampering during sync.
- **Acceptance criteria**: Duplicate sync attempts produce single authoritative server record; unsynced records survive restarts; expired offline grants are rejected.
- **Approval status**: Source principle **Approved** (`PR-009`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); detailed offline queue schema, conflict resolution, and high-risk action catalog **Proposed / Pending `OFFLINE_ARCHITECTURE.md` & Volumes `11`/`14`** (not automatically approved).

---

### `BR-FOUND-008` — Demo, Sandbox & Live Business Data Isolation
- **Rule ID**: `BR-FOUND-008`
- **Rule name**: Demo, Sandbox & Live Business Data Isolation
- **Business domain**: Onboarding, Launch Studio & Environment Isolation
- **Requirement reference**: `PR-012`, `GOV-001` (`AGENTS.md` §§2.L, 2.U)
- **Rule description**: Demo environments, trial/sandbox data, testing databases, and live production business data must remain strictly isolated; imported migration data must be validated and reconciled before live activation.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Platform, Environment, Tenant.
- **Preconditions**: Environment classification (demo, sandbox/test, or live) assigned at provisioning.
- **Expected behavior**: Demo/sandbox/test workflows never read from, write to, or reset live production business databases; migration imports (Excel, CSV, PDF, DB, API) undergo validation and reconciliation gates prior to activation.
- **Exceptions**: Approved tenant promotion/migration workflows must explicitly validate, reconcile, and log data transitions (pending Volume `02_LAUNCH_STUDIO.md`).
- **Required permissions**: Pending detailed specification in Volume `02` & `03`.
- **Approval requirements**: Live tenant activation and production migrations require explicit authorization and verification gates (`AGENTS.md` §§2.L, 2.U).
- **Offline behavior**: Offline devices enrolled in demo/sandbox environments must remain isolated from live tenant sync endpoints.
- **Accounting implications**: Prevents test/demo transactions from contaminating live financial ledgers or tax reports.
- **Security implications**: Protects live tenant confidentiality and integrity across automated tests, demos, and onboarding imports.
- **Acceptance criteria**: Automated isolation tests verify zero cross-environment leakage; unvalidated imports cannot activate live accounts.
- **Approval status**: Source principles **Approved** (`PR-012`, `GOV-001` §U); foundational rule baseline **Accepted** (`ATOMS-CP-003`); detailed migration validation and promotion workflows **Proposed / Pending Volumes `02` & `03`** (not automatically approved).

---

### `BR-FOUND-009` — Multi-Layer Tenant & Field-Level Data Privacy
- **Rule ID**: `BR-FOUND-009`
- **Rule name**: Multi-Layer Tenant & Field-Level Data Privacy
- **Business domain**: Data Privacy & Information Protection
- **Requirement reference**: `GOV-001`, `PR-004`, `PR-005` (`AGENTS.md` §§2.D, 2.E, 2.W)
- **Rule description**: Tenant isolation, data scopes, field-level permissions, data minimization, masking, and auditable access must be enforced consistently across UI, APIs, reports, exports, integrations, background jobs, and AI services. Ordinary business identities and service identities cannot access unauthorized tenants; platform-level administration is governed by separately defined platform permissions, and **Super Admin status does not automatically grant unrestricted access to business records**.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: All scopes from Platform to Employee and Customer records.
- **Preconditions**: Request, export, job, webhook, support session, or AI context bound to authenticated tenant, platform, or service identity.
- **Expected behavior**:
  - Sensitive business, customer, employee, and financial fields are filtered, masked, or omitted unless explicitly authorized.
  - Ordinary business identities and service identities are unconditionally blocked from unauthorized tenants.
  - Platform-level administration is governed by separately defined platform permissions; Super Admin status does not automatically grant unrestricted business-record access.
  - Authorized support access must be **explicitly scoped, time-limited, appropriately masked, and audited**.
  - No support or platform administration workflow may bypass mandatory data protection controls.
- **Exceptions**: None for mandatory data protection controls or unauthorized cross-tenant access (detailed support authorization policies remain pending Volume `03_SUPER_ADMIN.md` and Volume `14_SECURITY_ACCESS_AI.md`).
- **Required permissions**: Explicit field-level and scope-level read/export permissions or separately defined platform/support permissions (pending `PERMISSION_REGISTRY.md`, Volume `03`, and Volume `14`).
- **Approval requirements**: Support access grants, bulk sensitive data exports, and external integration scopes require explicit authorization and audit logging (pending Volumes `03`, `14`, and `INTEGRATION_STANDARDS.md`).
- **Offline behavior**: Minimized and encrypted local payloads only; unauthorized sensitive fields must not be synced to offline devices.
- **Accounting implications**: Protects confidential financial metrics, payroll inputs, and tax/banking identifiers from unauthorized roles and unrestricted platform access.
- **Security implications**: Enforces defense-in-depth across non-UI surfaces (background workers, exports, webhooks, AI, support workflows) to prevent data leaks and privilege abuse.
- **Acceptance criteria**: Tenant-isolation, Super Admin boundary, support-scope/expiry/masking/audit, and field-level leakage tests cover APIs, exports, jobs, integrations, and AI contexts (`AGENTS.md` §§2.P, 2.W).
- **Approval status**: Source principle **Approved** (`GOV-001` §W); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived platform/Super Admin support boundaries and field matrix **Proposed / Pending Volumes `03`/`14`** (not automatically approved).

---

### `BR-FOUND-010` — Universal Third-Party Integration Governance
- **Rule ID**: `BR-FOUND-010`
- **Rule name**: Universal Third-Party Integration Governance
- **Business domain**: External Integrations & Ecosystem
- **Requirement reference**: `PR-007` (`AGENTS.md` §2.G)
- **Rule description**: ATOMS must support a universal third-party integration ecosystem (APIs, webhooks, OAuth, scoped service accounts, custom connectors, mapping, synchronization, reconciliation, and monitoring) without restricting integrations to MAWRID (an optional future native integration). Integrations must enforce scoped permissions, explicit authoritative data ownership, validation, idempotency, and reconciliation, with zero unauthorized external data access or writes.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Platform, Business, Legal Company, Brand, Facility.
- **Preconditions**: Authorized integration configuration, valid commercial entitlement (`BR-FOUND-004`), scoped service account or OAuth grant, and explicitly defined authoritative data ownership per entity/field.
- **Expected behavior**: External systems interact only through authenticated, scoped, validated, and idempotent API/webhook/connector channels; synchronization records reconcile deterministically with full monitoring and audit trails; unauthorized external reads or writes are rejected.
- **Exceptions**: None for unauthorized external data access or unvalidated writes (detailed connector, retry, conflict, and synchronization policies remain pending `INTEGRATION_STANDARDS.md` and Volume `15_TECHNICAL_ACCEPTANCE.md`).
- **Required permissions**: Explicit scoped integration permissions and connector administration permissions (pending `PERMISSION_REGISTRY.md` & `INTEGRATION_STANDARDS.md`).
- **Approval requirements**: Integration activation, OAuth/service account credential binding, and authoritative ownership mappings require authorized administrative approval (pending Volume `08` & `14`).
- **Offline behavior**: External synchronization from disconnected devices pauses while offline. Permitted local operations use validated, appropriately scoped cached data and durable pending transaction records. Authoritative data ownership remains governed by the configured source-of-truth policy. Queued changes must be validated, reconciled, and processed idempotently after reconnection. Cloud-side integrations may continue independently where connectivity and policy permit.
- **Accounting implications**: Accounting-system and payment-gateway integrations must preserve exact decimal/minor-unit precision, legal-entity boundaries, and reconciliation parity (`PR-008`).
- **Security implications**: Enforces API/webhook signature verification, SSRF prevention, OAuth/service-account least privilege, secret protection, rate limiting, and audit logging (`PR-005`).
- **Acceptance criteria**: Unauthorized connector calls or cross-tenant syncs fail closed; duplicate webhooks/sync payloads are handled idempotently; MAWRID is not required for any core or integration flow (detailed connector criteria pending `INTEGRATION_STANDARDS.md`).
- **Approval status**: Source principle **Approved** (`PR-007`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived integration governance, connector, and sync conflict policies **Proposed / Pending `INTEGRATION_STANDARDS.md` & Volume `15`** (not automatically approved).

---

### `BR-FOUND-011` — Mandatory Security Across All Commercial Plans
- **Rule ID**: `BR-FOUND-011`
- **Rule name**: Mandatory Security Across All Commercial Plans
- **Business domain**: Security Baseline & Commercial Governance
- **Requirement reference**: `PR-005`, `GOV-001` (`AGENTS.md` §§2.E, 2.F, 2.I, 2.T, 2.V)
- **Rule description**: Mandatory baseline security requirements must remain active across all commercial plans, subscription/license tiers, industries, applications, and connectivity modes (online and offline), independently of whether optional AI is enabled or disabled. Mandatory baseline security requirements cannot be waived or weakened by commercial entitlements, AI settings, or ordinary owner approval.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Platform, Plan/License Tier, Tenant, Business, Application, Device.
- **Preconditions**: Any active or trial/demo tenant, user session, or enrolled device across any commercial tier.
- **Expected behavior**: Server-side authorization, tenant isolation, input/API/webhook validation, encryption, audit logging, session/device security, and offline protections are required baseline controls regardless of commercial tier or AI toggle state. Any change to security implementations requires documented impact assessment, applicable owner approval, security review, and regression verification, and replacement controls must preserve mandatory protection requirements.
- **Exceptions**: None — mandatory baseline security requirements cannot be waived, downgraded, sold as an optional add-on only, or weakened by commercial entitlements, AI settings, or ordinary owner approval.
- **Required permissions**: Security controls are platform-required invariants; only authorized security administration may configure stronger (never weaker) tenant policies (pending `PERMISSION_REGISTRY.md` & Volume `14`).
- **Approval requirements**: Changes to security implementations require documented impact assessment, applicable owner approval, security review, and regression verification, with replacement controls preserving mandatory protection requirements (`AGENTS.md` §§2.E, 2.T).
- **Offline behavior**: Mandatory offline security requirements (encrypted local storage, device trust, scoped expiring grants, high-risk online verification) apply across all plans supporting offline mode.
- **Accounting implications**: Financial integrity, immutable journals, and audit trails remain active across all tiers that include accounting or POS operations.
- **Security implications**: Targets elimination of security-tier gating vulnerabilities. OWASP and NIST alignment represents engineering and verification targets, not guaranteed protection, verified compliance, or certification.
- **Acceptance criteria**: Lowest/starter/trial commercial tiers are subject to the same baseline tenant isolation, authorization, injection/XSS/CSRF/SSRF/IDOR, and AI-disabled security regression checks as enterprise tiers (detailed control catalog and verification criteria pending `SECURITY_ARCHITECTURE.md` & Volume `14`).
- **Approval status**: Source principles **Approved** (`PR-005`, `GOV-001` §§V–W); foundational rule baseline **Accepted** (`ATOMS-CP-003`); detailed control catalog and security acceptance criteria **Proposed / Pending `SECURITY_ARCHITECTURE.md` & Volume `14`** (not automatically approved).

---

### `BR-FOUND-012` — Transaction Integrity and Separation of Duties
- **Rule ID**: `BR-FOUND-012`
- **Rule name**: Transaction Integrity and Separation of Duties
- **Business domain**: Financial, Inventory & Operational Control
- **Requirement reference**: `PR-004`, `PR-008`, `GOV-001` (`AGENTS.md` §§2.D, 2.E, 2.H, 2.T, 2.X)
- **Rule description**: Sensitive operational, financial, and inventory workflows must enforce risk-based approval requirements, prevent unauthorized self-approval, and apply separation of initiation, approval, and execution where required, maintaining traceable transaction history and protecting posted financial and inventory records so corrections occur only through authorized adjustment or reversal workflows.
- **Applicable industries**: All supported industries.
- **Applicable organization scope**: Legal Company, Facility, Department, Cost Center, Position, Employee.
- **Preconditions**: Authenticated actor with valid commercial entitlement (`BR-FOUND-004`), server-verified authorization (`BR-FOUND-003`), and configured organizational/approval policy context.
- **Expected behavior**:
  - Risk-based approval rules apply to sensitive financial, inventory, and operational transactions.
  - Unauthorized self-approval is blocked (the initiating user cannot approve their own restricted request where separation of duties applies).
  - Applicable separation of initiation, approval, and execution is enforced server-side.
  - Complete, traceable transaction history is recorded in audit trails.
  - Posted financial and inventory records are protected from silent mutation or deletion; corrections occur strictly through authorized adjustment or reversal workflows.
  - No approval workflow may bypass mandatory security controls.
- **Exceptions**: Detailed transaction thresholds, jurisdiction-specific rules, and role-based approval matrices remain pending detailed specification (Volumes `04`, `05`, `07`, and `14`); no numerical limits are invented here.
- **Required permissions**: Distinct initiation, approval, execution, and reversal/adjustment permissions (pending `PERMISSION_REGISTRY.md`).
- **Approval requirements**: Dual-control / risk-based approvals enforced server-side according to future approval matrices (approvals satisfy approval requirements only and never grant missing authorization per `BR-FOUND-003`).
- **Offline behavior**: High-risk transactions and approvals requiring separation of duties or online verification must be restricted or deferred until online verification (`BR-FOUND-007`, `PR-009`).
- **Accounting implications**: Preserves auditability, prevents unauthorized self-approved write-offs/refunds/journals, and ensures posted financial and inventory effects reconcile through immutable reversals/adjustments.
- **Security implications**: Mitigates internal fraud, privilege abuse, and unauthorized tampering with posted records; enforces non-bypassable server-side SoD checks.
- **Acceptance criteria**: Server rejects unauthorized self-approvals and direct modification/deletion of posted financial/inventory records; reversals/adjustments preserve full linked audit history (detailed threshold tests pending Volumes `04`, `05`, `07`, `14`).
- **Approval status**: Source principles **Approved** (`PR-004`, `PR-008`, `GOV-001`); foundational rule baseline **Accepted** (`ATOMS-CP-003`); derived threshold matrices and SoD policies **Proposed / Pending Volumes `04`/`05`/`07`/`14`** (not automatically approved).
