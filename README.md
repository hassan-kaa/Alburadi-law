# Al-Buradi Law — Website

A bilingual (Arabic/English), CMS-driven marketing site with live appointment booking for Abdullah Al-Buradi Law Firm.

## Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Tailwind CSS v4**
- **Sanity** — content management (services, team, testimonials, blog, site settings, homepage/about copy)
- **Supabase (Postgres)** — appointment booking and availability, with a DB-level unique constraint preventing double-booking
- **Resend** — booking confirmation and staff notification emails
- **next-intl** — `/ar` and `/en` locale routing (Arabic is RTL, English is LTR)

## Getting started

```bash
npm install
cp .env.local.example .env.local   # fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/ar` by default.

### Environment variables

See `.env.local.example` for the full list and where to find each value. In short:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` / `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity project connection |
| `SANITY_WRITE_TOKEN` | Lets the contact form write inquiries into Sanity |
| `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` | Booking database (server-only, never exposed to the client) |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` / `STAFF_NOTIFICATION_EMAIL` | Booking email notifications |

### Sanity Studio

The CMS is embedded at `/studio` — no separate deployment needed. Content editors manage services, team members, testimonials, blog posts, and site-wide settings (contact info, homepage/about copy) there, each with Arabic and English fields.

### Booking database

Apply `supabase/schema.sql` once in the Supabase SQL editor to create the `appointments`, `business_hours`, `blocked_dates`, and `services_lookup` tables (with seed data for weekly hours and service durations).

## Project structure

```
src/
  app/
    [locale]/        # all public-facing routes (ar/en)
    actions/          # server actions (booking, availability, contact form)
    studio/           # embedded Sanity Studio (not locale-routed)
  components/         # UI components
  sanity/             # Sanity client, schema types, GROQ queries
  i18n/               # next-intl routing/navigation config
  lib/                # shared helpers (icons, locale picking, Supabase/Resend clients)
messages/              # ar.json / en.json UI translation dictionaries
supabase/schema.sql    # booking database schema
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — ESLint
