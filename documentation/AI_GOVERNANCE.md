# ATOMS AI Governance Architecture

Status: approved scope; proposed technical contracts, not implemented. Anchors: REQ-14-015–017, DB-D23, DB-10, API-08, SEC-01–16 and foundational optional-AI rule. AI-01–16 are section labels, not canonical permission IDs. All core business and mandatory security functions remain available without AI.

## AI-01 — Universal architecture

Use a server-side gateway as the sole authorized model invocation path, with provider adapters, policy evaluation, scoped retrieval, usage reservation, durable job state and output validation. Separate deterministic business services from probabilistic suggestions. Candidate capabilities include demand forecasting, inventory suggestions, sales analysis, workforce planning, marketing drafts and space design. Never make AI a prerequisite for checkout, accounting, payroll, access control, fraud rules or recovery. No direct database writes by models. Treat model outputs as untrusted data.

## AI-02 — Super Admin control center

Provide global enable/disable, emergency kill switch, provider/model allowlists, plan and license entitlement configuration, business overrides, module/feature controls, usage limits and scoped monitoring. Separate view, configure, approve, activate, disable and restore authorities. Require step-up and independent approval for sensitive activation or policy expansion; emergency disable must not wait for approval. Record policy version, actor, reason and effective time. Platform staff cannot inspect tenant prompts merely because they manage AI.

## AI-03 — Commercial entitlements

Version plan, subscription and perpetual-license AI entitlements separately from core software rights. Define allowed capabilities, model classes, quotas and billing terms; recurring provider costs are distinct from perpetual license. Expired or unavailable entitlement denies AI only; never disable mandatory security or core workflows on that basis. No silent paid upgrade or overage. Effective allowance is intersection of all applicable policies, not union.

## AI-04 — Business configuration

Authorized owners may opt in or disable AI by business, facility, concept and capability within platform limits. Default disabled until approved activation and data-processing review. Show effective policy, provider, data categories, limits and impact preview. Version changes and audit them. No tenant override of platform denial, residency or mandatory restrictions. Business disable blocks existing schedules and new work; reactivation does not automatically replay cancelled jobs.

## AI-05 — Module, feature and employee permissions

Map each capability to canonical feature, action, field and resource policies; missing mapping denies. Distinguish request, view result, share, export, approve and execute. Apply current position, assignment, facility, tenant and legal entity scope to input and output. AI cannot infer permissions from page visibility or grant itself authority. Delegated agent authority cannot exceed initiating actor or approved service scope. Revalidate at retrieval, execution, delivery and action commit; revoke stale access to artifacts.

## AI-06 — Provider and model management

Maintain approved provider/model versions, capability and risk classification, processing regions, retention/training terms, cost schedule, timeout and health policy. Use scoped vault credentials, never client-side keys. Provider fallback requires equivalent approved data handling, capability and cost limits; no automatic transfer to unapproved region or model. Evaluate quality and security before activation and on model change; pin versions where supported and detect drift. No provider availability guarantee.

## AI-07 — Secure execution gateway

Authenticate and resolve verified scope; check global, plan, business, capability, actor and data policy; reserve quota atomically; create durable job with policy epoch and idempotency reference. Recheck before retrieval, enqueue, dequeue, each provider dispatch, tool invocation and result release. Restrict egress to approved adapters; workers cannot bypass gateway. Use bounded input/output, timeouts, concurrency and retry budgets. Unknown provider outcomes reconcile usage before retry; do not blindly duplicate chargeable calls. Fail closed when policy state is unavailable. Persist terminal outcome and reconcile reservation.

## AI-08 — Privacy and tenant isolation

Minimize and redact inputs; exclude secrets, raw card data and unnecessary personal information. Classify sensitive fields and require explicit approved purpose, jurisdiction and processor terms. Default no training on tenant data; separate explicit lawful authorization for any future training program, never implied by feature activation. Scope prompts, embeddings, caches, artifacts, logs and backups by tenant and authorized resource; no cross-tenant retrieval. Apply retention, deletion, legal hold and residency to derived data and provider processing. Treat provider output as potentially sensitive; enforce disclosure policies again before delivery.

