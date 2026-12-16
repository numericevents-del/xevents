import { useState } from 'react';
import { Briefcase, Calendar, QrCode, Wallet, User, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { createXEventsClient, formatINR } from '@xevents/utils';
import type { JobListing } from '@xevents/types';

type Tab = 'jobs' | 'bookings' | 'qr' | 'earnings' | 'profile';

const DEV_SAMPLE_JOBS: JobListing[] = [
  {
    id: 'job-1',
    event_id: '22222222-2222-2222-2222-222222222201',
    company_id: '11111111-1111-1111-1111-111111111101',
    title: 'Brand Promoter — Island Grounds',
    required_count: 25,
    confirmed_count: 23,
    worker_payout_amount: 2000,
    client_billing_amount: 2500,
    platform_margin_amount: 500,
    is_open: true,
    event: {
      id: '22222222-2222-2222-2222-222222222201',
      company_id: '11111111-1111-1111-1111-111111111101',
      slug: 'chennai-music-fest-2027',
      title: 'Chennai Music & Tech Fest 2027',
      venue_name: 'Island Grounds',
      location: 'Park Town, Chennai',
      city: 'Chennai',
      start_date: '2027-01-18',
      end_date: '2027-01-19',
      status: 'recruitment_open',
      dress_code: 'Black Polo & Black Trousers',
      food_provided: true,
      transport_provided: true,
    },
  },
  {
    id: 'job-2',
    event_id: '22222222-2222-2222-2222-222222222202',
    company_id: '11111111-1111-1111-1111-111111111102',
    title: 'Hospitality Executive — VIP Lounge',
    required_count: 40,
    confirmed_count: 40,
    worker_payout_amount: 2200,
    client_billing_amount: 2800,
    platform_margin_amount: 600,
    is_open: false,
    event: {
      id: '22222222-2222-2222-2222-222222222202',
      company_id: '11111111-1111-1111-1111-111111111102',
      slug: 'coromandel-royal-wedding',
      title: 'Coromandel Heritage Wedding',
      venue_name: 'ITC Grand Chola',
      location: 'Guindy, Chennai',
      city: 'Chennai',
      start_date: '2027-01-24',
      end_date: '2027-01-26',
      status: 'confirmed',
      dress_code: 'Formal Ethnic / Black Suit',
      food_provided: true,
      transport_provided: false,
    },
  },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('jobs');
  const [appliedIds, setAppliedIds] = useState<string[]>([]);
  const supabase = createXEventsClient();

  const handleApply = (jobId: string) => {
    if (!appliedIds.includes(jobId)) {
      setAppliedIds([...appliedIds, jobId]);
    }
  };

  return (
    <div className="min-h-screen pb-20 max-w-md mx-auto bg-[#F8FAFC] border-x border-slate-200 flex flex-col">
      {/* Top Bar */}
      <header className="bg-[#111827] text-white px-4 py-4 flex items-center justify-between sticky top-0 z-20">
        <div>
          <p className="text-xs text-slate-400">X-EVENTS Workforce</p>
          <h1 className="font-bold text-lg">Chennai Pilot</h1>
        </div>
        <span className="inline-flex items-center gap-1 text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" /> Verified
        </span>
      </header>

      {!supabase && (
        <div className="mx-4 mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Development Preview: Connect `.env` Supabase keys for live DB queries.</span>
        </div>
      )}

      {/* Main Content */}
      <main className="p-4 flex-1 space-y-4">
        {tab === 'jobs' && (
          <>
            <h2 className="font-bold text-base">Available Jobs</h2>
            {DEV_SAMPLE_JOBS.map((job) => {
              const isApplied = appliedIds.includes(job.id);
              const vacancies = job.required_count - job.confirmed_count;
              return (
                <div key={job.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="font-bold text-sm">{job.title}</h3>
                      <p className="text-xs text-slate-500">{job.event?.title}</p>
                    </div>
                    <span className="text-sm font-bold text-[#16A34A]">
                      {formatINR(job.worker_payout_amount)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF8A00]" /> {job.event?.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#FF8A00]" /> {job.event?.start_date}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-xs font-medium text-slate-500">
                      {vacancies > 0 ? `${vacancies} vacancies left` : 'Positions filled'}
                    </span>
                    <button
                      disabled={!job.is_open || isApplied}
                      onClick={() => handleApply(job.id)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                        isApplied
                          ? 'bg-emerald-100 text-emerald-800'
                          : job.is_open
                          ? 'bg-[#111827] text-white hover:bg-slate-800'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {isApplied ? 'Applied' : job.is_open ? 'Apply Now' : 'Closed'}
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        )}

        {tab === 'bookings' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-2">
            <Calendar className="w-8 h-8 text-[#FF8A00] mx-auto" />
            <h2 className="font-bold">My Bookings</h2>
            <p className="text-xs text-slate-500">
              Your confirmed assignments, shift timings, and supervisor details will appear here.
            </p>
          </div>
        )}

        {tab === 'qr' && (
          <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-3">
            <QrCode className="w-16 h-16 text-[#111827] mx-auto" />
            <h2 className="font-bold">Assignment QR Check-In</h2>
            <p className="text-xs text-slate-500">
              Present your assignment-specific QR credential to your event supervisor at check-in.
            </p>
          </div>
        )}

        {tab === 'earnings' && (
          <div className="space-y-3">
            <div className="bg-[#111827] text-white rounded-2xl p-5">
              <p className="text-xs text-slate-400">Total Verified Earnings</p>
              <p className="text-3xl font-extrabold mt-1">{formatINR(0)}</p>
              <p className="text-xs text-slate-400 mt-2">
                Payouts update automatically from verified backend payment records.
              </p>
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
            <h2 className="font-bold">Optional Membership Plans</h2>
            <p className="text-xs text-slate-500">
              Free members always have fair access to legitimate job applications.
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { name: 'FREE', price: '₹0/mo' },
                { name: 'PLUS', price: '₹99/mo' },
                { name: 'PRO', price: '₹199/mo' },
                { name: 'ELITE', price: '₹299/mo' },
              ].map((plan) => (
                <div key={plan.name} className="p-3 rounded-xl border border-slate-200">
                  <p className="font-bold">{plan.name}</p>
                  <p className="text-[#FF8A00] font-semibold">{plan.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 flex justify-around py-2 z-20">
        {[
          { id: 'jobs' as Tab, label: 'Jobs', icon: Briefcase },
          { id: 'bookings' as Tab, label: 'Bookings', icon: Calendar },
          { id: 'qr' as Tab, label: 'Check-In', icon: QrCode },
          { id: 'earnings' as Tab, label: 'Earnings', icon: Wallet },
          { id: 'profile' as Tab, label: 'Profile', icon: User },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-center gap-0.5 text-[11px] font-medium px-2 py-1 ${
                active ? 'text-[#FF8A00]' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
