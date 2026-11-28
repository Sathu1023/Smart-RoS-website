# Premium Multi-Restaurant SaaS Platform — Product & Technical Plan

**Version:** 1.0  
**Date:** 28 November 2026  
**Status:** Planning specification

## 1. Product vision

Create a premium, multi-restaurant SaaS platform. Restaurants register, submit details for review, receive approval, activate a subscription or admin-granted access, configure their restaurant and menu, control food availability, and generate a public QR code. Customers scan the QR without signing in, browse the public menu, and place guest orders if online ordering is enabled.

**Roles:** Super Admin, Restaurant Owner, Restaurant Staff (permission-limited), Public Customer (guest).

**Core rule:** Each restaurant's data is tenant-isolated. Public menu pages must never expose private dashboard or administrative information.

## 2. End-to-end flow

1. Restaurant owner registers and submits restaurant details.
2. Application status is Pending Review.
3. Super Admin approves, rejects, or requests changes.
4. Restaurant activates an allowed subscription/access plan.
5. Owner configures profile, branches, categories, food, prices, operating hours and availability.
6. System creates a public URL and QR code.
7. Owner downloads, prints or shares the QR.
8. Customer scans QR and opens the restaurant page without login.
9. Customer selects food and add-ons, then checks out as a guest.
10. Backend revalidates restaurant, branch, subscription policy, current prices, availability, order type, delivery rules and duplicate requests.
11. Restaurant receives the order and updates its status. Customer can track status using a secure tracking token.

Registration alone must not make a restaurant publicly orderable. Public visibility and order acceptance depend on approval and configured access policy.

## 3. Roles and permissions

### Super Admin
- Platform dashboard, restaurant application review, approval/rejection/request changes, suspension/reactivation.
- View restaurant profiles, branches, menus, orders and states according to admin policy.
- Create/edit/disable plans, assign/extend/suspend subscriptions and set entitlements.
- Platform reports, payments, settings, support and audit logs.
- Admin impersonation (if ever implemented) must be explicit, restricted, time-limited and audited.

### Restaurant Owner
- Manage only restaurants they own or have explicit access to.
- Edit restaurant profile, logo, cover, contact and location.
- Manage branches (plan-dependent), categories, food, prices, images, variants, add-ons and availability.
- Manage QR, orders, staff, reports and subscription within their permissions.

### Staff
Suggested roles: Manager, Cashier, Kitchen Staff, Order Handler. Permissions must be configurable and enforced by the backend. Staff should not default to subscription, owner-account, ownership-transfer or platform settings access.

### Public Customer
- View public restaurant information, menu, availability and prices.
- Cart, guest checkout, order confirmation and secure tracking.
- No access to private orders, customer records, reports, staff or dashboards.

## 4. Restaurant registration and approval

### Registration fields
**Account:** owner name, email, phone, password, terms/privacy consent.  
**Restaurant:** name, unique public slug, description, logo, cover image, cuisine/category, contact phone, optional WhatsApp/email.  
**Location:** address, city, district, optional coordinates.  
**Business setup:** opening hours, operating days, dine-in/pickup/delivery toggles.

### Application statuses
- PENDING
- APPROVED
- REJECTED
- SUSPENDED
- NEEDS_CHANGES

Store reviewer, timestamp, reason and history. Rejected/request-changes applications should be editable and resubmittable according to policy.

Registration safeguards: normalized unique email, slug uniqueness, server validation, upload checks, rate limits, anti-bot protection, private registration data, email verification (recommended).

## 5. Subscription / SaaS model

Possible plans: Free/Trial, Basic, Pro, Business. Prices are TBD and must be configurable.

Plan entitlements may include: price/billing period, trial duration, menu item limit, branch limit, staff limit, feature flags, storage limits, order limits if needed, grace period.

Subscription states: TRIAL, ACTIVE, PENDING_PAYMENT, EXPIRED, CANCELLED, SUSPENDED.

Admin controls: create/edit/disable plans, assign/extend/change/suspend subscriptions, view payment history, configure grace periods and manually override access with audit logs.

