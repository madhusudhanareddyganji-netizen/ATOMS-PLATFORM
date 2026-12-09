# ATOMS — Master Development Roadmap & Dependency Architecture

Status: approved planning scope; proposed workstream routing and engineering contracts; not implemented. Baseline CP-009.

## ROAD-01 — Master development strategy

Modular Agile + DevSecOps. Deliver vertical slices with deterministic core first; security is mandatory. Each package has bounded scope, explicit prerequisites and evidence. No coding before CP-010 authorization.

## ROAD-02 — Module dependency graph

The hard workstream graph below is acyclic. Phase entry means prerequisites for the listed foundation, not all optional features. Cross-domain feature gates are separate; never create a circular phase dependency to satisfy an adapter. Contract-first interfaces may be built before dependent live operations. D07 core precedes D06 posting; D11 gateway may start after D01, but adapters wait for domain readiness. D04 shell may start after D00; authenticated routes wait for D01.

## ROAD-03 — Development phases and milestones

- D00 — Engineering foundation; prerequisites: CP-010. Exit scope: Pinned toolchain, monorepo, isolated environments, CI, shared contracts, migration harness; no live business operations.
- D01 — Identity and security; prerequisites: D00. Exit scope: Current identity, tenant isolation, deny-default policy, audit, step-up and independent approvals; negative authorization tests.
- D02 — Commercial platform; prerequisites: D01. Exit scope: Plans, licenses, subscriptions, business provisioning and entitlement enforcement; billing uses D07 before real posting.
- D03 — Launch and organization; prerequisites: D02. Exit scope: Trial isolation, organization graph, facilities, assignments, industry manifest interface; import activation depends on D11.
- D04 — Essence UI; prerequisites: D00. Exit scope: Tokens, components, navigation, accessibility and localization; authenticated screens require D01 policy contracts.
- D05 — Catalog and inventory; prerequisites: D03, D04. Exit scope: Products, menu, units, stock movements, procurement and costing; valuation posting requires D07.
- D07 — Accounting core; prerequisites: D03. Exit scope: Exact money, chart of accounts, balanced immutable journals, periods, source uniqueness, reversal and reconciliation.
- D06 — POS and sales; prerequisites: D05, D07. Exit scope: Order, pricing, tender, fulfillment, return, drawer and KDS; provider payments require D11 adapter gate.
- D08 — Offline and devices; prerequisites: D06, D07. Exit scope: Signed grants, encrypted local journal, sync, device fencing, hardware and recovery; no unrestricted offline payments.
- D09 — Industry and space; prerequisites: D03, D04, D06. Exit scope: Versioned industry configuration, stable space IDs, reservations, layouts and regulatory eligibility.
- D10 — Advanced business; prerequisites: D05, D06, D07. Exit scope: CRM, loyalty, workforce, payroll, analytics, production and advanced finance; independent approval and period locks.
- D11 — Connect; prerequisites: D01. Exit scope: Connector gateway, SDK, migration, mapping, durable events and recovery; each adapter requires its target domain contract.
- D12 — Optional AI; prerequisites: D01. Exit scope: Gateway, entitlements, budgets, scoped retrieval, kill switch; each capability requires target domain and non-AI parity.
- D13 — Pilot and release; prerequisites: D02, D03, D04, D05, D06, D07, D08, D09, D10, D11, D12. Exit scope: Release-scope acceptance, security, recovery, regulatory validation, performance and pilot signoff.

## ROAD-04 — Implementation package standards

Use package IDs Dxx-Pnn, exact paths, baseline commit, approved scope, prerequisites, threat review, migrations, tests and recovery instructions. Downloadable script and automatic report preferred. Fail on unexpected changes. No destructive reset, force push, hidden dependency installs or secrets in reports. Separate implementation from checkpoint approval.

## ROAD-05 — Parallel development strategy

After D00, D04 shell and D01 may proceed independently. After D01, D02, D11 gateway and D12 gateway may proceed independently. After D03, D05 and D07 core can proceed subject to D04. Shared contracts have one owner; version changes reviewed before merge. Separate branches/worktrees and isolated test databases; no simultaneous edits to shared migrations or registry IDs.

## ROAD-06 — Engineering environment and tooling

