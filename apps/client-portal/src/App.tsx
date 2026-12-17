import { useState } from 'react';
import { Building2, Calendar, Users, FileText, PlusCircle, Lock } from 'lucide-react';
import type { Company } from '@xevents/types';

const TENANT_BRANDS: Record<string, Company> = {
  'acme-events': {
    id: '11111111-1111-1111-1111-111111111101',
    slug: 'acme-events',
    name: 'Acme Events',
    logo_url: null,
    primary_color: '#111827',
    accent_color: '#FF8A00',
    city: 'Chennai',
    verification_status: 'verified',
  },
  'royal-weddings': {
    id: '11111111-1111-1111-1111-111111111102',
    slug: 'royal-weddings',
    name: 'Royal Weddings',
    logo_url: null,
    primary_color: '#4C1D95',
    accent_color: '#F4B400',
    city: 'Chennai',
    verification_status: 'verified',
  },
};

export default function App() {
  const segments = window.location.pathname.split('/').filter(Boolean);
  const rawSlug = segments[0] === 'client' ? segments[1] : segments[0];
  const pathSlug = rawSlug || 'acme-events';
  const [selectedSlug, setSelectedSlug] = useState(
    TENANT_BRANDS[pathSlug] ? pathSlug : 'acme-events'
  );
  const company = TENANT_BRANDS[selectedSlug];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Branded Header */}
      <header
        className="text-white px-6 py-4 flex items-center justify-between"
        style={{ backgroundColor: company.primary_color }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg font-bold flex items-center justify-center text-[#111827]"
            style={{ backgroundColor: company.accent_color }}
          >
            {company.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-base">{company.name}</h1>
            <p className="text-xs text-white/70">clients.xevents.in/{company.slug}</p>
          </div>
        </div>

        {/* Workspace Switcher for Demo */}
        <div className="flex items-center gap-3">
          <select
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="bg-white/10 text-white text-xs rounded-lg px-3 py-1.5 border border-white/20 outline-none"
          >
            <option value="acme-events" className="text-black">Acme Events</option>
            <option value="royal-weddings" className="text-black">Royal Weddings</option>
          </select>
          <span className="inline-flex items-center gap-1 text-xs bg-white/10 px-2.5 py-1 rounded-full">
            <Lock className="w-3 h-3" /> RLS Isolated
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl w-full mx-auto p-6 space-y-6 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">{company.name} Workspace</h2>
            <p className="text-sm text-slate-500">
              Manage your events, review verified applicants, and track attendance.
            </p>
          </div>
          <button
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-[#111827] shadow-sm"
            style={{ backgroundColor: company.accent_color }}
          >
            <PlusCircle className="w-4 h-4" /> Create Event Requirement
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
              <span>Active Events</span>
              <Calendar className="w-4 h-4" style={{ color: company.accent_color }} />
            </div>
            <p className="text-2xl font-bold mt-2">1</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
              <span>Workers Hired</span>
              <Users className="w-4 h-4" style={{ color: company.accent_color }} />
            </div>
            <p className="text-2xl font-bold mt-2">23</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
              <span>Invoices & Reports</span>
              <FileText className="w-4 h-4" style={{ color: company.accent_color }} />
            </div>
            <p className="text-2xl font-bold mt-2">Ready</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
          <Building2 className="w-6 h-6 text-slate-400 shrink-0 mt-0.5" />
          <div className="text-sm text-slate-600 space-y-1">
            <p className="font-semibold text-[#111827]">Multi-Tenant Security Enforced</p>
            <p>
              All data in this portal is scoped to <code className="bg-slate-100 px-1.5 py-0.5 rounded">{company.id}</code> via Supabase Row Level Security (<code className="bg-slate-100 px-1.5 py-0.5 rounded">is_company_member(company_id)</code>). Sensitive worker identity documents are never exposed to client portals.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