**Expiry policy recommendation:** owner can still log in and access historical data. New order acceptance is disabled when access policy requires. Use a clear grace period. Prefer menu visibility to remain available for a short grace period while ordering is disabled, then apply a clearly defined visibility policy. Backend—not frontend—enforces plan entitlements.

## 6. Public QR and restaurant URL

Each restaurant (and each branch when enabled) has a public URL, for example: `https://platform.example/r/valai-yilai`.

Owner QR tools: URL, preview, copy link, PNG download, optional SVG, print-ready layout, share link, aggregate scan analytics.

Public page: logo/cover, restaurant name/description/address/contact, opening hours and state, categories, food images/descriptions/prices, available/sold-out/hidden states, search (optional), cart/checkout, notices.

QR safeguards:
- QR contains only a public URL—never owner email/phone, PIN, internal IDs, secrets or admin tokens.
- Use a stable public slug or non-sensitive public identifier; do not expose sequential database IDs.
- Slug changes should preserve old printed QR links through redirects/aliases where possible.
- Branch QR must open the correct branch and route orders to it.
- Public QR never opens admin screens.
- Public endpoints are rate-limited and only return public fields.
- If QR revocation/regeneration changes the URL, warn owners that old printed codes may stop working.

## 7. Food and menu availability

### Item states
- AVAILABLE: orderable now.
- UNAVAILABLE / SOLD_OUT: visible as sold out, ordering disabled.
- HIDDEN: omitted from public menu.
- SCHEDULED: available only in configured time/day/date windows.

Controls: single-item toggle, bulk toggle, mark all available/unavailable, category controls (carefully define precedence), temporary sold-out, scheduled availability, optional auto-reset, variants/add-ons availability, prep time.

Public behavior: available items can be added to cart; sold-out items show a badge and cannot be added; hidden items are not public; scheduled items follow schedule policy.

At checkout/order creation the server must recheck restaurant/branch state, approval, subscription eligibility, operating hours, order mode, item ownership, current availability, variants/add-ons, price/discount, quantity limits and delivery area/fee. Never trust client-sent prices, totals, discounts or availability.

## 8. Restaurant open/closed/busy

States: OPEN, CLOSED, BUSY, TEMPORARILY_CLOSED, SUSPENDED.
Controls: manual open/close, temporary closure, busy mode, pause orders, weekday hours, holidays, auto-open/close, estimated prep time and optional active-order cap.
Menu can remain viewable while closed, but checkout/order submission is disabled with a clear message and next opening time if known. Busy mode behavior (accept orders with longer prep time or pause) must be configurable. Use the restaurant's timezone, not server timezone.

## 9. Menu management

Categories: create/edit/delete, name/description/image, display order, active/hidden, optional schedule.
Food fields: name, description, image(s), category, base/discount price, availability, display order, prep time, featured flag, dietary labels, spicy level, allergen information, portion/size, variants, add-ons and customization instructions.
Price updates apply to new orders only. Existing orders retain item name, price, quantity, add-ons, discounts and totals as snapshots. Deleting menu records must not erase historical order details.

## 10. Customer ordering (recommended guest checkout)

Flow: scan QR → public page → browse → select item/variant/add-ons → quantity/instructions → cart → review → choose order type → enter minimum customer details → submit → confirmation/tracking.

Order types: Dine-in, Pickup, Delivery—each controlled by restaurant settings and plan.
- Dine-in: table number or table QR; optional name/phone.
- Pickup: name, contact and pickup estimate if supported.
- Delivery: name, phone, address, delivery zone, fee and instructions. Do not show delivery unless configured.

First release recommendation: no customer account required. Collect only necessary data, explain usage, protect contact details and define retention/deletion rules.

## 11. Orders

Order statuses: PENDING, ACCEPTED, PREPARING, READY, COMPLETED, REJECTED, CANCELLED.  
Payment statuses are separate: UNPAID, PENDING, PAID, FAILED, REFUNDED, optionally PARTIALLY_REFUNDED.

Typical transition: PENDING → ACCEPTED → PREPARING → READY → COMPLETED. Alternate rejection/cancellation only where allowed. Backend rejects invalid transitions. Record actor, old/new state, timestamp and reason.

Dashboard: new-order alert, accept/reject with reason, prep estimate, order details, print, search/filter, status updates, history.
Persist order first; notifications are separate jobs. Notification failure must not lose an order.

