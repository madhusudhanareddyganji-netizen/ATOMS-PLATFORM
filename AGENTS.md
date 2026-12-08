# AGENTS.md — ATOMS Development Constitution

> Permanent engineering, security, product, and operational governance constitution for all human and AI development agents working on **ATOMS**.

---

## 1. Project Identity

| Attribute | Value |
|---|---|
| **Product** | ATOMS |
| **Platform** | ATOMS Enterprise SaaS & Universal POS |
| **Repository** | `ATOMS-PLATFORM` |
| **Product Owner** | Madhu Sudhana Reddy |
| **Architecture & Review** | ChatGPT |
| **Implementation Agent** | Antigravity |
| **Approved Workspace** | `/Users/mac/Desktop/ATOMS POS PROJECT/ATOMS-PLATFORM` |
| **Baseline Checkpoint** | `88a51afc7e2357160a8ee74cd63238e38312125c` |

---

## 2. Core Governance Principles

### A. Product Vision

- ATOMS is a worldwide, multi-industry business operating system and advanced POS platform.
- It must support small businesses through multi-entity enterprise organizations.
- ATOMS must **not** be designed exclusively for food and beverage (F&B) businesses.
- Supported industry architecture must accommodate:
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
- Implementation must follow a **universal business core with configurable industry extensions**.

### B. Application Architecture

- Maintain four primary application panels:
  1. **Super Admin**
  2. **Business Owner**
  3. **Manager**
  4. **Employee / User**
- Support operational applications including POS, waiter, kitchen display, inventory, workforce, production, delivery, kiosk, and customer-facing experiences.
- Target platforms: Web, Desktop, Android, and iOS.
- Follow a **cloud-first architecture with controlled offline operation**.

### C. Flexible Organization Structure

- Support configurable organization relationships involving:
  - Business groups
  - Legal companies
  - Divisions
  - Brands
  - Business concepts
  - Countries and regions
  - Facilities
  - Departments
  - Sections
  - Workstations
  - Cost centers
  - Positions
  - Employees
- Do **not** enforce a single rigid organization hierarchy.
- Support shared facilities, multiple brands, multiple concepts, shared services, and independent legal-entity accounting.

### D. Access Control

- Access control is mandatory for every:
  - Application
  - Module
  - Page
  - Subpage
  - Feature
  - Business action
  - Sensitive field
  - Data scope
  - Conditional operation
- Use **deny-by-default** authorization.
- Enforce authorization on the **server**, never solely in the user interface.
- Business owners may create custom positions and permission sets within their authorized limits.
- Support Front-of-House (FOH), Back-of-House (BOH), and industry-specific position templates.
- Prevent privilege escalation, unauthorized delegation, and cross-tenant access.
- **Explicit denial** must take precedence over ordinary permission grants.
- Support separation of duties, transaction limits, scoped approvals, and temporary permissions.
- No feature may be released without documented authorization policies and corresponding tests.

### E. Mandatory Security

Security must be built into every development assignment. Required security controls include:

- Tenant isolation
- Secure authentication
- MFA and passkey architecture
- Session security
- Server-side authorization
- Input validation
- SQL injection protection
- XSS protection
- CSRF protection
- SSRF protection
- IDOR and broken access control prevention
- Rate limiting
- Secure file uploads
- Encryption (in transit and at rest)
- Secrets management
- Secure device enrollment
- API and webhook security
- Audit trails
- Dependency security
- Secret scanning
- Fraud prevention
- Backup and recovery
- Incident response
- Secure offline synchronization

Engineering rules:
- Use applicable **OWASP**, **NIST**, and relevant industry security standards as engineering targets.
- Do **not** claim certification, compliance, or successful penetration testing without verified evidence.
- **Never** weaken security to make a feature work.

### F. Optional AI Governance

- AI must **never** be a mandatory dependency for core business operations.
- Super Admin must control AI availability at global, plan, license, business, module, and feature levels.
- Business owners may further restrict AI within their businesses.
- Managers and employees cannot exceed granted AI permissions.
- When AI is disabled at any governing scope:
  - AI interfaces must become unavailable.
  - Backend AI requests must be rejected.
  - AI jobs, agents, and scheduled automations must be stopped or prevented.
  - External AI provider calls must not occur.
  - Standard non-AI workflows must remain fully functional.
  - Mandatory security controls must remain active.
