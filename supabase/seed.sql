-- X-EVENTS Development Seed Data (Chennai Pilot)
-- Clearly labelled for local/development environments only.

INSERT INTO job_categories (slug, name, description) VALUES
  ('brand-promoter', 'Brand Promoter', 'Product sampling, brand activation, and customer engagement'),
  ('hospitality-executive', 'Hospitality Executive', 'VIP guest reception, lounge management, and concierge'),
  ('volunteer', 'Event Volunteer', 'Crowd guidance, registration desk, and general support'),
  ('event-crew', 'Event Crew', 'Stage support, logistics, setup, and dismantling'),
  ('sound-technician', 'Sound Technician', 'Audio console, mic setup, and live sound monitoring'),
  ('lighting-technician', 'Lighting Technician', 'DMX lighting rig, stage illumination, and effects'),
  ('camera-operator', 'Camera Operator', 'Live event coverage, multicam, and photography support'),
  ('usher', 'Usher & Guest Relations', 'Seating coordination, ticket scanning, and VIP escort')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO memberships (code, name, monthly_price_inr, benefits) VALUES
  ('FREE', 'Free', 0, '["Standard job applications", "Verified profile badge", "Transparent payout tracking"]'::jsonb),
  ('PLUS', 'Plus', 99, '["Priority profile review", "Early job alerts", "Dedicated WhatsApp support"]'::jsonb),
  ('PRO', 'Pro', 199, '["Featured applicant badge", "Instant shift reminders", "Zero convenience fee on fast payouts"]'::jsonb),
  ('ELITE', 'Elite', 299, '["Top-tier event invites", "Priority support desk", "Personal career coordinator"]'::jsonb)
ON CONFLICT (code) DO NOTHING;

INSERT INTO companies (id, slug, name, legal_name, city, primary_color, accent_color, verification_status, trusted_auto_publish)
VALUES
  ('11111111-1111-1111-1111-111111111101', 'acme-events', 'Acme Events', 'Acme Events & Activations Pvt Ltd', 'Chennai', '#111827', '#FF8A00', 'verified', TRUE),
  ('11111111-1111-1111-1111-111111111102', 'royal-weddings', 'Royal Weddings', 'Royal Weddings & Hospitality LLP', 'Chennai', '#4C1D95', '#F4B400', 'verified', FALSE)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO events (id, company_id, slug, title, description, venue_name, location, city, start_date, end_date, dress_code, food_provided, transport_provided, status)
VALUES
  (
    '22222222-2222-2222-2222-222222222201',
    '11111111-1111-1111-1111-111111111101',
    'chennai-music-fest-2027',
    'Chennai Music & Tech Fest 2027',
    'Large-scale outdoor music & brand activation festival at Island Grounds.',
    'Island Grounds',
    'Park Town, Chennai',
    'Chennai',
    '2027-01-18',
    '2027-01-19',
    'Black Polo & Black Trousers (Provided)',
    TRUE,
    TRUE,
    'recruitment_open'
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    '11111111-1111-1111-1111-111111111102',
    'coromandel-royal-wedding',
    'Coromandel Heritage Wedding',
    '3-day luxury destination wedding requiring hospitality and guest relations.',
    'ITC Grand Chola',
    'Guindy, Chennai',
    'Chennai',
    '2027-01-24',
    '2027-01-26',
    'Formal Ethnic / Black Suit',
    TRUE,
    FALSE,
    'recruitment_open'
  )
ON CONFLICT (company_id, slug) DO NOTHING;