Candidate stack: TypeScript, pnpm workspace, NestJS, Next.js/React, PostgreSQL/Prisma, Redis disposable transport, encrypted SQLite, React Native and desktop shell. Pin compatible versions after Intel macOS validation; no Docker assumption. ATOMS API 4000, SA 4001, owner/manager 4002, employee 4003, public 4004, POS 4005; verify ports before launch. Separate MAWRID repository, credentials, cookies, databases and environments. No production secrets in source. CI lockfile, dependency scans, least privilege and reproducible build.

## ROAD-07 — Requirement-to-implementation traceability

Appendix A routes all 203 source requirement groups to a proposed primary workstream. This is not exact feature placement. Before each slice, resolve REQ → PAGE/SUBPAGE → FEAT → PERM → field/resource → API/domain/event → AC and test evidence; preserve historical aliases. Governance-only requirements need evidence rather than invented UI. Unmapped actions deny. CP004-OBL-02 remains open.

## ROAD-08 — Feature and permission acceptance

Every feature needs explicit canonical action, scope, fields, conditions and entitlement. Test allowed and denied roles, cross-tenant attempts, revocation, direct API and UI parity. Shared actions must have equivalent policy across channels. No release of unresolved mappings.

## ROAD-09 — Security acceptance gates

Apply SEC-01–16, approved refinements and BR-FOUND controls. Threat model, current identity, tenant isolation, input validation, secrets, audit, dependency and abuse tests. Critical defects block package acceptance; high-risk unresolved defects block affected release. No security waiver to make a feature work.

## ROAD-10 — Financial integrity acceptance

Exact decimals, legal entity, immutable balanced posting, independent states, stable source uniqueness, cumulative refunds and external unknown outcome reconciliation. Prove concurrency and reversal; no posted deletion or blind retry.

## ROAD-11 — Offline and device acceptance

OFF contracts: signed bounded grants, encrypted journal, atomic local success, fenced epochs, durable receipts, recovery-only reconciliation, device replacement and no unsynced eviction. Test crash, power loss, disk full, stale grants and partition conflicts before enabling offline.

## ROAD-12 — AI and integration acceptance

AI and MAWRID optional. Verify disabled UI/API/jobs/provider parity, scoped connectors, credential revocation, duplicate events, unknown effects and late response containment. Provider-specific certification remains pending.

## ROAD-13 — Performance and scalability targets

Approved initial targets: local interaction p95 100 ms; local search 200 ms; eligible offline commit 500 ms; standard API read 500 ms/write 1 s; standard dashboard 2 s; critical cloud RPO 5 min/RTO 60 min; monthly availability 99.9%. Define hardware, dataset, concurrency, measurement boundary, error budget and separate enterprise/report/sync profiles in 008.2. Not measured.

## ROAD-14 — Accessibility and localization

WCAG 2.2 AA target, keyboard and touch, focus, contrast, reduced motion, RTL, locale-aware currency/time and translation. Validate real devices and assistive technology; no certification claim.

## ROAD-15 — Automated testing strategy

AGENTS §P requires applicable unit, integration, authorization, tenant isolation, API validation, business-rule, financial integrity, offline synchronization, end-to-end, security regression and accessibility tests. Preserve all 11; map to domain gates in 008.2. Record actual results and justified N/A. Consolidate runs, never defer critical security checks.

## ROAD-16 — Backup recovery and rollback

Before risky changes preserve verified backups, migration plan and isolated restore. Forward-compatible schema changes; compensate committed effects rather than erase them. Preserve offline unsynced evidence and reconcile external outcomes. Recovery tests mandatory before release.

## ROAD-17 — Release and deployment management

Protected main, reviewed changes, pinned artifacts, environment promotion, staged rollout and health checks. Feature flags cannot bypass security. Separate approval for production deployment, migration and rollback; preserve audit evidence.

## ROAD-18 — Pilot and production readiness

Synthetic demo first, isolated staging, limited authorized pilot, country/provider/hardware validation, security and recovery drills, operational support and signoff. No live financial or regulated operations until relevant gates pass.

## ROAD-19 — Progress tracking and completion criteria

Track specified, implemented, build-verified, tested, accepted and released separately. Report actual package outcomes and unresolved defects. Planning percentage is not implementation progress. Evidence includes commit, environment, commands, results and recovery.

## ROAD-20 — Final planning acceptance

CP004-OBL-01 category mapping pending 008.2; OBL-02 exact traceability pending slice review; OBL-03 semantic dependency validation pending final review and slice gates; OBL-04 numerical workload profiles pending 008.2. No obligation closed by routing or target approval alone. CP-010 requires explicit disposition and blocking gates. D00 does not authorize live operations.