## AI-09 — Prompt injection and abuse protection

Treat retrieved documents, web content, user text, tool output and model responses as untrusted; separate instructions from data and never rely on prompt wording as a security boundary. Allowlist tools and typed arguments, validate output schemas and enforce independent server authorization. Block arbitrary code execution, unrestricted network access, credential disclosure and unapproved destinations. Limit recursion, tokens, tool calls and input size; quarantine unsafe attachments. Test direct and indirect injection, cross-tenant leakage, exfiltration and malicious output rendering. Do not expose hidden prompts or secrets as a debugging feature.

## AI-10 — Human approval and controlled actions

AI proposes; deterministic domain commands execute only with ordinary authorization, current resource version and required independent approval. Show proposed changes, source evidence, uncertainty, financial impact and alternatives before approval. Bind approval to exact payload hash, actor, scope, amount, version and expiry; changes invalidate approval. No autonomous payroll release, payout changes, privilege grants, posted journal edits or regulated professional decisions. Low-risk automation requires separately approved bounded policy; no bypass of SEC-06 or API-REF-09. Record execution and correction evidence.

## AI-11 — Usage metering and cost

Track scoped request IDs, model version, input/output usage, reserved and actual cost, currency and pricing version. Atomically reserve worst-case approved budget before dispatch; reconcile provider-reported usage and release unused reservation. Enforce platform, tenant, plan, capability and actor budgets, concurrency and rate limits. Unknown costs remain pending reconciliation; prevent double counting with stable references. Provide authorized usage dashboards and alerts; never silently exceed approved spend. Numerical quotas and pricing remain configuration decisions.

## AI-12 — Agents and automation

Use versioned workflow definitions with explicit triggers, allowed tools, data scope, maximum steps, duration, cost and approval checkpoints. Durable state distinguishes queued, running, awaiting approval, completed, failed, cancelled and uncertain external effects. Each step revalidates current policy; no inherited unrestricted worker identity. Prevent recursive spawning and uncontrolled retries. Pause schedules on disable; preserve evidence and reconcile external effects. No autonomous cross-tenant action or privilege escalation. Deterministic workflow alternatives remain available.

## AI-13 — Knowledge and retrieval

Ingest only authorized sources with provenance, classification, version, owner and retention metadata. Quarantine and validate files; index scoped chunks and embeddings with access filters before retrieval and recheck source permissions before output. Revocation and deletion invalidate derived indexes and caches; stale indexes fail closed for restricted sources. Cite source versions and distinguish retrieved facts from generated inference. No unrestricted global vector search; separate platform public knowledge from tenant knowledge. Rebuild indexes from authorized sources, not as authoritative financial records.

## AI-14 — Monitoring and audit

Record request/job ID, actor, tenant, capability, policy epoch, model/provider version, source references, usage, decision, approval and outcome with minimal sensitive content. Raw prompts and outputs are not default logs; restricted diagnostic capture requires explicit purpose and retention. Monitor quality, hallucination, injection attempts, policy denials, latency, cost and drift. Provide human feedback and correction workflows; never silently train on feedback. Evaluate representative industry/language cases and accessibility. Deterministic security monitoring continues without AI.

## AI-15 — Kill switch and containment

Global and scoped disable increments authoritative policy epoch, denies new requests and dispatches, pauses schedules, cancels queued jobs and signals running jobs. Gateway checks epoch at dispatch and output release; coordinate dispatch fencing with policy updates and record in-flight races. Revoke scoped provider access where feasible, request cancellation and suppress late results; already transmitted data or provider computation cannot be guaranteed recalled. Reconcile incurred costs and external effects, preserve audit evidence and prevent automatic replay. Restore requires authorized review and fresh policy validation. Define measured containment latency and failure drills in ATOMS-008; no instantaneous distributed guarantee.

## AI-16 — AI-disabled parity and acceptance

