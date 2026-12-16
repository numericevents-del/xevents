# X-EVENTS Security & Compliance

## 1. Row Level Security (RLS)
- **Enabled on every table** in `public`.
- **Helper functions** (`is_xevents_admin()`, `has_admin_permission(perm)`, `is_company_member(company_id)`) run as `SECURITY DEFINER` with `search_path = public` to prevent recursion and privilege escalation.
- **No client-side trust**: `company_id` and `role` from frontend payloads are never trusted for authorization; RLS policies and Edge Functions verify `auth.uid()` against `company_members` and `user_roles`.

## 2. Sensitive Data Protection
- Worker identity documents (`worker-documents` bucket) are **strictly private**. Clients can see verification badges (`verified` / `pending`), never raw Aadhaar/PAN/ID files.
- Service role keys (`SUPABASE_SERVICE_ROLE_KEY`) are **never** bundled into any frontend app.

## 3. Financial & Attendance Integrity
- Duplicate applications prevented via `UNIQUE (job_id, worker_id)`.
- Duplicate attendance prevented via `UNIQUE (booking_id)`.
- Payment statuses can only be updated by authorized Finance/Admin roles or verified webhook Edge Functions—never by worker or client frontend buttons.

## 4. Audit Logging
- Sensitive administrative actions (worker verification, company approval, payout completion, role changes) are recorded in `audit_logs`.