- AI must **not** bypass authorization, financial approvals, food safety rules, regulated workflows, or human oversight.

### G. Universal Third-Party Integrations

- ATOMS must support a universal integration ecosystem.
- Integration architecture must **not** be restricted to MAWRID.
- Support accounting, marketing, ecommerce, payments, payroll, logistics, CRM, business intelligence, and other external systems.
- Support APIs, webhooks, OAuth, scoped service accounts, custom connectors, mapping, synchronization, reconciliation, and monitoring.
- **MAWRID** is an optional future native integration.
- Do **not** claim commercial partnerships or completed connectors without verification.

### H. Accounting and Financial Integrity

- Provide a simple accounting interface backed by full **double-entry accounting**.
- Use **exact decimal or integer minor-unit** monetary calculations.
- Do **not** use floating-point arithmetic for authoritative financial calculations.
- Maintain balanced journals, legal-entity separation, immutable posted transactions, reversals, reconciliation, and audit history.
- Financial changes must be transactional or use explicitly documented reliable workflows (e.g., idempotent outbox/saga patterns).

### I. Cloud and Offline Operation

- Support approved offline business operations.
- Use encrypted local storage, scoped and expiring authorization, trusted devices, durable transaction queues, idempotency, and reconciliation.
- Prevent duplicate transactions and unauthorized offline operations.
- High-risk operations must require appropriate online verification.
- Do **not** silently discard unsynchronized business records.

### J. ATOMS Essence Design System

- Maintain a consistent, modern, and futuristic enterprise design language.
- Support:
  - Light and dark modes
  - Custom user accent colors
  - Responsive layouts
  - Accessible components
  - Shared design tokens
  - Industry-adaptive workspaces
  - Consistent interaction patterns
  - Controlled animations
  - Clear loading, error, and empty states
- Preserve approved design decisions.
- Do **not** independently redesign the product without authorization.

### K. ATOMS Space Designer

- Support configurable 2D and 3D operational spaces.
- Include customizable floors, furniture, materials, lighting, zones, tables, and industry-specific resources.
- Interactive resources must provide authorized operational split views.
- Restaurant tables must support order details, occupied duration, guest count, order value, seating, service status, and applicable table operations.
- Maintain consistent operational identities across 2D and 3D views.
- Extend resource management to salons, workshops, warehouses, retail, and other industries.

### L. Public Website and Launch Studio

- Support industry-specific demos, personalized trials, and dynamic onboarding questionnaires.
- Support configurable business models and organization structures.
- Support migration through Excel, CSV, PDF, databases, and external APIs.
- Validate and reconcile imported data before activation.
- Keep demo, sandbox, and live business data strictly isolated.

### M. Development Methodology

- Follow **Modular Agile** and **DevSecOps**.
- Implement development in controlled packages with explicit dependencies and acceptance criteria.
- Use shared components and reusable domain services; avoid unnecessary duplication.
- Proposed initial architecture: a **modular monolith** with clearly defined domain boundaries. Extract separate services only when justified by documented requirements.
- Proposed technology stack: TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, pnpm, React Native, and suitable desktop/offline technologies.
- Technology versions and compatibility must be verified before adoption.
- Do **not** install dependencies without explicit assignment authorization.

### N. Repository and Agent Safety

- Work only inside the approved ATOMS repository.
- Never access MAWRID or unrelated projects.
- Never access SSH private keys or personal credentials.
- Keep personal `.npmrc` inaccessible.
- Keep sandbox protections enabled.
- Never use `BypassSandbox` without explicit owner authorization.
- Never use `sudo` without explicit owner authorization.
- Do not execute destructive commands without approval.
- Do not install unapproved dependencies.
- Do not bypass tests or Git hooks.
- Do not commit or push without approval.
- Never force push or rewrite Git history without explicit approval.
- Do not deploy to production automatically.
- Never expose secrets in logs, reports, or committed files.
- Do not introduce paid services or subscriptions without owner approval.