Hide disabled AI controls across all clients; deny direct API calls, background jobs, provider dispatch and AI automation server-side. Cached UI cannot grant access. Preserve manual POS, inventory, accounting, HR, reports, integrations, deterministic fraud/security and recovery flows; no provider dependency on core startup or transaction commit. Test disabled global/plan/business/feature/actor scopes, stale clients, queued and running work, provider outage and policy-store failure. Proposed AI-AC-01–16 evidence categories correspond to architecture isolation, platform control, entitlement, business config, permissions, provider policy, gateway fencing, privacy, injection, approvals, quota concurrency, agent bounds, retrieval revocation, audit, containment and non-AI parity. Exact REQ/FEAT/PERM/field mappings, model evaluations, numerical targets and runtime evidence remain pending. All four CP004 obligations remain open.

## Approved security refinements carried forward

SEC-REF-01–12 are approved for ATOMS-006.FINAL: adaptive authentication; trusted device quarantine; security operations dashboard; suspicious access and escalation detection; scoped emergency containment; data loss prevention; independently protected audit integrity; continuous vulnerability management; SAML/OIDC SSO and SCIM; periodic access review; ransomware-resistant backups and isolated recovery; versioned security policy and impact preview. ATOMS-006.2 preserved SECURITY_ARCHITECTURE.md unchanged before 006.FINAL consolidation. AI-specific controls do not replace deterministic security requirements. No runtime code, provider connection, credentials, infrastructure or tests are created by this documentation assignment.

## Approved refinements — ATOMS-006.FINAL

- AI-REF-01 — Capability registry: Version capability, owner, risk, allowed data, tools and canonical permissions; missing mapping denies.
- AI-REF-02 — Prompt templates: Version and review templates; separate draft and activation; never treat prompt text as authorization.
- AI-REF-03 — Evaluation sandbox: Isolate test identities, data and budgets; assess security, quality and regressions before model activation.
- AI-REF-04 — Evidence and uncertainty: Show authorized source references, uncertainty and explanation; distinguish generated inference from verified facts.
- AI-REF-05 — Knowledge management: Scope sources, owners, retention and deletion to tenant and resource; invalidate derived indexes on revocation.
- AI-REF-06 — Content publishing: Separate draft, review, approval and publish; validate destination, rights and content; no automatic publication without approved policy.
- AI-REF-07 — Forecast monitoring: Compare versioned predictions against actual outcomes by period and scope; record error and drift without rewriting history.
- AI-REF-08 — Budget allocation: Enforce atomic hierarchical department, facility and actor reservations within tenant and platform caps; reconcile unknown usage.
- AI-REF-09 — Provider routing: Use approved adapter contracts and equivalent privacy, residency, risk and cost policy for failover; deny unapproved fallback.
- AI-REF-10 — Automation simulation: Preview exact proposed actions, scope, cost and effects without production mutations; revalidate on execution.
- AI-REF-11 — Artifact classification: Classify generated artifacts and enforce view, share, export and retention independently; revoke stale access.
- AI-REF-12 — Incident investigation: Preserve scoped evidence, verify containment and late-result suppression; rollback only to policy satisfying current mandatory restrictions.

## Shared architecture contracts — ATOMS-006.FINAL

Mandatory security restrictions prevail over AI entitlement and offline eligibility. All channels use canonical action, field and resource policies; missing mapping denies. Current policy and historical offline grant evidence are distinct; revoked events enter restricted reconciliation rather than silent deletion. AI gateway and device enrollment epochs fence new work; disconnected revocation and already-dispatched provider calls have bounded but nonzero exposure. Neither AI nor edge services may directly write authoritative domain records. Preserve exact monetary values, scoped idempotency, immutable source evidence and independent approvals; reconcile uncertain external effects before retry. Recovery-only access cannot grant new business operations. Audit, privacy, key lifecycle and tenant isolation apply to derived artifacts, local queues and backups. Deterministic security and eligible core operations remain independent of AI.

Acceptance boundary: 48 existing evidence categories are proposed, not executed. Cross-channel policy mapping, jurisdiction/provider/hardware validation, numerical limits, containment latency, recovery targets and semantic dependency verification remain pending. ATOMS-007 extends connector contracts; ATOMS-008 reconciles governance gates and measurable acceptance. CP004-OBL-01–04 remain open. No runtime implementation or certification is implied.
