# ATOMS Essence — design system and workspace contracts

Status: Proposed for review; documentation only. Concept 05 is the approved visual direction. Numeric tokens below are proposed, not measured accessibility or performance results.

## ESS-01 — Tokens and brand
Graphite navigation, spacious content, restrained orange accent, clear hierarchy and matching light/dark layouts. Preserve approved logo proportions; use supplied brand assets, not recreated marks. Semantic tokens must be independent of brand accent.

| Token | Light | Dark |
|---|---|---|
| canvas | #F5F6F8 | #17191E |
| surface | #FFFFFF | #22252C |
| elevated | #FFFFFF | #2B3039 |
| text | #20242B | #F5F6F8 |
| muted text | #586273 | #B8C0CC |
| border | #D5DAE1 | #444B57 |
| sidebar | #22252C | #22252C |
| accent decorative | #F97316 | #F97316 |
| action background | #C2410C | #FDBA74 |
| action foreground | #FFFFFF | #20242B |
| danger text | #B91C1C | #FCA5A5 |
| success text | #166534 | #86EFAC |
| warning text | #92400E | #FDE68A |
| focus | #1D4ED8 | #93C5FD |

Typography: system sans with Arabic-capable fallback; proposed body 14–16px, labels 12–14px, headings 20/24/32px, tabular numbers for financial values. Use relative units and user zoom. Spacing 4/8/12/16/24/32/48px; radii 4/8/12/16px; restrained elevation. Touch targets default 44px minimum; dense desktop controls must still meet applicable accessibility requirements. Theme choices system/light/dark; one-click accent presets and validated custom colors. Derive accessible foreground/background pairs, reject unsafe combinations or substitute safe tokens; never recolor danger/success solely to match brand. Persist preference per authorized user, isolate tenant/device caches, no secrets in theme settings.

## ESS-02 — Components and states
| ID | Component family | Contract |
|---|---|---|
| UI-001 | Shell/navigation | Role and entitlement filtered; stable page IDs, breadcrumbs, keyboard navigation, no unauthorized counts |
| UI-002 | Buttons/action menus | Distinct primary/secondary/destructive; explicit action authority; pending prevents duplicate submit |
| UI-003 | Inputs/select/date/money | Label, help, error, locale display; server validation; exact money, no floating point calculation |
| UI-004 | Tables/list/grid | Server-scoped pagination/filter/sort; column permissions; export independently authorized |
| UI-005 | KPI/chart | Metric definition, time range, currency, freshness, accessible data alternative; no fabricated values |
| UI-006 | Dialog/drawer/split pane | Focus trap and restoration, escape where safe, unsaved warning; no hidden authorization bypass |
| UI-007 | Approval/override | Request/approve/reject/execute distinct; reason, limits, step-up, no self-approval where prohibited |
| UI-008 | Status/notification | Text plus icon, no color-only meaning; sanitized messages; accessible live announcements |
| UI-009 | File/import | Preview, mapping, validation, quarantine and scoped access; no raw unsafe HTML |
| UI-010 | Search/command palette | Authorized results only, scoped suggestions, no existence leak |
| UI-011 | Transaction/tender | Separate order/payment/fulfillment states, idempotency, timeout reconciliation, authorized reversal |
| UI-012 | Space/resource canvas | Stable resource IDs, accessible list alternative, live status, versioned layout, protect active orders |
| UI-013 | Offline/device | Freshness, queued/synced/rejected/conflict states; device and actor isolation; no false success |
| UI-014 | AI assist | Optional, entitlement checked server-side, human review, provenance; hidden when disabled |
| UI-015 | Field access | Masking, reveal/edit/print/export/share separate; never return unauthorized values to client |
| UI-016 | Empty/error/loading | Skeleton without sensitive data, actionable errors, retry only safe operations, distinguish forbidden from empty |
| UI-017 | Timeline/audit | Scoped immutable evidence, redacted details, explicit timestamps and actor attribution |
| UI-018 | Receipt/print | Preview and print authority, reprint distinct, locale/currency, no secrets or hidden fields |

Every component defines default, hover, focus-visible, disabled, pending, success, validation error, unavailable, offline and restricted states where applicable. Disabled is not a security boundary. Use server-authorized action contracts; deny by default. No client-side sensitive payload masking as sole protection. Motion proposed 120–220ms, no blocking checkout transitions; reduced-motion mode removes nonessential animation. Never animate critical status into invisibility.

