-- X-EVENTS Migration 0001: Enums, Core Identity, RBAC, and Multi-Tenant Companies

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
CREATE TYPE account_type AS ENUM ('worker', 'client', 'admin');
CREATE TYPE admin_role_type AS ENUM (
  'super_admin',
  'ceo',
  'ops_admin',
  'recruitment_manager',
  'hr_manager',
  'finance_manager',
  'event_manager',
  'support',
  'regional_manager'
);
CREATE TYPE company_member_role AS ENUM ('owner', 'manager', 'coordinator', 'finance');
CREATE TYPE verification_status AS ENUM ('pending', 'under_review', 'verified', 'rejected', 'suspended');
CREATE TYPE event_status AS ENUM (
  'draft',
  'pending_approval',
  'published',
  'recruitment_open',
  'recruitment_closed',
  'confirmed',
  'ongoing',
  'completed',
  'cancelled'
);
CREATE TYPE application_status AS ENUM ('applied', 'shortlisted', 'selected', 'rejected', 'withdrawn');
CREATE TYPE booking_status AS ENUM (
  'awaiting_confirmation',
  'confirmed',
  'checked_in',
  'working',
  'checked_out',
  'completed',
  'cancelled',
  'payment_pending',
  'paid'
);
CREATE TYPE attendance_status AS ENUM ('present', 'late', 'no_show', 'checked_out');
CREATE TYPE payment_status AS ENUM (
  'unpaid',
  'advance_received',
  'partially_paid',
  'fully_received',
  'worker_payout_pending',
  'payout_processing',
  'payout_completed',
  'refund_initiated',
  'refunded',
  'disputed'
);
CREATE TYPE ticket_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');

-- Generic updated_at trigger function
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Profiles (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  account_type account_type NOT NULL DEFAULT 'worker',
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE,
  email TEXT,
  avatar_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Admin RBAC
CREATE TABLE permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  description TEXT
);

CREATE TABLE user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role admin_role_type NOT NULL,
  assigned_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, role)
);

CREATE TABLE role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role admin_role_type NOT NULL,
  permission_id UUID NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  UNIQUE (role, permission_id)
);

-- Multi-tenant Companies
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  legal_name TEXT,
  gstin TEXT,
  logo_url TEXT,
  primary_color TEXT DEFAULT '#111827',
  accent_color TEXT DEFAULT '#FF8A00',
  city TEXT DEFAULT 'Chennai',
  contact_email TEXT,
  contact_phone TEXT,
  verification_status verification_status NOT NULL DEFAULT 'pending',
  trusted_auto_publish BOOLEAN NOT NULL DEFAULT FALSE,
  account_manager_id UUID REFERENCES profiles(id),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_companies_slug ON companies(slug);
CREATE TRIGGER trg_companies_updated_at
  BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE company_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role company_member_role NOT NULL DEFAULT 'coordinator',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (company_id, user_id)
);

CREATE INDEX idx_company_members_user ON company_members(user_id);

-- Platform Settings
CREATE TABLE platform_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_by UUID REFERENCES profiles(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
