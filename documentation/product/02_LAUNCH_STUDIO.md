# Volume 02 — ATOMS Launch Studio

**Version:** 1.0 Draft | **Assignment:** ATOMS-002.2 | **Status:** Accepted at specification baseline level; derived details remain proposed | **Implementation:** Not started

Source: approved Volume 01, foundational business rules, prior conceptual planning. Detailed page labels and acceptance scenarios below are proposed; canonical page and permission IDs remain pending registries.

## Common requirements

Every listed workspace requires explicit page, action, field, data-scope and conditional permissions, server-side deny-by-default enforcement, audit, validation and accessible Essence light/dark UI. Mutations require authorized scope, concurrency protection and idempotency where applicable. AI is optional; disabled AI hides controls and blocks API, queue and provider calls. Integrations use scoped credentials and explicit source ownership. Administrative and onboarding mutations are online-only by default; any offline exception requires later approved policy. Financial events post only under approved double-entry recognition rules. No prices, quotas, legal compliance claims or partner commitments are established here.

## REQ-02-001 — LS-01 Public website

- **Proposed workspaces:** Industry landing pages, pricing comparison, demo selector, accessibility, localized content, contact and registration.
- **Workflow and data:** Publish versioned content; show only approved prices and terms; distinguish demo from live.
- **Proposed feature authorities:** edit localized content; approve pricing; publish content; withdraw publication; submit registration. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Anonymous visitors cannot enumerate tenants; rate-limit forms and validate redirects.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-001:** Unpublished pricing never appears publicly. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-002 — LS-02 Business DNA

- **Proposed workspaces:** Questionnaire, industry selection, legal entities, brands, concepts, facilities, departments, positions, review.
- **Workflow and data:** Save draft and resume; validate typed effective-dated relationships; allow shared facilities and multiple concepts; preserve legal ownership.
- **Proposed feature authorities:** resume own questionnaire; edit organization draft; validate relationships; approve owner setup. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Verify identity and business ownership through approved evidence; bind first-owner invitation to verified identity, single-use expiry and tenant; require MFA enrollment before privileged activation; prevent duplicate tenant and replay; verified owner controls draft; no role grants from job title.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-002:** Invalid cycles and cross-tenant links rejected. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-003 — LS-03 Workspace generator

- **Proposed workspaces:** Template preview, module selection, role preview, theme, activation summary.
- **Workflow and data:** Generate versioned configuration from approved industry templates; preview diff; apply idempotently; preserve user changes.
- **Proposed feature authorities:** preview template; select modules; preview permissions; approve configuration; apply template; review changes. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Intersect entitlements and explicit permissions; no automatic elevated grants.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-003:** Retry creates no duplicate facilities or roles. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-004 — LS-04 ATOMS Migrate

- **Proposed workspaces:** Upload, staging, mapping, extraction, validation, duplicate review, reconciliation, approval, import history.
- **Workflow and data:** Accept Excel, CSV, PDF, supported legacy exports and authorized read-only legacy database extracts or connectors; preserve source snapshots and mapping versions; never write to the source database by default; quarantine files; parse without macros; map units currencies tax and IDs; reconcile opening balances separately from historical transactions; batch rollback via controlled correction. Rehearse recovery before live import; reconcile record counts, stock, balances and rejected rows; posted journals require authorized reversals, not deletion.
- **Proposed feature authorities:** upload files; view masked staging; map fields; resolve duplicates; approve import; execute import; reconcile; authorize correction. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Scan uploads, bound size and parsing, encrypt staging, mask sensitive fields, require scoped approval; AI extraction optional and reviewed.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-004:** Invalid rows isolated; totals reconcile; no duplicate posting on retry. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-005 — LS-05 ATOMS Bridge

