# Volume 06 — Customer Growth

**Status:** Accepted at specification baseline level; derived details remain proposed. **Implementation:** Not started.

## Shared mandatory contracts

Universal multi-industry core; flexible effective-dated organization graph and legal entity boundaries. Essence accessible light/dark UI and personal accent colors. Each page, action, field and scope requires explicit server-side authorization, entitlement plus grant, deny precedence, FOH/BOH custom positions, separation of duties, limits and audit. No approval bypass. AI optional: Super Admin controls platform through feature, owner further restricts; disabled hides UI, blocks API/jobs/provider calls, contains running work, retains authorized history and preserves deterministic core. Universal scoped connectors, explicit source ownership, signed webhooks, reconciliation; MAWRID optional. Mandatory security: tenant isolation, MFA/passkeys, validation, injection/XSS/CSRF/SSRF/IDOR defenses, rate limits, secure uploads, encryption, secrets, trusted devices, audit, dependency scanning, backup and recovery. No commercial or AI waiver. Offline allowlist, encrypted storage, signed expiring grants, durable queues, idempotency, conflict reconciliation, high-risk online, freshness labels. Exact money, balanced immutable posted journals, authorized reversals, legal entity separation. Only recognized events post. All detailed authorities proposed; no compliance or implementation claim. Future tests include positive/negative authorization, isolation, concurrency, validation, audit, recovery and applicable financial/offline/AI-disabled scenarios.

## REQ-06-001 — Customer Relationship Management

Historical module: 26. Proposed; not implemented.

- **Workspaces and workflow:** Directory, profile, anonymous walk-in, corporate accounts, segments, consent, credit
- **Individual proposed authorities:** create; edit; view contact; merge; manage consent; approve credit; export
- **Security:** Privacy, masking and retention
- **Accounting:** Profile non-posting
- **Offline:** Minimum cached data; sensitive export online
- **Future acceptance AC-06-001:** Unrelated customer data denied
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-06-002 — Loyalty & Rewards

Historical module: 27. Proposed; not implemented.

- **Workspaces and workflow:** Programs, tiers, points, stamps, cashback, earning and redemption ledger
- **Individual proposed authorities:** create program; edit rule; publish tier; award; redeem; approve adjustment; reverse
- **Security:** Prevent duplicate awards and balance abuse
- **Accounting:** Reward obligations under policy
- **Offline:** Bounded approved redemption
- **Future acceptance AC-06-002:** Concurrent redemption bounded
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.
- **Accepted review clarification:** Offline redemption requires reserved bounded rights preventing cross-terminal double spend; otherwise require online authorization.

## REQ-06-003 — Marketing Campaigns

Historical module: 28. Proposed; not implemented.

- **Workspaces and workflow:** Audiences, templates, calendar, automation, experiments, attribution
- **Individual proposed authorities:** create; select audience; approve content; schedule; send; pause; cancel; review
- **Security:** Consent recheck and suppression
- **Accounting:** Recognized campaign expenses
- **Offline:** Draft local; send online
- **Future acceptance AC-06-003:** Opt-outs excluded
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-06-004 — Promotions & Discounts

Historical module: 29. Proposed; not implemented.

- **Workspaces and workflow:** Coupons, eligibility, stacking, schedules, margin simulation
- **Individual proposed authorities:** create; edit conditions; approve exception; publish; suspend; redeem; review
- **Security:** Server pricing and redemption concurrency
- **Accounting:** Discount and tax under policy
- **Offline:** Signed rules; restrict global limits
- **Future acceptance AC-06-004:** Unauthorized stacking rejected
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-06-005 — Gift Cards & Store Credit

Historical module: 30. Proposed; not implemented.

- **Workspaces and workflow:** Separate instruments, issuance, balance, redemption, expiry and history
- **Individual proposed authorities:** issue card; redeem; view balance; issue credit; approve adjustment; reverse; suspend
- **Security:** Protect identifiers and prevent double spend
- **Accounting:** Separate liability ledgers
- **Offline:** High-risk balance operations online
- **Future acceptance AC-06-005:** Concurrent redemption bounded
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## REQ-06-006 — Customer Feedback

Historical module: 31. Proposed; not implemented.

- **Workspaces and workflow:** Surveys, complaints, NPS, service recovery, resolution
- **Individual proposed authorities:** create survey; publish; view; assign; respond; approve compensation; close
- **Security:** Personal data and compensation controls
- **Accounting:** Feedback non-posting; approved compensation recognized
- **Offline:** Queue feedback; external response online
- **Future acceptance AC-06-006:** Compensation cannot bypass refund authority
- **Dependencies:** Volume 01, BR-FOUND-001–012 as applicable, Volumes 14–15 and future registries.
- **Open decisions:** Exact page, field, permission, integration and test contracts; industry variants, limits and applicable jurisdiction rules.

## Owner acceptance

Explicit baseline approval including eight review clarifications in ATOMS-002.4. No implementation approval or verification implied.
