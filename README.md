# Narayanaa Enterprise — Website & RFQ Portal

Corporate B2B website and Request-for-Quotation (RFQ) portal for **Narayanaa Enterprise** — integrated branding, promotional merchandise, printing & visual communication, procurement essentials, and event infrastructure across West Bengal and India.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React
- **Backend / Storage / Auth:** Supabase (`public.rfq_submissions` table, private `rfq-boq-uploads` storage bucket, RLS-protected admin auth)

## Project Structure

```text
app/
  api/rfq/route.ts         # Public RFQ submission handler (validates + uploads BOQ + inserts row)
  admin/page.tsx           # Protected RFQ Inbox for approved admins
  solutions/[slug]/        # Dynamic vertical pages (branding, printing, procurement, events)
  industries/              # Sector playbooks
  work/                    # Project showcase with filter
  about/                   # Company story, mission & vision
  why-us/                  # Differentiators & SLAs
  contact/                 # RFQ form + direct contact details
  compliance/              # GST & vendor onboarding details
  icon.svg                 # Rising Sun Seal favicon
  opengraph-image.png      # 1200x630 social share preview card
components/                # Reusable UI sections, forms, logo, and WhatsApp button
lib/
  site.ts                  # Company contact, GSTIN, navigation & form options
  solutions.ts             # 4 verticals & 24 product offerings with image mappings
  content.ts               # Challenges, workflow phases, industries, FAQs & metrics
  supabase-rfq.ts          # Runtime-safe fetch client for Supabase REST & Storage
public/
  brand/                   # Standalone SVG brand kit (mark + horizontal light/dark lockups)
  images/                  # Vertical hero photos & 21 product photos in images/products/
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your Supabase project details:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

Optionally set `NEXT_PUBLIC_SITE_URL` in production so canonical URLs, `sitemap.xml`, and `robots.txt` use your final domain.

## Development

```bash
npm install
npm run dev        # Start dev server on http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # Production build
```

## Admin Portal

The internal RFQ inbox lives at `/admin` (also linked subtly from the footer as **Admin Login**). Access requires a Supabase Auth user with `app_metadata.role = "admin"`.