- **Proposed workspaces:** Connector setup, credentials, source mapping, sync preview, conflicts, cutover and monitoring.
- **Workflow and data:** Use scoped API credentials, source-of-truth per dataset, incremental cursor, idempotency, shadow sync, pilot and approved cutover; reconcile and retain recovery path.
- **Proposed feature authorities:** configure connector; rotate credentials; map datasets; run shadow sync; resolve conflicts; approve cutover; pause sync. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Secrets in vault; signed webhooks, replay defense, tenant-scoped jobs; no unrestricted writes.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-005:** Replay and out-of-order events do not duplicate records; failed cutover retains recovery path. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-006 — LS-06 Demo and trial

- **Proposed workspaces:** Demo selector, sandbox, trial signup, expiry and conversion.
- **Workflow and data:** Synthetic demo data; verified trial provisioning; configurable duration and limits; explicit conversion and retention policy.
- **Proposed feature authorities:** start demo; request trial; verify identity; provision trial; extend trial; approve conversion; expire trial. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Separate demo test live identities, data, payments and messaging; abuse controls.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-006:** Demo cannot send real payments or messages; trial expiry preserves records per policy. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-007 — LS-07 Commercial activation

- **Proposed workspaces:** Plan comparison, quotation, checkout, license activation, entitlement summary.
- **Workflow and data:** Support subscription annual monthly perpetual and enterprise directions; show approved terms only; activate on verified commercial event; distinguish recurring services.
- **Proposed feature authorities:** view plans; request quote; accept terms; initiate checkout; verify commercial event; activate license. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Server-side entitlement checks; payment webhook verification; no client activation.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-007:** Duplicate payment event cannot grant duplicate license. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-008 — LS-08 ATOMS Academy

- **Proposed workspaces:** Guided checklist, tutorials, help search, training progress.
- **Workflow and data:** Industry and role-specific training; track completion; accessible non-AI help; optional AI assistance.
- **Proposed feature authorities:** view lessons; edit training content; publish lessons; view own progress; review scoped team progress. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Training does not grant permissions; redact support content.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-008:** AI disabled leaves training usable. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-009 — LS-09 Enterprise and partner onboarding

- **Proposed workspaces:** Discovery, proposal, implementation milestones, delegated partner workspace, handover.
- **Workflow and data:** Scoped invitations, approval milestones, migration rehearsal, acceptance and revocation; partner portal proposed.
- **Proposed feature authorities:** invite partner; approve delegated scope; review milestones; approve migration; accept handover; revoke access. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Time-limited delegated access, tenant consent, audit, separation of duties.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-009:** Expired partner cannot access tenant; owner retains control. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## REQ-02-010 — LS-10 Launch intelligence

- **Proposed workspaces:** Funnel, onboarding progress, validation failures, activation metrics, feedback.
- **Workflow and data:** Aggregate stage events; define denominators and freshness; optional AI recommendations; consent-aware analytics.
- **Proposed feature authorities:** view funnel; drill down scoped metrics; configure metrics; export aggregate reports; review recommendations. Each action requires separate authorization, applicable field masking, resource scope and separation of duties; no implicit grants. Canonical permission IDs pending registry.
- **Security:** Minimize personal data; scoped reports and export; no cross-tenant raw data.
- **Source / dependencies:** Volume 01; BR-FOUND-003, 004, 005, 006, 007, 008, 009, 010, 011, 012 as applicable; future page, feature and permission registries; Volume 14 and technical acceptance.
- **Future acceptance AC-02-010:** Metrics exclude demo/live mixing and unauthorized records. Verify positive and negative authorization, tenant isolation, invalid input, audit and failure recovery where applicable.
- **Status:** Proposed; not implemented or tested.

## Open decisions

Exact page IDs, action vocabulary, approval thresholds, retention, localization, commercial terms, provider selection, compatibility, infrastructure and test fixtures remain pending. Detailed page-by-page UI and field contracts will be expanded in the registries. No production release is authorized by this draft.

## Owner acceptance

Explicit baseline approval following ATOMS-002.2-FINAL; no implementation approval or verification implied.
