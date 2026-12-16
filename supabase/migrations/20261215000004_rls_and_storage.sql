-- X-EVENTS Migration 0004: Row Level Security (RLS) & Storage Policies

-- Helper Functions (SECURITY DEFINER to avoid recursion)
CREATE OR REPLACE FUNCTION is_xevents_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM user_roles WHERE user_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION is_company_member(target_company_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM company_members
    WHERE company_id = target_company_id
      AND user_id = auth.uid()
      AND is_active = TRUE
  );
$$;

CREATE OR REPLACE FUNCTION current_worker_id()
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT id FROM worker_profiles WHERE user_id = auth.uid() LIMIT 1;
$$;

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE company_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_availability ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_shifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE shortlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE supervisors ENABLE ROW LEVEL SECURITY;
ALTER TABLE worker_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users view own profile or admins view all"
  ON profiles FOR SELECT
  USING (id = auth.uid() OR is_xevents_admin());

CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE
  USING (id = auth.uid());

-- Job Categories & Memberships (Publicly readable)
CREATE POLICY "Anyone can view active job categories"
  ON job_categories FOR SELECT USING (is_active = TRUE OR is_xevents_admin());

CREATE POLICY "Anyone can view active memberships"
  ON memberships FOR SELECT USING (is_active = TRUE OR is_xevents_admin());

-- Companies (Public branding by slug, full access for members & admins)
CREATE POLICY "Public can view verified company branding"
  ON companies FOR SELECT
  USING (verification_status = 'verified' OR is_company_member(id) OR is_xevents_admin());

CREATE POLICY "Admins manage companies"
  ON companies FOR ALL
  USING (is_xevents_admin());

-- Company Members
CREATE POLICY "Members view own company team"
  ON company_members FOR SELECT
  USING (is_company_member(company_id) OR is_xevents_admin());

-- Worker Profiles
CREATE POLICY "Workers view/edit own profile, admins view all"
  ON worker_profiles FOR SELECT
  USING (user_id = auth.uid() OR is_xevents_admin());

CREATE POLICY "Workers update own profile"
  ON worker_profiles FOR UPDATE
  USING (user_id = auth.uid());

CREATE POLICY "Workers insert own profile"
  ON worker_profiles FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- Worker Documents (Strictly private: owner & admins only, NEVER clients)
CREATE POLICY "Workers view own documents, admins view all"
  ON worker_documents FOR SELECT
  USING (worker_id = current_worker_id() OR is_xevents_admin());

CREATE POLICY "Workers upload own documents"
  ON worker_documents FOR INSERT
  WITH CHECK (worker_id = current_worker_id());

CREATE POLICY "Admins review worker documents"
  ON worker_documents FOR UPDATE
  USING (is_xevents_admin());

-- Events
CREATE POLICY "Public/workers view published events, members view own company events"
  ON events FOR SELECT
  USING (
    (status IN ('published', 'recruitment_open', 'confirmed', 'ongoing') AND is_private = FALSE)
    OR is_company_member(company_id)
    OR is_xevents_admin()
  );

CREATE POLICY "Company members create/update own events"
  ON events FOR INSERT
  WITH CHECK (is_company_member(company_id) OR is_xevents_admin());

CREATE POLICY "Company members or admins update events"
  ON events FOR UPDATE
  USING (is_company_member(company_id) OR is_xevents_admin());

-- Jobs
CREATE POLICY "View jobs for accessible events"
  ON jobs FOR SELECT
  USING (is_open = TRUE OR is_company_member(company_id) OR is_xevents_admin());

CREATE POLICY "Company members or admins manage jobs"
  ON jobs FOR ALL
  USING (is_company_member(company_id) OR is_xevents_admin());

-- Applications
CREATE POLICY "Workers view own applications, company/admins view event applications"
  ON applications FOR SELECT
  USING (
    worker_id = current_worker_id()
    OR is_company_member(company_id)
    OR is_xevents_admin()
  );

CREATE POLICY "Workers apply to jobs"
  ON applications FOR INSERT
  WITH CHECK (worker_id = current_worker_id());

CREATE POLICY "Workers withdraw or company/admins update applications"
  ON applications FOR UPDATE
  USING (
    worker_id = current_worker_id()
    OR is_company_member(company_id)
    OR is_xevents_admin()
  );

-- Bookings
CREATE POLICY "Workers view own bookings, company/admins view tenant bookings"
  ON bookings FOR SELECT
  USING (
    worker_id = current_worker_id()
    OR is_company_member(company_id)
    OR is_xevents_admin()
  );

CREATE POLICY "Admins and company members manage bookings"
  ON bookings FOR ALL
  USING (is_company_member(company_id) OR is_xevents_admin());

-- Attendance
CREATE POLICY "Workers view own attendance, admins/supervisors manage"
  ON attendance FOR SELECT
  USING (worker_id = current_worker_id() OR is_xevents_admin());

CREATE POLICY "Admins manage attendance"
  ON attendance FOR ALL
  USING (is_xevents_admin());

-- Financial Tables (Strict isolation)
CREATE POLICY "Workers view own payment records, companies view own, admins view all"
  ON payment_records FOR SELECT
  USING (
    worker_id = current_worker_id()
    OR is_company_member(company_id)
    OR is_xevents_admin()
  );

CREATE POLICY "Only admins modify payment records"
  ON payment_records FOR ALL
  USING (is_xevents_admin());

CREATE POLICY "Companies view own invoices, admins view all"
  ON invoices FOR SELECT
  USING (is_company_member(company_id) OR is_xevents_admin());

CREATE POLICY "Workers view own payouts, admins manage all"
  ON payouts FOR SELECT
  USING (worker_id = current_worker_id() OR is_xevents_admin());

-- Notifications & Support
CREATE POLICY "Users view own notifications"
  ON notifications FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users update own notifications"
  ON notifications FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users manage own support tickets, admins view all"
  ON support_tickets FOR ALL
  USING (user_id = auth.uid() OR is_xevents_admin());

-- Audit Logs (Admins only)
CREATE POLICY "Admins view audit logs"
  ON audit_logs FOR SELECT USING (is_xevents_admin());

-- Storage Buckets
INSERT INTO storage.buckets (id, name, public) VALUES
  ('profile-images', 'profile-images', TRUE),
  ('worker-documents', 'worker-documents', FALSE),
  ('company-documents', 'company-documents', FALSE),
  ('event-banners', 'event-banners', TRUE),
  ('event-reports', 'event-reports', FALSE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Worker documents private access"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'worker-documents'
    AND (auth.uid()::text = (storage.foldername(name))[1] OR is_xevents_admin())
  );

CREATE POLICY "Worker documents owner upload"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'worker-documents'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );
