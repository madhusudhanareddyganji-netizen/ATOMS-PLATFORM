# Volume 07 — Workforce Finance

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## REQ-07-001 — Employee Management

Historical module: 32. Proposed; not implemented.

- **Workspaces and workflow:** Profiles, contracts, recruitment, onboarding, offboarding, FOH/BOH and multiple assignments
- **Individual proposed authorities:** create; view private fields; edit contract; assign position; approve onboarding; revoke access; offboard
- **Security:** Job title not automatic grant; mask identity and bank
- **Accounting:** Employee master non-posting
- **Offline:** Minimum identity cache
- **Future acceptance AC-07-001:** Offboarding revokes access without deleting history
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-002 — Attendance & Timekeeping

Historical module: 33. Proposed; not implemented.

- **Workspaces and workflow:** Clock, breaks, exceptions, overtime, timesheets and lawful alternatives
- **Individual proposed authorities:** clock in; clock out; request correction; review; approve overtime; approve correction
- **Security:** Anti-replay, lawful biometrics and no self approval
- **Accounting:** Payroll inputs non-posting
- **Offline:** Signed events and clock anomaly detection
- **Future acceptance AC-07-002:** Duplicate event cannot inflate hours
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-003 — Shift Scheduling

Historical module: 34. Proposed; not implemented.

- **Workspaces and workflow:** Roster, availability, swaps, coverage and labor forecast
- **Individual proposed authorities:** create roster; assign; request swap; approve swap; publish; view labor cost
- **Security:** Scope availability and cost
- **Accounting:** Estimates non-posting
- **Offline:** Cache roster and queue requests
- **Future acceptance AC-07-003:** Resolve conflicts before publish
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-004 — Leave Management

Historical module: 35. Proposed; not implemented.

- **Workspaces and workflow:** Policies, accrual, balances, requests and history
- **Individual proposed authorities:** request; cancel; approve; adjust balance; view sensitive reason; configure
- **Security:** Protect medical reasons and no self approval
- **Accounting:** Obligations under policy
- **Offline:** Requests queue; approvals online
- **Future acceptance AC-07-004:** Concurrent approvals respect entitlement
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-005 — Payroll

Historical module: 36. Proposed; not implemented.

- **Workspaces and workflow:** Country rules, earnings, deductions, advances, run, payslips and payment
- **Individual proposed authorities:** configure; view salary; prepare; approve run; issue payslip; approve payment; reverse
- **Security:** Independent payment and bank verification
- **Accounting:** Balanced expense, liability and settlement
- **Offline:** Approval and payment online
- **Future acceptance AC-07-005:** Unapproved run cannot release payment
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Lock approved payroll periods; independent payment release and controlled reversal or adjustment preserve original records.

## REQ-07-006 — Performance & Training

Historical module: 37. Proposed; not implemented.

- **Workspaces and workflow:** Goals, reviews, skills, certifications and human-reviewed assessments
- **Individual proposed authorities:** set goal; record training; submit review; approve; view private assessment; assign plan
- **Security:** No autonomous adverse employment action
- **Accounting:** Non-posting unless expense recognized
- **Offline:** Cache learning and queue progress
- **Future acceptance AC-07-006:** Non-AI review works
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-007 — Accounting

Historical module: 38. Proposed; not implemented.

- **Workspaces and workflow:** Chart, journals, ledger, trial balance, P&L, balance sheet, closing
- **Individual proposed authorities:** create account; prepare; approve; post; reverse; close period; reopen; export
- **Security:** No unbalanced posting or silent deletion
- **Accounting:** Full double entry and immutable posted records
- **Offline:** Drafts local; posting and closing online by default
- **Future acceptance AC-07-007:** Reject unbalanced or duplicate journal atomically
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Simple accounting UI over full double entry; bank reconciliation, period locks, separately authorized reopening and audited reversals.

## REQ-07-008 — Accounts Payable & Receivable

Historical module: 39. Proposed; not implemented.

- **Workspaces and workflow:** Invoices, aging, credits, allocations, collections, reconciliation
- **Individual proposed authorities:** create invoice; approve; allocate; approve credit; authorize settlement; reconcile; view aging
- **Security:** Independent payment and verified bank
- **Accounting:** AP, AR, advances, settlement
- **Offline:** Drafts queue; settlement online
- **Future acceptance AC-07-008:** Allocation bounded by outstanding balance
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-009 — Expenses & Petty Cash

Historical module: 40. Proposed; not implemented.

- **Workspaces and workflow:** Claims, receipts, funds, reimbursement and reconciliation
- **Individual proposed authorities:** submit; review; approve; issue cash; approve reimbursement; reconcile
- **Security:** Duplicate receipt and no self approval
- **Accounting:** Expense, cash, liability and advance clearing
- **Offline:** Drafts queue; payment approval online
- **Future acceptance AC-07-009:** No duplicate reimbursement
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-010 — Budgeting & Cash Flow

Historical module: 41. Proposed; not implemented.

- **Workspaces and workflow:** Budget versions, forecast, cash position, scenarios and commitments
- **Individual proposed authorities:** create; revise; approve; view cash; authorize exception; export
- **Security:** Confidential forecast and override audit
- **Accounting:** Forecast non-posting
- **Offline:** Cache with freshness; approval online
- **Future acceptance AC-07-010:** Variance reconciles to actuals
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-011 — Assets & Depreciation

Historical module: 42. Proposed; not implemented.

- **Workspaces and workflow:** Asset register, acquisition, location, depreciation, impairment, disposal
- **Individual proposed authorities:** register; capitalize; transfer; approve depreciation; record impairment; approve disposal
- **Security:** Restricted valuation and disposal
- **Accounting:** Capitalization, depreciation and disposal
- **Offline:** Inspection queue; approval online
- **Future acceptance AC-07-011:** No duplicate period depreciation
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-07-012 — Tax & Financial Compliance

Historical module: 43. Proposed; not implemented.

- **Workspaces and workflow:** Effective-dated tax groups, reports, filing preparation and evidence
- **Individual proposed authorities:** configure; approve version; prepare report; review; authorize filing; export
- **Security:** Local validation and immutable evidence
- **Accounting:** Tax liability and recovery under policy
- **Offline:** Cache rules; filing online
- **Future acceptance AC-07-012:** Unverified package not claimed compliant
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## Owner acceptance

Explicit baseline approval including eight review clarifications in ATOMS-002.4. No implementation approval or verification implied.