## 12. Branches

Multi-branch is plan-controlled. Branch data: name, address, contact, location, hours, active state, menu/overrides, availability, orders, staff and QR.
Recommendation: single branch gets one QR; multi-branch gets branch-specific QR. QR resolves to correct branch and order destination. Availability should be branch-specific if stock/operations differ.

## 13. Reports and analytics

**Super Admin:** registrations, approvals, restaurant states, subscription states, plan distribution, revenue, payment status, growth, platform order trends, performance.  
**Restaurant:** orders/sales today/week/month, average order value, completed/cancelled/rejected, top and low-performing foods, category sales, peak hours, optional availability history.

Reporting rules: rejected/cancelled orders are not completed sales; payment-pending is not paid revenue; refunds reduce net paid revenue; completed unpaid orders are separate; use snapshots and consistent timezone/date boundaries.

## 14. Notifications

Restaurant: new order, cancellation, payment events, subscription expiry, approval/rejection, suspension, optional staff/availability events.  
Super Admin: new application, subscription/payment events, expiry, support/abuse and platform errors.
MVP: in-dashboard realtime notifications and optional sound. Later: web/mobile push, email and approved WhatsApp integration. Implement retry/deduplication. Notification failure must never duplicate an order.

## 15. Security and loopholes

| Risk | Mitigation |
|---|---|
| Restaurant A accesses B | Tenant scoping and backend authorization on every request |
| ID changed in URL | Validate membership, ownership and branch access server-side |
| Fake price/discount | Calculate totals from database values |
| Sold-out item ordered | Checkout/order-time availability validation |
| Duplicate order | Idempotency key and duplicate-submit protection |
| QR manipulation | Canonical URL/slug validation; no secrets in QR |
| Admin account takeover | Strong auth, MFA option, rate limiting and secure recovery |
| Staff over-permission | Role/permission matrix enforced server-side |
| Subscription bypass | Backend entitlement checks |
| Suspended restaurant orders | Central order-eligibility guard |
| Malicious upload | MIME/type/size validation, safe storage and processing |
| Spam orders | Rate limiting, abuse detection, optional verification |
| Historical order changes | Snapshots and restricted mutation |
| Guessable tracking link | High-entropy tracking token; never sequential IDs |
| API abuse | Rate limits, validation, monitoring |
| SQL injection | Parameterized queries/ORM and validation |
| XSS | Output encoding and safe content handling |
| CSRF | Appropriate protection for cookie-authenticated writes |
| Sensitive logs | Redaction; never log secrets or full payment credentials |
| Webhook replay | Signature verification and idempotent processing |
| Concurrent status changes | Transactions/locking or optimistic version checks |
| QR breaks after slug change | Alias/redirect policy |
| Storage abuse | Upload limits, access rules, cleanup and monitoring |

Every backend request validates authenticated identity, role, restaurant membership, branch access, resource ownership, permission, plan entitlement and input. Frontend route protection is not security. Audit sensitive owner/admin/staff actions.

## 16. Suggested database tables

- `users` — login identities.
- `restaurants` — profile, approval and public state.
- `restaurant_members` — owner/staff membership and roles.
- `branches` — branch configuration.
- `subscription_plans` — plan definitions/limits.
- `subscriptions` — subscription state and dates.
- `payments` — payment references/status.
- `categories` — menu categories.
- `food_items` — menu items, price and state.
- `food_images` — image metadata/storage references.
- `food_variants`, `food_addons` — options/add-ons.
- `availability_schedules` — scheduled food availability.
- `restaurant_hours`, `restaurant_holidays` — operating hours and special days.
- `qr_codes` — QR metadata and branch link.
- `customers` — customer records if retained.
- `orders` — order header and totals snapshot.
- `order_items`, `order_item_addons` — line snapshots.
- `order_status_history` — status audit trail.
- `notifications` — notification records.
- `staff_permissions` — optional permission overrides.
- `audit_logs` — sensitive action logs.
- Optional later: `reviews`, `coupons`.

Order item snapshots should preserve item name, quantity, unit price, add-ons, add-on prices, discount, subtotal, instructions and variant label. Preserve order history even if menu items are deleted. Define customer data retention/anonymization.

