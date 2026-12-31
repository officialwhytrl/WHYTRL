# WHYTRL Platform

**WHYTRL — Why Technology And Research Labs**

The official WHYTRL website and platform codebase: a bilingual (EN / বাংলা)
company site with an admin panel, Google + Microsoft login, and
human-vs-bot protection — built as a professional monorepo that deploys
to **Vercel** or **Render** from the same code.

> Ask কেন? Build কীভাবে।

CI: https://github.com/officialwhytrl/WHYTRL/actions/workflows/ci.yml

## What's inside

| Area | Details |
| --- | --- |
| Public website | Multi-page company site: home (hero, About, Team, Work, Services, Courses, FAQ, Contact), `/products` + per-product pages (Cyberlocked, FIDARAR AI, FIDARAR Business, URDHO), `/services`, `/courses` (186 subjects, 132 real logos), `/company` + team/careers/newsroom, `/support`, `/contact`, `/security`, `/developers`, `/privacy`, `/terms`, `/search`, custom 404. Mega-menu header, site search with suggestions, dark/light mode, sitemap + robots + JSON-LD |
| Languages | English / বাংলা toggle with equal-size segments, persisted across pages |
| Login | Google and Microsoft Entra ID via Auth.js — WHYTRL never stores passwords |
| Admin panel | `/admin` — dashboard, enquiries, users & roles, courses, security & audit logs |
| Roles | `USER` → `ADMIN` → `SUPER_ADMIN`, enforced server-side on every page/API |
| Bot protection | Cloudflare Turnstile (server-verified) on login + enquiry form, honeypot, rate limiting |
| Database | PostgreSQL via Prisma (users, sessions, enquiries, courses, audit logs, security events) |
| Deployment | Vercel (`apps/web` root) or Render Blueprint (`render.yaml` + PostgreSQL) |

## Repository structure

```text
whytrl-platform/
├── apps/
│   └── web/                  # Next.js 15 (App Router, TypeScript)
│       ├── prisma/           # schema, migrations, seed (course catalogue)
│       ├── public/assets/    # brand logos + 131 course logo files (real files)
│       └── src/
│           ├── app/          # routes: /, /login, /admin/*, /api/*
│           ├── components/   # site sections, auth, admin controls
│           ├── data/         # team, services, courses, roadmap, FAQs
│           └── lib/          # auth, authz, db, env, security/*
├── packages/
│   └── shared/               # RBAC roles + Zod validation schemas
├── docs/
│   ├── DEPLOYMENT.md         # exact Vercel / Render / OAuth / Turnstile steps
│   └── SECURITY.md           # security model and operations
├── render.yaml               # Render Blueprint (web service + PostgreSQL)
├── Dockerfile                # optional container image
└── .env.example              # every environment variable, documented
```

## Quick start (local)

```bash
npm install
cp .env.example apps/web/.env.local   # then fill in values (see docs)
npm run db:migrate                    # needs DATABASE_URL
npm run db:seed                       # loads the 186-course catalogue
npm run dev                           # http://localhost:3000
```

The public site runs without any secrets. Login, the admin panel and
enquiry storage activate as you configure the environment variables —
each missing piece is reported clearly instead of failing silently.

