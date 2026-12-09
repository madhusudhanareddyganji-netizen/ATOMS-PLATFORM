# Application Registry

Status: Proposed registry foundation; pending review. Implementation: Not started.

Four primary panels, public entry and twelve proposed packaging identities. Packaging identities are not separate authority domains or confirmed deployments. APP-BUSINESS may host OWNER and MANAGER; APP-POS is the Register identity. No job title grants access.

| ID | Name | Boundary | Source volume |
|---|---|---|---|
| APP-SUPER-ADMIN | Super Admin | Platform administration; scoped support only | 03 |
| APP-OWNER | Business Owner | Tenant administration | 04–08 |
| APP-MANAGER | Manager | Delegated operational scope | 09 |
| APP-EMPLOYEE | Employee / User | Explicit position and assignment scope | 10 |
| APP-PUBLIC | Public / Launch Studio | Public allowlist; verified onboarding | 02 |
| APP-BUSINESS | ATOMS Business | Owner/manager shared shell | 01 |
| APP-POS | ATOMS Register | Cashier and register scope | 01 |
| APP-WAITER | ATOMS Waiter | Assigned FOH operations | 01 |
| APP-KITCHEN | ATOMS Kitchen | Assigned BOH queues | 01 |
| APP-STOCK | ATOMS Stock | Assigned stock locations | 01 |
| APP-WORKFORCE | ATOMS Workforce | Self or delegated HR scope | 01 |
| APP-CUSTOMER | ATOMS Customer | Own customer records or public allowlist | 01 |
| APP-KIOSK | ATOMS Kiosk | Restricted device session | 01 |
| APP-DISPLAY | ATOMS Display | Read-only scoped display | 01 |
| APP-DELIVERY | ATOMS Delivery | Assigned deliveries | 01 |
| APP-PRODUCTION | ATOMS Production | Assigned production operations | 01 |
| APP-GLOBAL | ATOMS Global | Explicit multi-organization scope | 01 |

All apps enforce entitlement, explicit grants, deny precedence, scope, session/device constraints and applicable AI/offline policy. Public access requires explicit allowlisting. Customer and device identities cannot inherit staff access. Platform services API, worker and edge-agent are deployment candidates, not human panels. Partner/supplier portals remain pending scope review.

## Identity boundary refinement

Anonymous public allowlist is distinct from verified onboarding applicant, platform staff, tenant staff, customer and device sessions. No cross-subject inheritance. Partner access remains proposed; exact action subject policies require review before implementation.

## Business Owner identity boundary refinement

Anonymous public allowlist is distinct from verified onboarding applicant, platform staff, tenant staff, customer and device sessions. No cross-subject inheritance. Partner access remains proposed; exact action subject policies require review before implementation.

## Manager and Employee boundaries

Manager and employee shells use explicit scoped assignments and shared authorized domain services. Register, waiter, kitchen, stock and production surfaces do not confer additional grants.

## Universal POS and Industry Studio boundaries

APP-POS is the register shell; industry configuration is placed provisionally in APP-OWNER. Waiter, kitchen, kiosk and other operational shells reuse shared domain policies; exact cross-app placements pending. Industry templates never confer grants.

## Space Designer and Security boundaries

Space Designer and tenant access studio provisionally use APP-OWNER; platform security and AI governance provisionally use APP-SUPER-ADMIN. Tenant security counterparts and operational floor placements require explicit cross-app mapping. Platform staff have no implicit tenant access. AI disable hides controls and blocks API, jobs, automations and provider calls; contain running work, preserve authorized history and deterministic core.