## 17. Technology proposal (confirm before implementation)

- Frontend: React + TypeScript.
- UI: Tailwind CSS or consistent component library.
- Backend: Node.js with Express or NestJS.
- API: REST.
- Database: PostgreSQL.
- ORM: Prisma.
- Auth: secure session/cookie or carefully implemented token strategy.
- QR: QR library producing PNG/SVG.
- Images: cloud object storage.
- Realtime: Socket.IO or managed realtime.
- Payments: Sri Lanka-compatible gateway after requirements/pricing are confirmed.
- Hosting: managed cloud.
- Monitoring: logs, error tracking and uptime checks.

Logical apps: Super Admin, Restaurant Dashboard, Public Restaurant Website. They can share a codebase/monorepo but require separate layouts, route namespaces and permission boundaries. Keep business logic in backend services.

## 18. API outline (examples only)

**Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`, forgot/reset password.  
**Admin**: `GET /api/admin/restaurants`, `GET /api/admin/restaurants/:id`, approve/reject/suspend/activate actions, subscriptions and reports.  
**Restaurant**: dashboard/profile/branches endpoints.  
**Menu**: category/item CRUD; item availability and bulk availability endpoints.  
**Public**: restaurant, menu, categories and availability endpoints by public slug.  
**Orders**: public order creation; secure tracking; restaurant order list; accept/reject/status endpoints.  
**Subscription**: plans, current subscription, checkout, renewal, history.

All endpoints need validation, authorization, tenant scoping and rate limits. Public endpoints must return only public fields.

## 19. Screen inventory

**Public:** restaurant page, categories, food details, search/filter, sold-out/hidden states, cart, checkout, confirmation, tracking, closed/unavailable states.  
**Owner:** login, registration, status, dashboard, profile, branches, category/food/availability, QR, orders/history, staff, reports, subscription/billing, notifications, settings.  
**Super Admin:** login, overview, applications, approvals, active/rejected/suspended restaurants, details, owners/members, plans, subscriptions, payments, reports, settings, audit logs, support.

## 20. Edge cases to test

**Registration:** duplicate email/slug, pending, rejection/resubmission, owner removal, suspension, disabled branch.  
**Food:** sold out at checkout, price changed while cart open, food deleted but order references it, category deletion, image failure, invalid price, unavailable add-on, scheduled item outside window, partial bulk update.  
**Orders:** double-click, client retry after timeout, notification failure, restaurant timeout/rejection, cancellation, closure after order, simultaneous staff updates, invalid status jump, payment/order mismatch.  
**Subscription:** pending/failed payment, expiry/renewal/change/cancel, admin extension, duplicate webhook, suspension.  
**QR:** slug change, old printed code, wrong branch, unavailable page, suspension/expiry policy, scan abuse.

## 21. UI direction

Premium, modern, minimal, mobile-first, fast, accessible and food-focused. Avoid clutter and unnecessary animation.

**Public site:** branded cover, logo, open/closed status, category chips, food cards, clear prices, availability badges, sticky mobile cart and simple checkout.  
**Owner:** sidebar, overview, live order cards, quick availability toggles, menu tools, sales chart, responsive mobile layout.  
**Super Admin:** analytics, approval queue, search/filter, subscription/payment status, confirmed actions and audit visibility.

## 22. Development phases

**Phase 1 — Foundation:** repository/environment, database, authentication, roles, tenant isolation, registration and admin review.  
**Phase 2 — Restaurant:** owner dashboard, profile, branches foundation, categories, food CRUD/images, availability, hours/open-close.  
**Phase 3 — Public QR:** public page, slug, QR, download/print, responsive menu.  
**Phase 4 — Orders:** cart, guest checkout, dine-in/pickup, delivery only after setup, validation/snapshots, order workflow, tracking and realtime alerts.  
**Phase 5 — Subscription:** plans, entitlements, payments, renewal, expiry, grace period and admin override.  
**Phase 6 — Reports:** restaurant sales/order reports, food performance and platform/subscription reports.  
**Phase 7 — Advanced:** branches, staff, coupons, reviews, push, advanced analytics, inventory/kitchen/accounting integrations.

## 23. MVP scope

Must-have: registration, admin approval, owner login/dashboard, profile, categories, food CRUD, available/unavailable, open/closed, public menu, unique URL/QR, download/print, guest cart/checkout, order creation, accept/reject, preparing/ready/completed, notifications, basic subscription/access, tenant security and responsive UI.

Defer: multi-branch if not essential to pilot, customer accounts, loyalty, reviews, coupons, complex delivery, AI recommendations, inventory, kitchen display, accounting and advanced analytics.

## 24. Launch acceptance checklist

**Registration/Admin**
- [ ] Registration works and duplicates are prevented.
- [ ] Pending access is enforced.
- [ ] Approval/rejection and reason work.
- [ ] Suspension/reactivation works and is audited.

**Restaurant**
- [ ] Profile, categories and food CRUD work.
- [ ] Price validation works.
- [ ] Availability and bulk changes work.
- [ ] Open/close and hours/timezone work.

**QR/Public**
- [ ] QR opens the correct restaurant/branch on mobile.
- [ ] Public menu needs no login.
- [ ] Public user cannot reach admin.
- [ ] QR download and print work.
- [ ] Slug change policy works.
- [ ] Expiry/suspension policy is enforced.

**Orders**
- [ ] Browse/cart/checkout work.
- [ ] Sold-out items cannot be ordered.
- [ ] Server recalculates price/totals.
- [ ] Availability is rechecked at checkout.
- [ ] Duplicate orders are prevented.
- [ ] Restaurant receives order and can accept/reject.
- [ ] Valid status transitions enforced.
- [ ] Secure tracking works.
- [ ] Notification failure does not lose order.

**Security**
- [ ] Restaurant A cannot access Restaurant B.
- [ ] Staff permissions enforced.
- [ ] Subscription limits enforced server-side.
- [ ] Rate limits active.
- [ ] Upload validation tested.
- [ ] Audit logs tested.
- [ ] Payment webhook replay protections tested if payment is integrated.

## 25. Product decisions to confirm

1. Ordering: QR menu only or menu plus online ordering? Recommendation: menu + guest ordering.
2. Payments: cash at restaurant/pickup initially, or online payment in first release?
3. Order types: dine-in, pickup, delivery? MVP recommendation: dine-in + pickup; delivery after fee/area configuration.
4. QR: restaurant or branch-level? Recommendation: branch-specific once branches are enabled.
5. Expiry: hide menu immediately, keep menu but disable orders, or grace period? Recommendation: grace period with clear status.
6. Approval: manual Super Admin review? Recommendation: yes.
7. Guest fields: minimum required? Recommendation: name/phone for pickup, table identifier for dine-in, address only for delivery.
8. Staff accounts: which plan includes them?
9. Closed restaurant menu: Recommendation: remain visible, checkout disabled.
10. Mobile app: mobile-responsive web dashboard first; PWA later; native app only if justified.

## 26. Product summary

This is more than a QR menu generator: it is a multi-restaurant SaaS platform with onboarding, admin approval, subscription access, isolated restaurant management, menu/availability controls, public QR websites, guest ordering, restaurant operations and platform analytics.

Core journey: **Register → Admin Approve → Activate → Configure Restaurant → Manage Menu/Availability → Generate QR → Customer Scan → Order → Restaurant Process → Complete.**

Build around this core flow, enforce security and tenant isolation from the beginning, and add advanced features only after a pilot restaurant validates the MVP.

## 27. Recommended build order

1. Confirm decisions in Section 25.
2. Set up repository and environments.
3. Design database and tenant boundaries.
4. Implement auth and permissions.
5. Implement Super Admin application review.
6. Implement owner onboarding/dashboard.
7. Implement menu, categories and availability.
8. Implement public URL and QR.
9. Implement cart and server-validated order creation.
10. Implement order workflow.
11. Implement realtime alerts.
12. Implement subscription enforcement.
13. Test security, edge cases and mobile UX.
14. Pilot with one restaurant before wider launch.

**Definition of Done:** A real restaurant can register, be approved, configure its menu, control availability, print a QR, receive and process a guest order from a customer scanning that QR, and do so without accessing another restaurant's data.