## Appendix A — Requirement workstream routing

Primary workstream is a planning candidate, not a grant or exact dependency mapping. Cross-cutting requirements apply wherever relevant.

| Requirement | Source title | Primary workstream |
|---|---|---|
| REQ-01-001 | Product Identity, Vision & Universal Business Operating Platform | D00 |
| REQ-01-002 | Global Market & Configurable Localization | D04 |
| REQ-01-003 | Universal Business Core & Extensible Industry Architecture | D09 |
| REQ-01-004 | Flexible, Typed, Validated & Effective-Dated Organization Architecture | D03 |
| REQ-01-005 | Four Primary Application Panels & Authority Boundaries | D01 |
| REQ-01-006 | Cross-Platform Application Packaging & Device Ecosystem | D08 |
| REQ-01-007 | Universal 50-Module Business Architecture & Historical Mapping | D00 |
| REQ-01-008 | Commercial Architecture & Licensing Direction | D02 |
| REQ-01-009 | Commercial Entitlement Engine & Lifecycle Enforcement | D02 |
| REQ-01-010 | Optional AI Commercial & Governance Architecture | D12 |
| REQ-01-011 | Universal Third-Party Integration Ecosystem (`ATOMS Connect`) | D11 |
| REQ-01-012 | Cloud-First & Controlled Offline Architecture | D08 |
| REQ-01-013 | Double-Entry Accounting Foundation | D07 |
| REQ-01-014 | Mandatory Baseline Security Architecture | D01 |
| REQ-01-015 | ATOMS Essence Design System & Space Designer Foundation | D04 |
| REQ-01-016 | Design-First Product Lifecycle & Modular Delivery | D00 |
| REQ-02-001 | LS-01 Public website | D03 |
| REQ-02-002 | LS-02 Business DNA | D03 |
| REQ-02-003 | LS-03 Workspace generator | D03 |
| REQ-02-004 | LS-04 ATOMS Migrate | D11 |
| REQ-02-005 | LS-05 ATOMS Bridge | D11 |
| REQ-02-006 | LS-06 Demo and trial | D03 |
| REQ-02-007 | LS-07 Commercial activation | D02 |
| REQ-02-008 | LS-08 ATOMS Academy | D03 |
| REQ-02-009 | LS-09 Enterprise and partner onboarding | D03 |
| REQ-02-010 | LS-10 Launch intelligence | D12 |
| REQ-03-001 | SA-01 Executive Dashboard | D02 |
| REQ-03-002 | SA-02 AI Intelligence Center | D12 |
| REQ-03-003 | SA-03 Business Management | D02 |
| REQ-03-004 | SA-04 Subscription Management | D02 |
| REQ-03-005 | SA-05 License Management | D02 |
| REQ-03-006 | SA-06 Plan Builder | D02 |
| REQ-03-007 | SA-07 Module & Feature Management | D02 |
| REQ-03-008 | SA-08 Billing & Invoicing | D02 |
| REQ-03-009 | SA-09 Payment Management | D02 |
| REQ-03-010 | SA-10 Sales & CRM | D02 |
| REQ-03-011 | SA-11 Quotations & Contracts | D02 |
| REQ-03-012 | SA-12 Resellers & Partners | D02 |
| REQ-03-013 | SA-13 Promotions & Discounts | D02 |
| REQ-03-014 | SA-14 Country & Regional Management | D02 |
| REQ-03-015 | SA-15 Application Management | D00 |
| REQ-03-016 | SA-16 Device Management | D08 |
| REQ-03-017 | SA-17 AI Service Management | D12 |
| REQ-03-018 | SA-18 Customer Support | D02 |
| REQ-03-019 | SA-19 Knowledge Base | D02 |
| REQ-03-020 | SA-20 Communications | D02 |
| REQ-03-021 | SA-21 ATOMS Team Management | D01 |
| REQ-03-022 | SA-22 Access Studio | D01 |
| REQ-03-023 | SA-23 Security Center | D01 |
| REQ-03-024 | SA-24 Audit & Compliance | D01 |
| REQ-03-025 | SA-25 System Monitoring | D00 |
| REQ-03-026 | SA-26 Backup & Recovery | D00 |
| REQ-03-027 | SA-27 Release Management | D00 |
| REQ-03-028 | SA-28 Integration Management | D11 |
| REQ-03-029 | SA-29 Platform Reports | D02 |
| REQ-03-030 | SA-30 Global Settings | D02 |
| REQ-04-001 | POS & Checkout | D06 |
| REQ-04-002 | Sales Management | D06 |
| REQ-04-003 | Order Management | D06 |
| REQ-04-004 | Menu & Product Management | D05 |
| REQ-04-005 | Table & Reservation Management | D09 |
| REQ-04-006 | Kitchen Display System | D06 |
| REQ-04-007 | Online Ordering | D06 |
| REQ-04-008 | Delivery & Dispatch | D06 |
| REQ-04-009 | Returns & Refunds | D06 |
| REQ-04-010 | Self-Service Kiosk | D06 |
| REQ-05-001 | Inventory Management | D05 |
| REQ-05-002 | Warehouse Management | D05 |
| REQ-05-003 | Purchasing & Procurement | D05 |
| REQ-05-004 | Supplier Management | D05 |
| REQ-05-005 | Recipe & Cost Management | D05 |
| REQ-05-006 | Production & Manufacturing | D10 |
| REQ-05-007 | Stock Transfers | D05 |
| REQ-05-008 | Waste & Expiry Management | D05 |
| REQ-05-009 | External Procurement & Supplier Integrations | D11 |
| REQ-06-001 | Customer Relationship Management | D10 |
| REQ-06-002 | Loyalty & Rewards | D10 |
| REQ-06-003 | Marketing Campaigns | D10 |
| REQ-06-004 | Promotions & Discounts | D10 |
| REQ-06-005 | Gift Cards & Store Credit | D10 |
| REQ-06-006 | Customer Feedback | D10 |
| REQ-07-001 | Employee Management | D10 |
| REQ-07-002 | Attendance & Timekeeping | D10 |
| REQ-07-003 | Shift Scheduling | D10 |
| REQ-07-004 | Leave Management | D10 |
| REQ-07-005 | Payroll | D10 |
| REQ-07-006 | Performance & Training | D10 |
| REQ-07-007 | Accounting | D07 |
| REQ-07-008 | Accounts Payable & Receivable | D07 |
| REQ-07-009 | Expenses & Petty Cash | D07 |
| REQ-07-010 | Budgeting & Cash Flow | D07 |
| REQ-07-011 | Assets & Depreciation | D07 |
| REQ-07-012 | Tax & Financial Compliance | D07 |
| REQ-08-001 | Executive Dashboard | D10 |
| REQ-08-002 | AI Business Intelligence | D12 |
| REQ-08-003 | Business Health Center | D10 |
| REQ-08-004 | Advanced Analytics | D10 |
| REQ-08-005 | Reports Center | D10 |
| REQ-08-006 | Goals & Targets | D10 |
| REQ-08-007 | Organization & Branches | D03 |
| REQ-08-008 | Devices & Applications | D08 |
| REQ-08-009 | Tasks & Approval Workflows | D01 |
| REQ-08-010 | Access Studio | D01 |
| REQ-08-011 | Integrations & Automation | D11 |
| REQ-08-012 | Security & Audit Center | D01 |
| REQ-08-013 | Business Settings | D03 |
| REQ-09-001 | Command center | D10 |
| REQ-09-002 | Regional and multi-facility | D03 |
| REQ-09-003 | FOH and dine-in | D06 |
| REQ-09-004 | BOH and food safety | D06 |
| REQ-09-005 | Production supervision | D10 |
| REQ-09-006 | Inventory and procurement | D05 |
| REQ-09-007 | Multi-industry operations | D09 |
| REQ-09-008 | Workforce supervision | D10 |
| REQ-09-009 | Finance supervision | D07 |
| REQ-09-010 | Customer and marketing | D10 |
| REQ-09-011 | Tasks and approvals | D01 |
| REQ-09-012 | Reports and mobile management | D10 |
| REQ-10-001 | Employee workspace and self-service | D10 |
| REQ-10-002 | Cashier and register | D06 |
| REQ-10-003 | Waiter and FOH | D06 |
| REQ-10-004 | Kitchen and BOH | D06 |
| REQ-10-005 | Warehouse and stock | D05 |
| REQ-10-006 | Production and central kitchen | D10 |
| REQ-10-007 | Delivery and dispatch execution | D06 |
| REQ-10-008 | Industry service workspaces | D09 |
| REQ-10-009 | Tasks training and communication | D10 |
| REQ-10-010 | Mobile and device workspace | D08 |
| REQ-11-001 | Universal transaction engine | D06 |
| REQ-11-002 | Modern checkout and register | D06 |
| REQ-11-003 | Pricing and promotions | D06 |
| REQ-11-004 | Payments and mixed tenders | D06 |
| REQ-11-005 | Order lifecycle | D06 |
| REQ-11-006 | Restaurant and waiter POS | D06 |
| REQ-11-007 | Kitchen display | D06 |
| REQ-11-008 | Retail and supermarket | D06 |
| REQ-11-009 | Service and appointment POS | D06 |
| REQ-11-010 | Returns refunds exchanges | D06 |
| REQ-11-011 | Self-service kiosk | D06 |
| REQ-11-012 | Delivery dispatch | D06 |
| REQ-11-013 | Hardware and devices | D08 |
| REQ-11-014 | Offline transaction processing | D08 |
| REQ-11-015 | Financial reconciliation and closing | D07 |
| REQ-12-001 | Universal industry configuration engine | D09 |
| REQ-12-002 | Supermarkets and general retail | D09 |
| REQ-12-003 | Salon spa and beauty | D09 |
| REQ-12-004 | Pharmacy and regulated retail | D09 |
| REQ-12-005 | Automotive and workshops | D09 |
| REQ-12-006 | Hardware and building materials | D09 |
| REQ-12-007 | Fashion jewelry and electronics | D09 |
| REQ-12-008 | Manufacturing and wholesale | D09 |
| REQ-12-009 | Rental repair and professional services | D09 |
| REQ-12-010 | Hospitality and fitness | D09 |
| REQ-12-011 | Custom and multi-industry | D09 |
| REQ-12-012 | Industry feature and authority matrix | D09 |
| REQ-13-001 | Space model | D09 |
| REQ-13-002 | 2D editor | D09 |
| REQ-13-003 | 3D and materials | D09 |
| REQ-13-004 | Asset library and import | D09 |
| REQ-13-005 | Layout lifecycle | D09 |
| REQ-13-006 | Restaurant live floor | D09 |
| REQ-13-007 | Order split view | D09 |
| REQ-13-008 | Reservations and resource scheduling | D09 |
| REQ-13-009 | Industry resource views | D09 |
| REQ-13-010 | Analytics and digital twin | D09 |
| REQ-13-011 | AI-assisted design | D12 |
| REQ-13-012 | Space integrations and safety | D09 |
| REQ-14-001 | Access policy model | D01 |
| REQ-14-002 | Position and assignment studio | D01 |
| REQ-14-003 | Action and field authorities | D01 |
| REQ-14-004 | Conditional approvals | D01 |
| REQ-14-005 | Identity and sessions | D01 |
| REQ-14-006 | Tenant and support isolation | D01 |
| REQ-14-007 | Application and API security | D01 |
| REQ-14-008 | Data privacy and cryptography | D01 |
| REQ-14-009 | Transaction and fraud protection | D01 |
| REQ-14-010 | Device and offline security | D08 |
| REQ-14-011 | Integration security | D11 |
| REQ-14-012 | Infrastructure and supply chain | D00 |
| REQ-14-013 | Audit and detection | D01 |
| REQ-14-014 | Incident response and recovery | D01 |
| REQ-14-015 | AI entitlement control | D12 |
| REQ-14-016 | AI execution and kill switch | D12 |
| REQ-14-017 | AI data and human oversight | D12 |
| REQ-14-018 | Security acceptance and governance | D13 |
| REQ-15-001 | Application topology | D00 |
| REQ-15-002 | Engineering workspace | D00 |
| REQ-15-003 | Essence frontend | D04 |
| REQ-15-004 | Domain services | D00 |
| REQ-15-005 | Data architecture | D00 |
| REQ-15-006 | API and events | D00 |
| REQ-15-007 | Identity and authorization | D01 |
| REQ-15-008 | Offline and edge | D08 |
| REQ-15-009 | Financial integrity | D07 |
| REQ-15-010 | Integration architecture | D11 |
| REQ-15-011 | AI architecture | D12 |
| REQ-15-012 | Infrastructure and delivery | D00 |
| REQ-15-013 | Observability and performance | D13 |
| REQ-15-014 | Recovery and continuity | D13 |
| REQ-15-015 | Acceptance categories | D13 |
| REQ-15-016 | Test architecture | D13 |
| REQ-15-017 | Development roadmap | D00 |
| REQ-15-018 | Traceability and governance | D00 |

