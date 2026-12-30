# Q-LINE

Digital queue system for local businesses. Customers find shops, join a line from their phone, and track their spot live; shop owners run the queue from a real-time dashboard.

## Stack

- React 19 + TypeScript + Vite (SWC)
- Tailwind CSS v4
- [Clerk](https://clerk.com) — authentication
- [Supabase](https://supabase.com) — Postgres, realtime, storage
- react-router-dom 7 — routing
- Redux Toolkit Query (RTK Query) — server state, caching, realtime invalidation
- Vitest + Testing Library — unit/component tests
- Hand-drawn SVG icon set and illustrations (no icon library)
- Deployed on Vercel

## Getting started

```bash
npm install
cp .env.example .env   # fill in your keys
npm run dev
```

Required environment variables:

| Variable | Purpose |
| --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk auth |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon key |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run lint` | ESLint |
| `npm test` | Vitest test suite |
| `npm run preview` | Preview production build |

## Project structure

```
src/
  components/   Navbar, Footer, ShopCard, admin dashboard, onboarding wizard
    graphics/   Custom SVG illustrations, logo mark, barcode, loader figures
    icons/      Custom SVG icon set
    ui/         Shared button, badge, input, ticket card, loader primitives
  lib/          Typed Supabase client, shared constants, helpers
  pages/        Routes: Home, Explore, ShopDetails, MyQueue, Admin, auth
  store/        RTK Query API slice, typed hooks, Redux store
  types/        Generated-style Database schema and shared Shop/Booking types
```

`supabase/migrations/` contains security-definer RPCs and scoped RLS policies for
Clerk third-party auth. `supabase/verify.sql` is a single-query sanity check for
the SQL editor.

CI (GitHub Actions) runs `tsc -b`, lint, and build on every push and PR.
