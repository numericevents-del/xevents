import { useState } from 'react';
import {
  Activity,
  Users,
  Building2,
  Calendar,
  IndianRupee,
  AlertTriangle,
  CheckCircle2,
  Shield,
} from 'lucide-react';
import { formatINR, computePlatformMargin } from '@xevents/utils';

type AdminTab = 'command-centre' | 'workers' | 'companies' | 'finance';

const COMMAND_CENTRE_EVENTS = [
  { id: 'EVT-001', name: 'Chennai Music & Tech Fest', role: 'Promoters', required: 25, confirmed: 23, city: 'Chennai' },
  { id: 'EVT-002', name: 'Coromandel Heritage Wedding', role: 'Hospitality Staff', required: 40, confirmed: 40, city: 'Chennai' },
  { id: 'EVT-003', name: 'IIT Madras Tech Summit', role: 'Volunteers', required: 15, confirmed: 12, city: 'Chennai' },
  { id: 'EVT-004', name: 'Trade Centre Auto Expo', role: 'Event Crew', required: 20, confirmed: 18, city: 'Chennai' },
];

export default function App() {
  const [tab, setTab] = useState<AdminTab>('command-centre');

  return (
    <div className="min-h-screen flex bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111827] text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#FF8A00] text-[#111827] font-bold flex items-center justify-center">
            X
          </div>
          <div>
            <p className="font-bold text-sm">X-EVENTS Admin</p>
            <p className="text-[11px] text-slate-400">Internal Operations</p>
          </div>
        </div>
        <nav className="p-3 space-y-1 flex-1 text-sm">
          {[
            { id: 'command-centre' as AdminTab, label: 'Live Command Centre', icon: Activity },
            { id: 'workers' as AdminTab, label: 'Workers & Verification', icon: Users },
            { id: 'companies' as AdminTab, label: 'Client Companies', icon: Building2 },
            { id: 'finance' as AdminTab, label: 'Financial Ledger', icon: IndianRupee },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition ${
                  active ? 'bg-[#FF8A00] text-[#111827]' : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10 text-xs text-slate-400 flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#F4B400]" />
          <span>RBAC & Audit Logging Active</span>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-auto">
        {tab === 'command-centre' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">X-EVENTS Live Command Centre</h1>
                <p className="text-sm text-slate-500">Real-time Chennai event deployment & shortage monitoring</p>
              </div>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Operations
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Active Events Today', value: '4', icon: Calendar },
                { label: 'Total Required', value: '100', icon: Users },
                { label: 'Confirmed Workers', value: '93', icon: CheckCircle2 },
                { label: 'Shortages Flagged', value: '7', icon: AlertTriangle },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div key={kpi.label} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
                      <span>{kpi.label}</span>
                      <Icon className="w-4 h-4 text-[#FF8A00]" />
                    </div>
                    <p className="text-2xl font-bold mt-2">{kpi.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 font-bold text-sm">
                Event Deployment Status
              </div>
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                  <tr>
                    <th className="px-6 py-3">Event ID</th>
                    <th className="px-6 py-3">Event & Role</th>
                    <th className="px-6 py-3">Required</th>
                    <th className="px-6 py-3">Confirmed</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {COMMAND_CENTRE_EVENTS.map((evt) => {
                    const shortage = evt.required - evt.confirmed;
                    return (
                      <tr key={evt.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-mono text-xs font-semibold">{evt.id}</td>
                        <td className="px-6 py-4">
                          <p className="font-semibold">{evt.name}</p>
                          <p className="text-xs text-slate-500">{evt.role} • {evt.city}</p>
                        </td>
                        <td className="px-6 py-4">{evt.required}</td>
                        <td className="px-6 py-4 font-semibold">{evt.confirmed}</td>
                        <td className="px-6 py-4">
                          {shortage > 0 ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                              <AlertTriangle className="w-3.5 h-3.5" /> {shortage} Shortfall
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Fully Staffed
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'finance' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold">Transparent Financial Ledger</h1>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-xl space-y-3">
              <h2 className="font-bold text-sm text-slate-700">Per-Assignment Margin Breakdown</h2>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Client Billing Amount</span>
                <span className="font-bold">{formatINR(2500)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Worker Agreed Payout</span>
                <span className="font-bold text-[#16A34A]">{formatINR(2000)}</span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between text-sm">
                <span className="font-semibold">X-EVENTS Gross Service Margin</span>
                <span className="font-bold text-[#FF8A00]">{formatINR(computePlatformMargin(2500, 2000))}</span>
              </div>
            </div>
          </div>
        )}

        {(tab === 'workers' || tab === 'companies') && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-2">
            <h2 className="text-lg font-bold capitalize">{tab} Management</h2>
            <p className="text-sm text-slate-500">
              Connected to central Supabase `worker_profiles`, `worker_documents`, and `companies` tables with RLS & audit logging.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