## ROAD-21 — Final approved roadmap refinements

- ROAD-REF-01 — Readiness registry: each Dxx-Pnn records owner, scope, canonical requirement IDs, dependency IDs and versions, prerequisite evidence, blockers, risk, status and review date. Unknown or failed prerequisite blocks entry to affected implementation; contract-only work may proceed without live activation. Review at package start and exit.
- ROAD-REF-02 — Shared contracts: assign one accountable domain owner and reviewer for each schema, API, event, permission and migration contract. Version changes, publish compatibility matrix, identify consumers, test old/new versions and use expand/backfill/validate/contract migration. No direct cross-domain authoritative writes or silent breaking changes.
- ROAD-REF-03 — Complexity: classify packages S (single bounded component), M (multiple components within one domain), L (cross-domain or migration), XL (multiple high-risk boundaries). Record estimated effort range, assumptions, uncertainty and security/financial/offline risk independently. Split XL into independently recoverable slices; size never waives tests. Re-estimate after discovery.
- ROAD-REF-04 — Regression impact: trace changed contracts to consumers, pages, permissions, fields, events, migrations, reports, device clients and external effects. Include transitive dependencies and negative tests; unknown impact requires broader regression. Record impact and actual results before acceptance.
- ROAD-REF-05 — Activation matrix: separate specified, implemented, build-verified, tested, accepted, entitled, authorized, deployed and activated. Default off; require current policy, scope, jurisdiction, provider/device eligibility, dependencies, rollout and rollback/compensation evidence. Flags cannot bypass mandatory security. AI disabled and optional connector outage preserve independent core.
- ROAD-REF-06 — Evidence and debt: record package/commit, commands, environment, test IDs, expected/actual, evidence location, reviewer, defect severity, owner, due date and mitigation. No fabricated pass or silent skips. Critical defects block package; high-risk defects block affected release. Lower-risk debt requires explicit review and regression evidence.