### Scripts (from repo root)

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the web app in development |
| `npm run build` | Production build (includes `prisma generate`) |
| `npm run start` | Start the production server |
| `npm run lint` | ESLint (Next.js rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Vitest unit tests (RBAC, validation, Turnstile, rate limit, login gate) |
| `npm run db:migrate` | Create/apply a dev migration |
| `npm run db:deploy` | Apply migrations in production |
| `npm run db:seed` | Seed the course catalogue |
| `npm run db:studio` | Open Prisma Studio |

## Becoming the first admin

1. Set `ADMIN_EMAILS=officialwhytrl@gmail.com` (comma-separated for more).
2. Deploy with Google and/or Microsoft OAuth configured.
3. Sign in once at `/login` with that account — it is promoted to
   `SUPER_ADMIN` automatically. Then open `/admin`.

## Security model (summary)

- **Auth:** Auth.js database sessions, HttpOnly/Secure/SameSite cookies,
  OAuth only (Google/Microsoft) — no password database to leak.
- **Authorization:** middleware redirects anonymous visitors; every admin
  page and API route re-checks session + role on the server.
- **Human verification:** Turnstile tokens are verified server-side with
  Cloudflare before login can start and before an enquiry is stored.
  The login flow additionally requires a short-lived signed gate cookie,
  so bots cannot call the OAuth endpoints directly.
- **Abuse controls:** per-IP rate limiting, honeypot field, payload size
  guard, Zod validation, same-origin checks on custom POST routes.
- **Headers:** CSP, HSTS, frame denial, referrer/permissions policies.
- **Audit:** sign-ins, role changes, enquiry events and security events
  are logged (IPs only as one-way hashes).

Full details: [docs/SECURITY.md](docs/SECURITY.md).

## Phase 2 features

- **Command palette** (Ctrl/Cmd+K): search pages/products/services/courses
  plus quick actions (theme, language, contact, login, admin, saved).
- **Site assistant**: floating help widget answering from real site data
  (FAQ, products, services, courses, contact/login) in EN/বাংলা. It is
  honestly labelled and routes unknown questions to WhatsApp/email. To
  plug in a real AI provider later, set `AI_PROVIDER_API_KEY` (and
  optionally `AI_PROVIDER_MODEL`) and implement the provider call in
  `apps/web/src/lib/assistant.ts` — the widget and site-knowledge
  fallback stay unchanged. No key = site-knowledge answers only.
- **PWA**: manifest + service worker with `/offline` fallback and install
  prompt. `/admin`, `/api`, `/login`, `/account` are never cached. Square
  192/512 (+ maskable) PNG icons were added in Phase 4.
- **Account page** (`/account`), **newsletter** (footer/newsroom signup,
  stored subscribers, hashed-token unsubscribe, admin list — sending needs
  an email provider later), **insights** articles, **accessibility**
  statement + reading settings, **cookie notice** (essential cookies
  only), **page feedback** with admin list, **saved** courses/products
  (localStorage), **status**, **changelog** and human **sitemap** pages,
  share buttons and print styles.

## Phase 3 features

- **Admin analytics** (`/admin/analytics`): KPI cards, 30-day SVG charts
  with table fallbacks, top feedback pages, aggregate search terms,
  config status, CSV exports (enquiries/subscribers/feedback/tickets/
  bookings, formula-injection-safe, audited).
- **CMS-lite** (`/admin/content`): news/insight posts with EN/বাংলা
  fields, draft/published, scheduled publishing, revision history;
  published posts merge into `/company/newsroom` and `/insights`.
- **Support tickets** (`/support/tickets`): reference-code tickets with
  status lookup, admin queue (`/admin/tickets`) with priority/reply notes.
- **Consultation requests** (`/book` + `/admin/bookings`): honest
  request flow, never a fake confirmed booking.
- **Privacy center** (`/account/privacy`): JSON data export, delete own
  enquiries/tickets, account-deletion request (admin-reviewed), consent
  summary. **Sessions** (`/account/sessions`): list/revoke DB sessions.
- **Public API v1**: `GET /api/v1/health`, `/api/v1/products`,
  `/api/v1/courses` (search/category/pagination), OpenAPI at
  `/api/openapi.json`, interactive explorer on `/developers`.
  Read-only, no API key, 120 req/min/IP.
- **Discovery**: RSS `/feed.xml`, `/llms.txt`, `/humans.txt`,
  `/.well-known/security.txt`, help center `/help`, press & brand kit
  `/company/press`.
- **Announcement banner** managed in `/admin/settings`;
  **privacy-first search analytics** (aggregate counts only, no identity).

## Phase 4 features

- **Developer API keys** (`/account/api-keys`): scoped keys
  (`read:courses`, `read:products`) for API v1, shown once, stored hashed,
  600 req/min with a key vs 120 anonymous; invalid/revoked keys get 401,
  missing scope 403. Admin oversight at `/admin/api-keys`. All audited.
- **Signed webhooks** (`/admin/webhooks`): HMAC-SHA256-signed deliveries
  for `enquiry.created`, `ticket.created`, `booking.created`,
  `subscriber.created`, via a DB outbox with backoff retries, delivery
  log and "process now". Retries run from `/api/cron/webhooks`
  (`Authorization: Bearer $CRON_SECRET`; fails closed when unset).
  HTTPS-only with an SSRF guard (localhost/private/link-local blocked).
- **Admin notifications**: bell in the admin header with unread count,
  SSE stream (`/api/admin/notifications/stream`) + polling fallback,
  per-admin read state; created on new enquiry/ticket/booking/
  subscriber/feedback.
- **TOTP two-factor** (`/account/security`): RFC 6238 authenticator
  enrolment (manual entry + otpauth link), recovery codes (hashed, shown
  once), and a per-session step-up gate (`/admin/verify`) for admins with
  2FA enabled. Secrets are AES-256-GCM-encrypted at rest.
- **Course detail pages** (`/courses/<slug>`, all 186): logo, category,
  related courses, ask-prefill to `/contact`, share buttons, honest
  Course JSON-LD (no price/duration claims), sitemap entries. Each page
  lists free PDFs & learning resources (444 verified links to official
  documentation and legally-free PDFs/books at their original publishers,
  never mirrored) with an in-page PDF viewer, plus a WHYTRL course
  outline PDF generated per course at `/api/courses/<slug>/outline.pdf`.
- **Applications**: general career application
  (`/company/careers/apply` — explicitly no open roles claimed) and
  partner application (`/partners`), stored with admin review
  (`/admin/applications`), Turnstile/honeypot/rate-limited.
- **Quote estimator** (`/quote`): interactive scope selector producing an
  honest effort range in days/weeks — explicitly not a price; submitting
  sends an enquiry with the estimate summary attached. EN/বাংলা.
- **SEO/health**: Product/Course/Article/Breadcrumb/FAQ/Organization/
  WebSite JSON-LD, canonicals on public pages, `/api/health` extended
  with boolean configuration checks.
- **Performance/PWA**: assistant + command palette lazy-loaded via dynamic
  import, `next/image` for brand/course logos, square PWA icons
  (192/512/maskable) padded from the original logo.

New env var: `CRON_SECRET` (see `.env.example`). Apply the Phase 4
migration (`20261231020000_phase4`) with `npm run db:deploy` before use.

## Deployment (summary)

- **Vercel:** import the repo, set Root Directory to `apps/web`, add env
  vars, deploy. Database: Neon/Supabase Postgres.
- **Render:** New → Blueprint → this repo (`render.yaml` creates the web
  service + PostgreSQL), fill the `sync: false` env vars, deploy.

Exact step-by-step instructions, OAuth redirect URIs and the env var
table: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Contact

- Email: officialwhytrl@gmail.com
- Email: officialwhytrl@gmail.com
- Dhaka, Bangladesh

All product names and logos in the course catalogue belong to their
respective owners.
