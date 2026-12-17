import { ShieldCheck, Users, CalendarCheck, IndianRupee, ArrowRight, CheckCircle2 } from 'lucide-react';

const CATEGORIES = [
  'Brand Promoters',
  'Hospitality Executives',
  'Event Volunteers',
  'Event Crew',
  'Sound Technicians',
  'Lighting Technicians',
  'Camera Operators',
  'Ushers & Guest Relations',
];

const isLocalDev = typeof window !== 'undefined' && window.location.hostname === 'localhost' && window.location.port === '5173';
const WORKER_URL = import.meta.env.VITE_WORKER_URL || (isLocalDev ? 'http://localhost:5174' : '/worker');
const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || (isLocalDev ? 'http://localhost:5175' : '/admin');
const CLIENT_URL = import.meta.env.VITE_CLIENT_URL || (isLocalDev ? 'http://localhost:5176' : '/client');

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#111827] flex items-center justify-center text-[#FF8A00] font-bold">
              X
            </div>
            <span className="font-bold text-xl tracking-tight text-[#111827]">X-EVENTS</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-[#111827]">How It Works</a>
            <a href="#categories" className="hover:text-[#111827]">Workforce</a>
            <a href="#trust" className="hover:text-[#111827]">Trust & Verification</a>
            <a href="#faq" className="hover:text-[#111827]">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={WORKER_URL}
              className="text-sm font-semibold text-[#111827] hover:text-[#FF8A00] px-3 py-2"
            >
              Worker Login
            </a>
            <a
              href={CLIENT_URL}
              className="text-sm font-semibold bg-[#111827] text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
            >
              Client Portal
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[#111827] text-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[#F4B400] text-xs font-semibold tracking-wide uppercase mb-6">
            Your Workforce. Every Event. One Platform.
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Find the Right People for Every Event.
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
            Connect with verified event professionals, hire reliable temporary manpower and manage your entire event workforce from one platform.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CLIENT_URL}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FF8A00] text-[#111827] font-bold px-7 py-3.5 rounded-xl hover:bg-orange-400 transition"
            >
              Find Event Workforce <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={WORKER_URL}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition"
            >
              Join as a Freelancer
            </a>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <ShieldCheck className="w-10 h-10 text-[#FF8A00] mb-4" />
            <h3 className="text-lg font-bold mb-2">Verified Workforce</h3>
            <p className="text-slate-600 text-sm">
              Every worker profile undergoes identity & skill verification before deployment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <CalendarCheck className="w-10 h-10 text-[#FF8A00] mb-4" />
            <h3 className="text-lg font-bold mb-2">QR Attendance & Live Ops</h3>
            <p className="text-slate-600 text-sm">
              Assignment-specific QR check-in/out with real-time Command Centre monitoring.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <IndianRupee className="w-10 h-10 text-[#FF8A00] mb-4" />
            <h3 className="text-lg font-bold mb-2">Transparent Payouts</h3>
            <p className="text-slate-600 text-sm">
              Clear client billing, agreed worker payout, and disclosed platform margin—zero hidden cuts.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-8">
            <Users className="w-6 h-6 text-[#FF8A00]" />
            <h2 className="text-2xl font-bold">Workforce Categories</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                <span className="font-medium text-sm">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#111827] text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} X-EVENTS. Chennai Pilot Ecosystem.</p>
          <div className="flex gap-6">
            <a href="#terms" className="hover:text-white">Terms of Service</a>
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <a href={ADMIN_URL} className="hover:text-white">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