## ESS-03 — Responsive application architecture
Proposed breakpoints 600/900/1200/1600 CSS px; use content-driven container adaptation. Desktop graphite sidebar 248px expanded/72px collapsed, top context bar, main content and optional detail pane. Tablet collapses navigation and supports split pane where space permits. Mobile uses scoped navigation and stacked detail views; avoid hiding required transaction controls. Kiosk and display use dedicated full-screen layouts, no privileged navigation. RTL mirrors logical layout and directional icons, not numerals or brand marks; test mixed Arabic/English text, currency and dates. Preserve focus and authorized context when resizing or switching themes.

| Workspace family | Layout and interaction |
|---|---|
| Super Admin | Platform context, tenant directory, plan/license controls, approval and security evidence; explicit tenant support scope |
| Business Owner | Organization/facility switcher, dashboard, module navigation, reports and settings; revalidate context on switch |
| Manager | Shift command center, scoped alerts, approvals, live operations and handover |
| Employee | Assigned tasks, self-service, role-specific actions; no inherited owner access |
| Public/Launch | Accessible landing, trial and onboarding wizard, isolated demo; no privileged navigation |
| POS register | Product search/grid, cart, totals and tender; persistent offline and device state, transaction-specific controls |
| Waiter | Live floor, table selection, order split view, item actions, guest count/value/duration; separate split order/bill permissions |
| Kitchen/production | Station queues, timers, dietary warnings, quality and handoff; no unnecessary customer details |
| Stock/workforce | Scan-first or shift-first workspace, scoped tasks, exceptions and approvals |
| Customer/kiosk/display | Minimal data exposure, session reset, accessible checkout, no staff controls |
| Delivery/global | Assigned route or scoped global overview, minimum necessary data; no implied cross-tenant access |

## ESS-04 — Page composition and acceptance
For every registry page retain stable ID, application/module context, purpose, allowed actions, field policy, data scope, responsive composition, empty/error/offline states, AI-disabled alternative and acceptance references. Exact feature placement and shared permission equivalence remain open; no generated navigation grants. UI review must include keyboard/focus, screen reader, contrast (WCAG 2.2 AA target), 200% zoom/reflow, RTL, touch, denied action, tenant switching, stale/offline state, AI disabled and financial display. Verify with actual implementation later; no compliance claim. Use synthetic demo data only. No production application code in this package.

## ESS-05 — Approved refinements
- ESS-REF-01: Save dashboard widget arrangements per user and scoped workspace; revalidate widget, metric and field access on every load and context change. Remove inaccessible widgets without exposing their data or counts. Provide keyboard rearrangement and reset.
- ESS-REF-02: Comfortable and compact density share semantic tokens; preserve focus, readable labels, zoom, touch targets and required controls. Persist preferences without changing permissions.
- ESS-REF-03: Contextual POS shortcuts have discoverable help, remapping and conflict checks; do not intercept assistive technology or typing. Destructive and financial actions retain confirmation, authority and idempotency checks.
- ESS-REF-04: Show online, offline, queued, syncing, synced, rejected and conflict states with text and icons, freshness and actionable recovery. Never equate local acceptance with server settlement; retain durable unsynced events.
- ESS-REF-05: Shared terminals support explicit lock, inactivity lock and employee switching with reauthentication, scoped cache isolation, revocation checks and safe handover of drafts. Do not discard unsynced events or transfer actor authority.
- ESS-REF-06: Version theme tokens, validate custom accent contrast against each surface and interaction state, preserve semantic status colors, support preview and reset. Reject unsafe colors or substitute accessible pairs; no arbitrary CSS injection.

## ESS-06 — Design acceptance evidence
For each page record existing page ID, workspace and component IDs, action and field candidates, context, state matrix, keyboard and screen-reader behavior, RTL and zoom, offline and AI-disabled alternatives, and acceptance reference. Test allowed and denied actions, stale grants, cross-tenant switching, masked data in exports and search, and recovery of interrupted operations. Validate actual contrast and responsive behavior in implementation; numeric tokens are proposals. No semantic mapping or runtime acceptance is closed by this document.
