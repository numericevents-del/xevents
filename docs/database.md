# X-EVENTS Database Design

## Core Entity Groups

### 1. Identity & RBAC
- `profiles`: Extends `auth.users` with `full_name`, `phone`, `email`, `avatar_url`, `account_type` (`worker`, `client`, `admin`).
- `user_roles`: Maps users to internal X-EVENTS admin roles (`super_admin`, `ceo`, `ops_admin`, `recruitment_manager`, `hr_manager`, `finance_manager`, `event_manager`, `support`, `regional_manager`).
- `permissions` & `role_permissions`: Granular permission matrix.

### 2. Multi-Tenant Companies
- `companies`: `id`, `slug` (unique, used in `clients.xevents.in/:slug`), `name`, `logo_url`, `primary_color`, `accent_color`, `verification_status`, `trusted_auto_publish`, `account_manager_id`.
- `company_members`: Links `user_id` to `company_id` with `role` (`owner`, `manager`, `coordinator`, `finance`).

### 3. Workforce
- `worker_profiles`: `user_id`, `dob`, `address`, `city`, `preferred_locations`, `languages`, `emergency_contact`, `experience_years`, `verification_status`, `profile_completion_pct`, `rating_avg`.
- `job_categories` & `worker_skills`: Normalized categories (Brand Promoter, Hospitality, Volunteer, Event Crew, Sound/Lighting Tech, etc.).
- `worker_documents`: Private storage paths (`worker-documents` bucket) with `doc_type`, `verification_status`, `reviewed_by`.
- `worker_availability`: Date/shift availability calendar.

### 4. Events, Jobs & Recruitment
- `events`: `company_id`, `title`, `slug`, `description`, `banner_url`, `category`, `location`, `city`, `start_date`, `end_date`, `status` (`draft`, `pending_approval`, `published`, `recruitment_open`, `recruitment_closed`, `confirmed`, `ongoing`, `completed`, `cancelled`), `is_private`.
- `event_shifts`: Shift timings per event.
- `event_requirements` / `jobs`: Specific roles needed per event, `required_count`, `worker_payout_amount`, `client_billing_amount`, `dress_code`, `food_provided`, `transport_provided`, `deadline`.
- `applications`: Unique `(job_id, worker_id)` constraint to prevent duplicate applications. Status: `applied`, `shortlisted`, `selected`, `rejected`, `withdrawn`.
- `bookings`: Confirmed assignments with `status` (`awaiting_confirmation`, `confirmed`, `checked_in`, `working`, `checked_out`, `completed`, `cancelled`, `payment_pending`, `paid`).

### 5. Attendance & Operations
- `attendance`: Unique `(booking_id)` constraint. Stores `qr_token_hash`, `check_in_at`, `check_out_at`, `check_in_lat`, `check_in_lng`, `supervisor_id`, `status` (`present`, `late`, `no_show`, `checked_out`).
- `supervisors`: Assigned event supervisors.

### 6. Finance, Memberships & Governance
- `payment_records`: Assignment-level financial ledger (`client_billing_amount`, `worker_payout_amount`, `platform_margin_amount`, `status`).
- `invoices` & `payouts` & `expenses`: Client billing, worker payouts, and operational expenses.
- `memberships` & `subscriptions`: Optional worker plans (`FREE ₹0`, `PLUS ₹99`, `PRO ₹199`, `ELITE ₹299`).
- `notifications`, `support_tickets`, `reviews`, `event_reports`, `audit_logs`, `platform_settings`.

## Storage Buckets
- `profile-images` (authenticated read, owner write)
- `worker-documents` (private — owner & verified X-EVENTS admins only; signed URLs)
- `company-documents` (private — company members & admins only)
- `event-banners` (public read, company/admin write)
- `event-reports` (private — company members & admins only)