### O. Parallel Development

- Multiple agents may work concurrently only after the shared foundation and contracts are established.
- Use isolated branches or worktrees.
- Assign explicit ownership of files and modules.
- Prevent conflicting schema migrations, duplicate services, and incompatible API changes.
- Require integration review before merging.

### P. Testing and Acceptance

Every implementation package must include applicable:

- Unit tests
- Integration tests
- Authorization tests
- Tenant isolation tests
- API validation tests
- Business-rule tests
- Financial integrity tests
- Offline synchronization tests
- End-to-end tests
- Security regression tests
- Accessibility tests

Testing rules:
- Report actual test results.
- Never fabricate successful execution.
- Do not declare a package complete with unresolved critical defects.

### Q. Documentation Governance

Maintain the following planned documentation registry:

1. `MASTER_PRD.md`
2. `PAGE_REGISTRY.md`
3. `FEATURE_REGISTRY.md`
4. `PERMISSION_REGISTRY.md`
5. `DESIGN_SYSTEM.md`
6. `BUSINESS_RULES.md`
7. `INDUSTRY_TEMPLATES.md`
8. `DATABASE_ARCHITECTURE.md`
9. `API_SPECIFICATION.md`
10. `SECURITY_ARCHITECTURE.md`
11. `AI_GOVERNANCE.md`
12. `OFFLINE_ARCHITECTURE.md`
13. `INTEGRATION_STANDARDS.md`
14. `DEVELOPMENT_ROADMAP.md`
15. `ACCEPTANCE_CRITERIA.md`
16. `DECISION_LOG.md`
17. `PROJECT_CHECKPOINT.md`

Governance rules:
- Treat approved product requirements as authoritative.
- If information is missing, mark it as **pending** rather than inventing approval.
- Record architectural changes and significant decisions in `documentation/DECISION_LOG.md`.

### R. Mandatory Assignment Reporting

Every assignment report must include:

1. Assignment ID and objective.
2. Files inspected.
3. Files created or modified.
4. Implementation summary.
5. Commands executed.
6. Actual test results.
7. Security review.
8. Known defects and limitations.
9. Decisions made without explicit guidance.
10. Git working tree status.
11. Recommended next assignment.
12. Whether owner approval is required.

### S. Requirements Traceability

- Every implementation must reference applicable approved requirement IDs, page IDs, feature IDs, permission IDs, and acceptance criteria.
- Do not invent missing requirements or implement unapproved functionality.
- Record unresolved specification gaps before implementation.

### T. Change Impact and Regression Protection

- Before modifying existing functionality, assess affected modules, APIs, database schemas, permissions, financial rules, integrations, and offline behavior.
- Preserve existing security controls.
- Do not remove or weaken existing protections without explicit owner approval and documented security review.
- Run applicable regression tests.

### U. Database and Test Environment Safety

- Use isolated development and testing databases.
- Never run destructive tests against production or live business databases.
- Require reviewed migrations, data-integrity checks, and recovery plans for schema changes.
- Do not automatically reset databases or delete business records.
- Create appropriate recovery checkpoints before high-risk changes.

### V. Commercial Entitlements

- Support subscription, licensing, and commercial feature entitlements.
- Enforce entitlements server-side.
- Commercial entitlement does not automatically grant employee permissions.
- Access requires both valid entitlement and applicable authorization.
- Business owners, managers, and employees cannot exceed platform-granted entitlements.
- Mandatory baseline security must not be disabled by commercial plan restrictions.

### W. Data Privacy and Information Protection

- Apply tenant isolation, data scope, and field-level permissions consistently across user interfaces, APIs, reports, exports, integrations, background jobs, and AI services.
- Prevent unauthorized disclosure of sensitive business, customer, employee, and financial information.
- Use data minimization, appropriate masking, and auditable access.

### X. Recovery and Completion Gates

- Maintain reviewed Git recovery checkpoints.
- Do not claim implementation completion without actual acceptance evidence.
- Document known limitations, failed tests, deferred requirements, and unresolved security risks.
- A successful build alone does not establish functional correctness or production readiness.
