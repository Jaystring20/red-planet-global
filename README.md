# Red Planet Global

Corporate website for **Red Planet Global Concepts Limited**, a Nigerian company working across healthcare, agriculture, mining and construction.

**Live site:** [redplanetglobal.net](https://redplanetglobal.net)

## The problem

Four industries sit under one company. Each buyer needs to find their own sector quickly, without the company looking scattered.

## What we built

- **Four sector sections.** Healthcare has its own page; agriculture, mining and construction share one template.
- **Shared capabilities page** that ties the four sectors together.
- **Sector-routed contact form.** Each enquiry goes to the inbox for its sector, with a general inbox for everything else.
- **Search basics:** generated sitemap and robots file.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| Styling and motion | Tailwind CSS, Motion |
| Forms | Server Actions, Zod validation, honeypot spam check |
| Data | Supabase (PostgreSQL) with row-level security |
| Email | Resend |

## How it is organised

```
src/app/        Pages, contact form and its server action
src/content/    Company, sector and capability content, kept apart from layout
supabase/       Database migration for enquiries
```

The enquiry form saves to the database and sends an email. If one fails, the other still captures the enquiry. If both fail, the visitor is told and given a phone number and email address.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open <http://localhost:3000>. The site runs without any keys, but the contact form needs Supabase or Resend set up in `.env.local`.

## Credits

Designed and built by [Digital Creatives Hub Ltd](https://www.digitalcreativeshubltd.com/our-work).
