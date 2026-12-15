# X-EVENTS — Event Workforce Management Ecosystem

> **"Your Workforce. Every Event. One Platform."**

X-EVENTS is a multi-portal, multi-tenant Event Workforce Marketplace, Recruitment & Operations Platform connecting event organisers directly with verified temporary event professionals, backed by a single central Supabase backend.

## Architecture Overview

| Portal / App | Domain | Purpose |
| :--- | :--- | :--- |
| **Public Website** | `xevents.in` | Corporate landing page, worker & client onboarding |
| **Worker App (PWA)** | `app.xevents.in` | Mobile-first job discovery, applications, bookings, QR attendance, earnings |
| **Company Admin** | `admin.xevents.in` | Internal operations, Live Command Centre, worker/company verification, finance |
| **Client Portal** | `clients.xevents.in/:slug` | Branded multi-tenant workspaces for event companies |

## Project Structure

```text
x-events/
├── apps/
│   ├── public-website/      # www.xevents.in
│   ├── workforce-app/       # app.xevents.in (Mobile-first PWA)
│   ├── admin-panel/         # admin.xevents.in (Enterprise Ops & Command Centre)
│   └── client-portal/       # clients.xevents.in/:companySlug
├── packages/
│   ├── ui/                  # Shared Shadcn-inspired UI components & design tokens
│   ├── types/               # Shared TypeScript database & domain types
│   ├── validation/          # Zod schemas for forms & API payloads
│   └── utils/               # Supabase client factory, formatting, currency, QR helpers
├── supabase/
│   ├── migrations/          # PostgreSQL schema, enums, triggers & RLS policies
│   ├── functions/           # Supabase Edge Functions (QR check-in, payouts, notifications)
│   ├── seed.sql             # Development seed data (clearly labelled)
│   └── config.toml          # Supabase CLI configuration
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
└── docs/
    ├── architecture.md
    ├── database.md
    ├── security.md
    └── deployment.md
```

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables**:
   Copy `.env.example` to `.env` in the root (or per app) and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. **Run development servers**:
   ```bash
   npm run dev:web      # Public website
   npm run dev:worker   # Worker PWA
   npm run dev:admin    # Admin panel
   npm run dev:client   # Client portal
   ```
4. **Apply Supabase migrations**:
   ```bash
   supabase db push
   ```
