# Haven — Private Client Operating System

> Your private life, finally organised.

Haven is a premium private life operating system for high-net-worth individuals, family offices, estate managers and private assistants. It brings properties, staff, documents, travel, assets and family operations into one calm, secure command centre.

---

## Product Overview

**Haven is not a generic SaaS dashboard.** It is a purpose-built system for clients who require:

- Complete oversight of multiple properties worldwide
- Secure document management with intelligent expiry alerting
- Staff and household coordination with role-based access
- Luxury travel brief generation
- Asset portfolio registry with insurance tracking
- A private vault for legacy and emergency records
- Proactive AI-powered coordination

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom design system |
| Components | shadcn/ui |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | Supabase (Postgres + Auth + Storage + RLS) |
| State | React Query + Zustand (where needed) |
| Forms | React Hook Form + Zod |
| Deployment | Netlify (via `@netlify/plugin-nextjs`) |
| PWA | Web App Manifest + meta tags |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- A Supabase project ([supabase.com](https://supabase.com))

### 1. Clone and install

```bash
git clone https://github.com/your-org/haven.git
cd haven
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Set up the database

In your Supabase dashboard, open the SQL editor and run:

```
supabase/schema.sql
```

This creates all tables, indexes, Row Level Security policies, and triggers.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The demo runs with seed data — no Supabase connection required to browse the dashboard.

---

## Application Structure

```
haven/
├── app/
│   ├── (landing)/            # Public marketing site
│   │   └── page.tsx
│   ├── login/                # Auth screens
│   │   └── page.tsx
│   └── dashboard/            # Authenticated app
│       ├── layout.tsx        # Dashboard shell (sidebar + topbar)
│       ├── page.tsx          # Command Centre
│       ├── properties/       # Property management
│       ├── documents/        # Document intelligence
│       ├── staff/            # Staff coordination
│       ├── travel/           # Travel briefings
│       ├── assets/           # Asset registry
│       ├── vault/            # Private vault
│       ├── concierge/        # AI Concierge
│       └── settings/         # Account settings
├── components/
│   ├── ui/                   # shadcn/ui base components
│   ├── landing/              # Landing page sections
│   ├── dashboard/            # Dashboard shell components
│   └── shared/               # Cross-cutting components
├── data/
│   └── seed.ts               # Demo/mock data (Ashford Family Office)
├── types/
│   └── index.ts              # All TypeScript types
├── lib/
│   ├── utils.ts              # Utilities and formatters
│   └── supabase.ts           # Supabase client
├── supabase/
│   └── schema.sql            # Full database schema with RLS
├── public/
│   └── manifest.json         # PWA manifest
├── .env.local.example        # Environment variable template
├── netlify.toml              # Netlify deployment config
└── next.config.ts            # Next.js configuration
```

---

## User Roles

| Role | Access |
|------|--------|
| `principal` | Full access to everything including Vault |
| `family_member` | Properties, travel, shared documents |
| `pa` | Full operational access, limited vault |
| `estate_manager` | Properties, staff, maintenance |
| `staff` | Assigned properties and tasks only |
| `advisor` | Read-only, documents and assets |

---

## Demo Account

The demo runs as **The Ashford Family Office** with:

- Edward Ashford (Principal)
- 4 properties: Mayfair, Cyprus Villa, Swiss Chalet, Dubai Apartment
- 6 staff members
- 10 documents (with real expiry alerts)
- 3 upcoming trips including a Dubai travel brief
- 7 assets (watches, art, vehicles, boat, wine)
- 5 vault records
- Live alert system (2 urgent items)

---

## Deployment (Netlify)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Link to your Netlify site
netlify link

# Deploy preview
netlify deploy

# Deploy to production
netlify deploy --prod
```

Set environment variables in the Netlify dashboard under **Site settings → Environment variables**.

---

## Design System

Haven uses a proprietary calm, luxury design language:

| Token | Value | Usage |
|-------|-------|-------|
| Ivory | `#FAF8F3` | Primary backgrounds |
| Stone | `#F0EDE6` | Secondary panels |
| Navy | `#1E3A7E` | Primary accent |
| Charcoal | `#27272E` | Body text |
| Gold | `#C9961E` | Highlights, premium signals |

Typography uses **Inter** (body) and **Playfair Display** (headings and display text).

---

## Pricing

| Plan | Price | Suitable for |
|------|-------|-------------|
| Private Individual | £499/month | Individuals and couples |
| Family Office | £1,500/month | Family offices and UHNW households |
| White Glove | Bespoke | Multi-generational families and institutional offices |

Private onboarding from £5,000 depending on complexity.

---

## Roadmap

- [ ] Real Supabase data layer (replaces seed data)
- [ ] Document OCR and AI metadata extraction
- [ ] AI Concierge powered by Claude API
- [ ] Document expiry email notifications via Supabase Edge Functions
- [ ] Travel brief PDF export
- [ ] React Native / Expo mobile app
- [ ] Stripe billing integration
- [ ] Multi-family office support (agency mode)
- [ ] Two-factor authentication
- [ ] Advanced audit log with export

---

## Security

Haven is designed for clients who require the highest standards of privacy:

- All data is stored in your Supabase project — you control it
- Row Level Security ensures strict data isolation between family offices
- Vault items are marked for encryption (full E2E encryption roadmap item)
- Role-based access control at database and UI level
- Audit logging on all sensitive actions
- No analytics, no advertising, no data selling

---

*Built with care for clients who understand that operational clarity is not a luxury — it is a necessity.*
