# CodeCraft Academy — Real Production Build

## What this is
Next.js 14 + Tailwind + Supabase + Paystack. Real backend routes, no simulated payments.

## 1. Install
npm install
cp .env.example .env.local
# fill keys in .env.local

## 2. Supabase
- Create project at supabase.com
- SQL Editor > run supabase/schema.sql
- Copy URL + anon key + service_role key into .env.local

## 3. Paystack
- Dashboard > Settings > API Keys > copy public + secret (test first)
- Settings > Webhooks > Add webhook: https://your-domain.com/api/webhooks/paystack
- Copy webhook secret if you use HMAC check (see route file)

## 4. Run
npm run dev  -> http://localhost:3000
npm run build -> must pass before deploy

## 5. Deploy (Vercel)
- Push to GitHub, import in Vercel
- Add ALL env vars from .env.example in Vercel > Settings > Environment Variables
- Redeploy. Paystack webhook URL = your Vercel domain + /api/webhooks/paystack

## How payments work (real)
1. User clicks Buy -> checkout modal -> POST /api/payments/initialize {courseSlug, email, name, currency}
2. Server validates course exists, price = $12 USD, converts server-side via exchangerate API, converts to smallest unit (pesewas/kobo/cents), creates pending row in payments/orders, calls Paystack initialize with secret key.
3. Frontend opens Paystack Inline with authorization_url / access_code.
4. On callback, frontend calls POST /api/payments/verify {reference}
5. Server verifies with Paystack verification API (secret key). Only then creates enrollment. Idempotency: reference unique, duplicate verify returns existing enrollment.
6. Webhook also verifies via HMAC and marks paid. Webhook is source of truth if user closes browser.
7. Failed/abandoned/pending = NO access.

## Pricing
Display price is converted client-side for UX only. Payment amount is ALWAYS recalculated server-side in /api/payments/initialize and /api/currency.
Disclaimer shown: "Converted from $12 USD. Exchange rates may fluctuate."

## SEO
- app/layout.tsx has title, description, OG, Twitter, canonical, JSON-LD (Organization, FAQPage, Course - no fake ratings)
- app/sitemap.ts + app/robots.ts generate sitemap.xml / robots.txt
- Semantic HTML, H1-H6, breadcrumbs

## What is NOT claimed
No fake testimonials, no fake student counts, no fake reviews, no accredited certificate. Completion checklist only.

## Files
app/page.tsx = sales homepage
app/courses/[slug]/page.tsx = dedicated course pages
app/api/payments/* = Paystack backend
lib/courses.ts = course data (single source of truth)
lib/currency.ts = server currency logic
supabase/schema.sql = tables: courses, customers, orders, payments, enrollments
