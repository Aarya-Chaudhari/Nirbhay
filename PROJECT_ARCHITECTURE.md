# NIRBHAY Project Architecture

## Summary

NIRBHAY is a Next.js 16, React 19, and TypeScript application for educational digital-payment safety. It presents an interactive landing experience and a protected-style demo application for reviewing simulated payment direction, risk signals, transaction history, guardian-style support, and safety education.

The repository currently has no real authentication service, API route handlers, database integration, server-side session, or migration system. The application is primarily a client-side prototype with state persisted in `localStorage`.

## Framework and tooling

- Next.js App Router
- React 19 client components
- TypeScript with strict type checking
- Tailwind CSS 4 plus project-specific CSS
- Framer Motion and GSAP for animation
- Three.js and React Three Fiber for 3D scenes
- Recharts for charts
- Lucide React icons
- pnpm
- Vercel Analytics in production

No test framework, backend SDK, Zod, authentication library, or database client is currently installed.

## Routes

| Route | Purpose |
|---|---|
| `/` | Public landing page, scam examples, Money Lens preview, X-Ray preview, and Guardian Circle explanation |
| `/app` | Demo application workspace. Screens are selected with `?screen=<screen>` |
| `/app?screen=home` | Dashboard and shortcuts |
| `/app?screen=pay` | Payment situation and details |
| `/app?screen=lens` | Interactive payment-direction lens |
| `/app?screen=xray` | Illustrative rule-based risk review |
| `/app?screen=warning` | Suspicious-payment warning |
| `/app?screen=guardian` | Simulated trusted-review flow |
| `/app?screen=history` | Searchable and sortable demo transaction history |
| `/app?screen=details` | Selected transaction details |
| `/app?screen=profile` | Profile, accessibility, and settings |
| `/app?screen=safety` | Safety command centre |
| `/app?screen=report` | Scam reporting prototype |
| `/app?screen=demo` | Interactive education/demo centre |

The `/app` route handles its navigation internally through React state and the browser History API. It does not currently contain server-protected route boundaries.

## Major components

### Landing experience

- `app/page.tsx`: Landing-page content and interactions.
- `components/nirbhay-scenes.tsx`: Landing 3D scenes.
- `app/landing.css`: Landing styles.

### Application workspace

- `app/app/page.tsx`: Main application state, navigation, forms, history, profile, guardian prototype, and education screens.
- `components/payment-intelligence.tsx`: Payment-mode, direction-lens, and X-Ray handoff UI.
- `components/payment-intelligence-scene.tsx`: Payment direction visual.
- `components/nirbhay-visuals.tsx`: Shared protective orbs and meters.
- `components/safety-command-centre.tsx`: Safety navigation/content component.
- `components/transaction-chart.tsx`: Transaction visualization.
- `app/globals.css`: Application and shared styles.

## Current state management

The application uses local React state in `app/app/page.tsx` and a few component-local states. Demo state is persisted under the `nirbhay-demo-v1` localStorage key, including:

- Transactions
- Language
- Large-text, contrast, reduced-motion, and voice settings
- Profile fields
- Account type
- Guardian contact data

There is no authenticated user identity. The profile is presented as a fixed demo account (`Asha Sharma`) rather than a server-authoritative account.

## Existing payment workflow

The UI supports three situations:

1. Sending money: visualized as money moving out.
2. Approving a collect request: potentially moving money out.
3. Receiving money: visualized as money moving in and not requiring a UPI PIN.

The existing prototype still needs a state-machine model that persists drafts, entered details, direction review, risk analysis, decision, completion, and cancellation. Real money transfers are not implemented and must remain simulated.

## Backend requirements

Implement Next.js Route Handlers for:

- Registration and login
- Secure logout and session inspection
- Profile view and update
- Payment-flow drafts and transactions
- Rule-based risk analysis
- Guardian contacts and review requests
- Learning progress and quiz scores
- Dashboard and filtered transaction history
- CSV export

The backend must validate input with Zod or an equivalent schema system, enforce authentication and per-user ownership, return typed error responses, rate-limit sensitive endpoints, and avoid logging personal payment details or credentials.

## Database requirements

Supabase PostgreSQL is the recommended deployment-compatible database for this project. Credentials are not configured in the repository.

Required logical entities:

- `profiles`
- `payment_transactions`
- `analysis_results`
- `trusted_contacts`
- `guardian_review_requests`
- `learning_modules`
- `learning_progress`
- `payment_drafts`

Recommended relationships:

- Every profile owns one or more transactions and drafts.
- Every transaction optionally references one analysis result.
- Trusted contacts belong to a profile.
- Guardian review requests belong to both the owner and a trusted contact.
- Learning progress belongs to a profile and module.

Database access must use server-only credentials and enforce row ownership in application queries and/or PostgreSQL RLS policies.

Because external credentials are unavailable, the first implementation pass can provide the integration structure and a documented local fallback. It must not be described as live Supabase or live authentication until real environment variables are supplied and tested.

## Security considerations

- Never collect or store UPI PINs, OTPs, bank passwords, or real account credentials.
- Never claim that a payment was made or verified.
- Label risk analysis explicitly as an illustrative rule-based demo.
- Store no secrets in `NEXT_PUBLIC_*` variables or browser code.
- Hash passwords if custom authentication is added.
- Prefer secure, HTTP-only session cookies.
- Prevent cross-user transaction and guardian access.
- Apply server-side validation and ownership checks to every mutation.
- Add rate limiting to authentication and sensitive actions.
- Escape user-supplied values and avoid raw HTML or unsafe SQL.
- Delete or revoke obsolete sessions.

## Implementation plan

1. Add a server-side domain layer for payment direction and rule-based risk analysis.
2. Add Supabase configuration scaffolding and database migrations.
3. Add API route handlers with validation and clear configuration states.
4. Replace demo-only persistence with authenticated server persistence when credentials are available.
5. Add a local demo fallback for development without false claims of external connectivity.
6. Introduce the full payment state machine and persistent drafts.
7. Connect transaction history, guardian actions, learning progress, and profile settings to typed API responses.
8. Add tests for direction, risk rules, authorization, filtering, ownership, and validation.
9. Run type checking and production build.
10. Document setup and deployment in the README and API documentation.
