export type AccountType = 'worker' | 'client' | 'admin';

export type AdminRoleType =
  | 'super_admin'
  | 'ceo'
  | 'ops_admin'
  | 'recruitment_manager'
  | 'hr_manager'
  | 'finance_manager'
  | 'event_manager'
  | 'support'
  | 'regional_manager';

export type VerificationStatus = 'pending' | 'under_review' | 'verified' | 'rejected' | 'suspended';

export type EventStatus =
  | 'draft'
  | 'pending_approval'
  | 'published'
  | 'recruitment_open'
  | 'recruitment_closed'
  | 'confirmed'
  | 'ongoing'
  | 'completed'
  | 'cancelled';

export type ApplicationStatus = 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'withdrawn';

export type BookingStatus =
  | 'awaiting_confirmation'
  | 'confirmed'
  | 'checked_in'
  | 'working'
  | 'checked_out'
  | 'completed'
  | 'cancelled'
  | 'payment_pending'
  | 'paid';

export type PaymentStatus =
  | 'unpaid'
  | 'advance_received'
  | 'partially_paid'
  | 'fully_received'
  | 'worker_payout_pending'
  | 'payout_processing'
  | 'payout_completed'
  | 'refund_initiated'
  | 'refunded'
  | 'disputed';

export interface Company {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  primary_color: string;
  accent_color: string;
  city: string;
  verification_status: VerificationStatus;
}

export interface EventSummary {
  id: string;
  company_id: string;
  slug: string;
  title: string;
  venue_name: string | null;
  location: string;
  city: string;
  start_date: string;
  end_date: string;
  status: EventStatus;
  dress_code: string | null;
  food_provided: boolean;
  transport_provided: boolean;
}

export interface JobListing {
  id: string;
  event_id: string;
  company_id: string;
  title: string;
  required_count: number;
  confirmed_count: number;
  worker_payout_amount: number;
  client_billing_amount: number;
  platform_margin_amount: number;
  is_open: boolean;
  event?: EventSummary;
  company?: Company;
}
