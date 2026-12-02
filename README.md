# NIRBHAY

NIRBHAY is an educational digital-payment safety application built with Next.js, React, TypeScript, Tailwind CSS, Three.js, GSAP, and Framer Motion.

It is a simulation. It does not connect to banks or UPI providers and does not make real payments.

## Local setup

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```powershell
npx tsc --noEmit
npm run build
```

## Demo persistence

The existing browser UI uses `localStorage` for its prototype preferences. Server-side demo transactions are persisted locally in `.nirbhay-data/demo-transactions.json` by `/api/transactions`.

This file-backed fallback is suitable only for local development. It is not durable on ephemeral serverless deployments.

## Supabase setup

Supabase is the recommended production database. No credentials are included.

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Add the project URL and anon key.
4. Keep the service-role key server-only.
5. Run the migration in `supabase/migrations/202612020001_initial_schema.sql`.
6. Configure Supabase Auth and server session handling.
7. Replace the demo owner fallback with authenticated `auth.uid()` checks.

Required variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NIRBHAY_DEMO_OWNER_ID` for local demo route isolation only

Never put `SUPABASE_SERVICE_ROLE_KEY` in browser code or `NEXT_PUBLIC_*` variables.

## Deployment

Deploy the Next.js application to Vercel. Configure the Supabase environment variables in the Vercel project before production use.

Before public deployment:

- Configure Supabase Auth.
- Enforce RLS and server ownership checks.
- Replace file-backed demo persistence.
- Add authentication to protected routes.
- Add rate limiting to auth and analysis endpoints.
- Review privacy and data-retention requirements.

See `PROJECT_ARCHITECTURE.md` and `API_DOCUMENTATION.md` for architecture and endpoint details.
