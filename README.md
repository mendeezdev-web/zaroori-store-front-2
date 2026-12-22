# Rosalune storefront

The customer-facing website for Rosalune, a beauty, hair and little-luxuries shop. It is the Zaroori storefront app with the soft "blush" layout switched on, and it opens the `rosalune` store by default.

- Next.js (App Router), Tailwind v4, Supabase.
- The shelf, prices, colours and announcement come from the store's row in the dashboard (Online Store). Nothing about the shop is hard-coded here.
- Run locally: `npm install`, copy `.env.example` to `.env.local` and fill it in, then `npm run dev`.
- Needs `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`. Set `STORE_SLUG` only to open a different store.