## ROAD-22 — Semantic dependency review and slice entry gates

The D00–D13 graph is a foundation graph, not a complete feature graph. D00 establishes shared contracts; D01 establishes current identity and authorization; D02 provisioning precedes D03 tenant organization. D04 shell can precede D01 but authenticated routes cannot. D05 stock and D07 accounting core may proceed in parallel after their prerequisites; valuation requires D07. D06 cash sales require D05 pricing/stock and D07 posting; card payments require D11 approved adapter. D06 basic orders must not depend on D09 full space editor; reservations and table layout activation require D09 stable resource contracts. D06 basic pricing must not depend on D10 advanced promotions; loyalty/gift/store-credit tenders require D10 liability and redemption contracts plus D07. D02 commercial provisioning may use nonfinancial trial state before D07; live billing requires D07 and approved payment adapter. D03 manual onboarding precedes D11 migration; import activation requires D11. D08 offline requires accepted online domain commands and D07 invariants. D09 regulated workflows require independent jurisdiction/qualification evidence. D10 payroll requires D07 periods and D01 independent approval. D11/D12 gateways can start after D01 but each adapter/capability requires accepted target contracts. D13 requires all release-scope gates. These are reviewed architectural boundaries, not proof of every feature dependency.

Before each slice the domain owner and security reviewer resolve exact REQ/PAGE/SUBPAGE/FEAT/PERM/field/resource/API/domain/event/AC relationships, historical aliases and shared-action equivalence. Record explicit dependency edges, versions, ownership and acceptance evidence; reject cycles, missing mappings and ambiguous ownership. Governance-only groups require evidence, not invented pages. No affected feature implementation beyond contract discovery until entry review passes; no activation until runtime gates pass. OBL-02 and OBL-03 remain open at detailed feature level, owned by domain leads with security and architecture review; track in readiness registry before each slice and at D13 release review.

## ROAD-23 — Final planning disposition and D00 boundary

This section supersedes historical pending-planning statements in ROAD-20 only as explicitly stated in AC-PLAN-12. CP-010 must record actual disposition and preserve unresolved obligations. D00 begins only after CP-010 and explicit authorization; first package validates pinned toolchain on Intel macOS, isolated ATOMS workspace and ports, shared contracts and CI skeleton. No live business operations, production credentials, paid services or unapproved dependencies. Foundation acceptance is not production readiness.
