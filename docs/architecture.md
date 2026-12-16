# X-EVENTS System Architecture

## 1. Multi-Portal, Single-Backend Design

X-EVENTS uses **one central Supabase project** (PostgreSQL + Auth + Storage + Realtime + Edge Functions) serving four distinct frontend applications:

1. **Public Website (`apps/public-website`)** — `xevents.in`
   - Marketing, trust & verification info, FAQ, legal pages, and entry points for Workers & Companies.
2. **Worker Application (`apps/workforce-app`)** — `app.xevents.in`
   - Mobile-first installable PWA.
   - OTP / Email auth, profile & document upload, job discovery, applications, bookings, QR attendance, transparent earnings, optional memberships, and support tickets.
3. **Internal Admin Panel (`apps/admin-panel`)** — `admin.xevents.in`
   - Desktop-first enterprise dashboard for X-EVENTS internal staff.
   - **Live Command Centre**: Real-time view of all concurrent events (e.g., across Chennai), headcount vs. confirmed workers, shortages, and instant replacement assignment.
   - Worker verification, company approval, event publishing, workforce allocation, financial ledger (client billing, worker payout, platform margin), and RBAC.
4. **Independent Client Portal (`apps/client-portal`)** — `clients.xevents.in/:companySlug`
   - Multi-tenant branded workspaces (logo, primary/accent colours, custom login).
   - Company-scoped dashboard, event creation (subject to X-EVENTS approval), applicant review (without exposing sensitive worker documents), booking confirmation, attendance & invoice reports.

## 2. Multi-Tenant Isolation Model

- **No per-client databases**: All companies share the central PostgreSQL database.
- **Tenant key**: Every company-owned resource (`events`, `jobs`, `applications`, `bookings`, `invoices`, `event_reports`) is linked to `company_id`.
- **URL branding is cosmetic only**: Visiting `clients.xevents.in/acme-events` loads Acme Events' branding, but data access is strictly enforced by Supabase Row Level Security (RLS) checking `company_members` for `auth.uid()`.

## 3. Financial Transparency Model

Every assignment/booking records three explicit amounts in INR (paise or numeric(12,2)):
- `client_billing_amount` (e.g. ₹2,500)
- `worker_payout_amount` (e.g. ₹2,000)
- `platform_margin_amount` (e.g. ₹500, computed/validated)

Client advances and gross booking values are **never** automatically treated as platform revenue. Financial records maintain an immutable audit trail.

## 4. Mobile & Future Native App Readiness

All business logic lives in PostgreSQL (RLS, triggers, RPCs) and Supabase Edge Functions. Future Android/iOS apps can connect to the exact same Supabase backend without rebuilding APIs.
