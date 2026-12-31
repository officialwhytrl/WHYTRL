# WHYTRL Platform — Deployment Guide

This guide explains how to run the WHYTRL platform locally and deploy it to
**Vercel** or **Render**.

The codebase is a monorepo:

```text
whytrl-platform/
├── package.json          # root package.json, npm workspaces + shared scripts
├── render.yaml           # Render Blueprint: Node web service + PostgreSQL
├── docs/
│   ├── DEPLOYMENT.md     # this file
│   └── SECURITY.md
└── apps/
    └── web/              # Next.js 15 (TypeScript, App Router) application
        └── prisma/
            └── schema.prisma
```

Key facts to remember throughout this guide:

- **Local development URL:** `http://localhost:3000`
- **Google OAuth callback:** `/api/auth/callback/google`
- **Microsoft OAuth callback:** `/api/auth/callback/microsoft-entra-id`
- **Admin panel:** `/admin`
- **Health check:** `/api/health`
- **Vercel Root Directory:** `apps/web`
- **Prisma schema:** `apps/web/prisma/schema.prisma`

> **Golden rule:** never commit real secrets to Git. Every value in this
> guide that looks like `<...>` is a placeholder you replace in your local
> `.env` file or in the Vercel / Render dashboard — never in source code.

---

## 1. Prerequisites

Install / create the following before you start:

| Requirement | Notes |
|---|---|
| Node.js 20 LTS or newer | Check with `node --version`. Use the version pinned in the repo if one is specified (e.g. in `package.json` `engines` or `.nvmrc`). |
| npm | Ships with Node.js. Check with `npm --version`. The repo uses npm workspaces. |
| Git | Check with `git --version`. |
| A PostgreSQL database | Local Docker/Postgres, or a hosted database from Neon, Supabase, or Render (see §7). |
| A Google account | For the Google Cloud OAuth client (see §4). |
| A Microsoft account / tenant | For the Microsoft Entra ID app registration (see §5). A free Microsoft 365 / Azure account works. |
| A Cloudflare account | For the Turnstile widget (see §6). The free plan is enough. |
| A Vercel and/or Render account | For deployment (see §8 and §9). Free tiers are enough to start. |
| The WHYTRL GitHub repository | You will import/connect this repo in Vercel or Render. |

You do **not** need to buy anything to get a first deployment working.

---

## 2. Local setup

### 2.1 Clone and install

```bash
git clone <your-whytrl-repository-url>
cd whytrl-platform
npm install
```

`npm install` at the repository root installs dependencies for all
workspaces, including `apps/web`.

### 2.2 Create your local environment file

Copy the example env file if one exists, otherwise create
`apps/web/.env.local`:

```bash
# If the repo provides an example:
cp apps/web/.env.example apps/web/.env.local

# Otherwise create the file manually:
touch apps/web/.env.local
```

Fill in every variable from the table in §3. For local development the
URL values are:

```bash
AUTH_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Generate a strong `AUTH_SECRET` locally (never reuse a production secret
for local development, and never share it):

```bash
# macOS / Linux / Git Bash
openssl rand -base64 32

# Or with Node.js (works everywhere)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 2.3 Prepare the database

Point `DATABASE_URL` (and `DIRECT_URL` if you use a pooled connection —
see §7) at your PostgreSQL database, then run:

```bash
npm run db:generate   # generate the Prisma client
npm run db:migrate    # create/apply migrations in development
npm run db:seed       # optional: seed initial data
```

### 2.4 Run the app

From the repository root:

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

### 2.5 Root scripts reference

All of these are run from the repository root:

| Script | What it does |
|---|---|
| `npm run dev` | Start the Next.js development server (http://localhost:3000). |
| `npm run build` | Production build of `apps/web`. |
| `npm run start` | Start the production server after a build. |
| `npm run lint` | Lint the codebase. |
| `npm run typecheck` | Run TypeScript type checking. |
| `npm run test` | Run the test suite. |
| `npm run db:generate` | Generate the Prisma client from `apps/web/prisma/schema.prisma`. |
| `npm run db:migrate` | Create and apply a new migration (development only). |
| `npm run db:deploy` | Apply existing migrations (`prisma migrate deploy`) — use this in production/CI. |
| `npm run db:seed` | Seed the database with initial data. |

Before every deploy, it is good practice to run locally:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

---

## 3. Environment variables

Set these in `apps/web/.env.local` for local development, and in the
Vercel / Render dashboard for production. **Do not** put real values in
Git, in this document, or in chat messages.

| Name | Required? | Where to obtain it | Example placeholder |
|---|---|---|---|
| `DATABASE_URL` | Yes | Your PostgreSQL provider (Neon / Supabase / Render Postgres / local Postgres). Use the pooled connection string if your provider offers one. | `postgresql://<user>:<password>@<host>:5432/<database>?sslmode=require` |
| `DIRECT_URL` | Optional | Same provider as `DATABASE_URL`, but the **direct (non-pooled)** connection string. Needed for migrations when `DATABASE_URL` goes through a connection pooler (e.g. Neon pooled, Supabase PgBouncer). If you don't use pooling, you may omit it or set it equal to `DATABASE_URL`. | `postgresql://<user>:<password>@<direct-host>:5432/<database>?sslmode=require` |
| `AUTH_SECRET` | Yes | Generate it yourself: `openssl rand -base64 32`. Use a **different** value for local, Vercel, and Render. | `<32-byte-random-base64-string>` |
| `AUTH_URL` | Optional | The canonical public URL of the deployed app. Recommended in production so Auth.js builds correct callback URLs. Locally: `http://localhost:3000`. | `https://<your-domain>` |
| `AUTH_GOOGLE_ID` | Yes, for Google sign-in | Google Cloud Console → APIs & Services → Credentials → your OAuth 2.0 Client ID (see §4). | `<something>.apps.googleusercontent.com` |
| `AUTH_GOOGLE_SECRET` | Yes, for Google sign-in | Same Google Cloud credential — the client secret shown when you create/download the client. | `<google-client-secret>` |
| `AUTH_MICROSOFT_ENTRA_ID_ID` | Yes, for Microsoft sign-in | Microsoft Entra admin center → App registrations → your app → Overview → **Application (client) ID** (see §5). | `<application-client-id-guid>` |
| `AUTH_MICROSOFT_ENTRA_ID_SECRET` | Yes, for Microsoft sign-in | Same app registration → Certificates & secrets → client secret **Value** (copy it immediately; it is shown only once). | `<microsoft-client-secret-value>` |
| `AUTH_MICROSOFT_ENTRA_ID_ISSUER` | Yes, for Microsoft sign-in | Built from your tenant ID: `https://login.microsoftonline.com/<tenant-id>/v2.0`. Find the tenant ID under Entra ID → Overview, or in your app registration's Overview (**Directory (tenant) ID**). | `https://login.microsoftonline.com/<tenant-id>/v2.0` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Yes | Cloudflare dashboard → Turnstile → your widget → **Site Key** (see §6). This one is public and is sent to the browser. | `<turnstile-site-key>` |
| `TURNSTILE_SECRET_KEY` | Yes | Cloudflare dashboard → Turnstile → your widget → **Secret Key**. Server-side only — never expose it in the browser. | `<turnstile-secret-key>` |
| `ADMIN_EMAILS` | Yes (to bootstrap the first admin) | You decide this: a comma-separated allowlist of email addresses. Anyone signing in with one of these emails is promoted to `SUPER_ADMIN` on first sign-in. | `<admin1@example.com>,<admin2@example.com>` |
| `NEXT_PUBLIC_SITE_URL` | Yes | The public URL of the site, used for canonical links/metadata. Locally `http://localhost:3000`; in production your real domain, with no trailing slash. | `https://<your-domain>` |
| `CRON_SECRET` | Yes, for webhook retries | Generate it yourself: `openssl rand -hex 32`. Your scheduler sends it as `Authorization: Bearer <CRON_SECRET>` to `/api/cron/webhooks` (e.g. every minute). If unset, the cron endpoint fails closed (503) and webhook retries only run via the admin "process now" button. | `<64-char-hex-string>` |

Notes:

- Variables starting with `NEXT_PUBLIC_` are embedded in the browser
  bundle. Never put a secret in a `NEXT_PUBLIC_` variable.
- `ADMIN_EMAILS`: no spaces are required, but spaces after commas are
  fine to avoid — keep it simple: `a@example.com,b@example.com`. Use the
  exact email address the person will sign in with via Google or
  Microsoft.
- After changing any environment variable in Vercel or Render, you must
  **redeploy** for the change to take effect (see §10).

---

## 4. Google Cloud OAuth client setup

Goal: obtain `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`.

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
   and sign in with the Google account that will own the WHYTRL project.
2. Create a project (top bar → project picker → **New Project**), e.g.
   name it `whytrl-platform`, then select it.
3. Configure the consent screen first:
   **APIs & Services → OAuth consent screen**.
   - User type: **External** (so anyone with a Google account can sign in).
   - App name: `WHYTRL` (what users see on the consent screen).
   - User support email and developer contact email: use your team email.
   - Scopes: the defaults (`openid`, `email`, `profile`) are enough.
   - While the app is in **Testing** status, only email addresses you add
     as **Test users** can sign in. Add your team members' emails there,
     and click **Publish app** when you are ready for the public.
4. Create the client:
   **APIs & Services → Credentials → Create Credentials → OAuth client ID**.
   - Application type: **Web application**.
   - Name: e.g. `WHYTRL Web`.
5. Under **Authorized redirect URIs**, add **every** environment you use.
   The path is always `/api/auth/callback/google`:

   | Environment | Redirect URI to add |
   |---|---|
   | Local development | `http://localhost:3000/api/auth/callback/google` |
   | Vercel (production) | `https://<your-project>.vercel.app/api/auth/callback/google` |
   | Render (production) | `https://<your-service>.onrender.com/api/auth/callback/google` |
   | Custom domain | `https://<your-domain>/api/auth/callback/google` |

   Add all of them now — Google allows multiple redirect URIs on one
   client, so local, Vercel, Render, and your custom domain can share a
   single OAuth client. (Using separate clients per environment is also
   fine, but then each environment needs its own ID/secret pair.)
6. Optionally add **Authorized JavaScript origins** for the same hosts
   (origin only, no path), e.g. `http://localhost:3000`,
   `https://<your-domain>`.
7. Click **Create**. Copy the **Client ID** into `AUTH_GOOGLE_ID` and the
   **Client secret** into `AUTH_GOOGLE_SECRET` in each environment.

Common mistake: a trailing slash or `http` vs `https` mismatch causes
`redirect_uri_mismatch`. The URI must match **exactly**.

---

## 5. Microsoft Entra ID app registration

Goal: obtain `AUTH_MICROSOFT_ENTRA_ID_ID`,
`AUTH_MICROSOFT_ENTRA_ID_SECRET`, and `AUTH_MICROSOFT_ENTRA_ID_ISSUER`.

1. Go to the [Microsoft Entra admin center](https://entra.microsoft.com/)
   (or the Azure Portal → Microsoft Entra ID) and sign in.
2. Go to **Identity → Applications → App registrations → New registration**.
3. Fill in:
   - **Name:** `WHYTRL Platform` (shown to users on the consent screen).
   - **Supported account types:** choose based on who should sign in:
     - *Accounts in this organizational directory only* — only your own
       Microsoft tenant (good for a private/internal deployment).
     - *Accounts in any organizational directory* — any work/school
       Microsoft account.
     - *Accounts in any organizational directory and personal Microsoft
       accounts* — widest option; use this if the public should be able
       to sign in with personal Outlook/Hotmail accounts.
     - If you choose a multi-tenant or personal-accounts option, check
       what issuer value your setup expects; for a single tenant the
       issuer is `https://login.microsoftonline.com/<tenant-id>/v2.0`
       (see step 7).
   - **Redirect URI:** platform **Web**, value:
     `http://localhost:3000/api/auth/callback/microsoft-entra-id`
     (you will add the production URIs in step 5).
4. Click **Register**. On the app's **Overview** page, copy:
   - **Application (client) ID** → `AUTH_MICROSOFT_ENTRA_ID_ID`
   - **Directory (tenant) ID** → used to build the issuer in step 7.
5. Add the remaining redirect URIs:
   **Authentication → Add a platform / Web → Redirect URIs**. The path is
   always `/api/auth/callback/microsoft-entra-id`:

   | Environment | Redirect URI to add |
   |---|---|
   | Local development | `http://localhost:3000/api/auth/callback/microsoft-entra-id` |
   | Vercel (production) | `https://<your-project>.vercel.app/api/auth/callback/microsoft-entra-id` |
   | Render (production) | `https://<your-service>.onrender.com/api/auth/callback/microsoft-entra-id` |
   | Custom domain | `https://<your-domain>/api/auth/callback/microsoft-entra-id` |

   On the same Authentication page, make sure **ID tokens** (under
   implicit grant / hybrid flows) is enabled if your Auth.js setup
   requires it, and leave access tokens off unless needed.
6. Create a client secret:
   **Certificates & secrets → Client secrets → New client secret**.
   - Description: e.g. `whytrl-web-production`.
   - Expiry: pick the longest your policy allows and **note the expiry
     date** — when it expires, Microsoft sign-in breaks until you create
     a new secret and update `AUTH_MICROSOFT_ENTRA_ID_SECRET`.
   - Click **Add** and immediately copy the secret **Value** (not the
     Secret ID) into `AUTH_MICROSOFT_ENTRA_ID_SECRET`. It is shown only
     once.
7. Set the issuer:

   ```bash
   AUTH_MICROSOFT_ENTRA_ID_ISSUER=https://login.microsoftonline.com/<tenant-id>/v2.0
   ```

   Replace `<tenant-id>` with the Directory (tenant) ID from step 4.
8. API permissions: the defaults (`openid`, `profile`, `email`,
   `User.Read`) are sufficient for sign-in. If your tenant requires
   admin consent, grant it under **API permissions → Grant admin
   consent**.

---

## 6. Cloudflare Turnstile widget setup

Goal: obtain `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.
Turnstile is the human-vs-bot check on public forms (e.g. enquiries).

1. Go to the [Cloudflare dashboard](https://dash.cloudflare.com/) and
   sign in (create a free account if needed; you do not need to move
   your DNS to Cloudflare just to use Turnstile).
2. In the left sidebar, open **Turnstile** → **Add widget**
   (on some accounts: **Application Security → Turnstile**).
3. Fill in:
   - **Widget name:** e.g. `whytrl-web`.
   - **Hostnames:** add **every** hostname where forms will be used
     (hostname only — no `https://`, no path, no port):
     - `localhost` (for local development)
     - `<your-project>.vercel.app`
     - `<your-service>.onrender.com`
     - `<your-domain>` (and `www.<your-domain>` if you use it)
   - **Widget mode:** **Managed** is the recommended default.
4. Click **Create**. Copy:
   - **Site Key** → `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   - **Secret Key** → `TURNSTILE_SECRET_KEY`
5. If you add a new domain later, edit the widget and add the hostname,
   otherwise Turnstile will refuse to render/verify on that domain.

> Cloudflare also publishes test keys that always pass/fail, which are
> handy for automated tests. Never use test keys in production.

---

## 7. Database options and migrations

The app uses **Prisma + PostgreSQL**. The schema lives at
`apps/web/prisma/schema.prisma`.

### 7.1 Choose a database

| Option | Good for | Notes |
|---|---|---|
| **Neon** | Vercel deployments, free tier, serverless | Gives you a pooled connection string (host contains `-pooler`) for `DATABASE_URL` and a direct string for `DIRECT_URL`. Append `?sslmode=require` if not already present. |
| **Supabase** | Free tier, dashboard, also on Vercel/Render | Use the **Transaction pooler** string (port `6543`) for `DATABASE_URL` and the **direct/session** string (port `5432`) for `DIRECT_URL`. |
| **Render Postgres** | Render deployments | Provisioned automatically by the `render.yaml` Blueprint. Use the **Internal Database URL** for the Render web service (same region, faster, no egress cost); use the External URL only for connecting from your laptop. |
| **Local Postgres / Docker** | Local development | e.g. `postgresql://postgres:<password>@localhost:5432/whytrl`. No pooling, so `DIRECT_URL` can be omitted. |

Whichever you choose, copy the connection string(s) into `DATABASE_URL`
(and `DIRECT_URL` when pooling) — see §3.

**Why `DIRECT_URL` exists:** Prisma migrations need a direct database
connection; connection poolers (PgBouncer-style) can break them. Runtime
queries use `DATABASE_URL` (pooled is fine and preferred on serverless);
migrations use `DIRECT_URL` when it is set.

### 7.2 Migration commands

Run from the repository root:

```bash
# Development: create a new migration after changing schema.prisma
npm run db:migrate

# Production / CI: apply existing migrations only (no prompts, no new files)
npm run db:deploy

# Regenerate the Prisma client after schema changes
npm run db:generate

# Seed initial data (safe to re-run only if the seed script is idempotent — check before running in production)
npm run db:seed
```

Under the hood `db:deploy` runs `prisma migrate deploy` against
`apps/web/prisma/schema.prisma`.

Rules of thumb:

- **Never** run `db:migrate` against production; use `db:deploy`.
- Run `db:deploy` **before or during** each production release that
  includes schema changes, and back up the database first if your
  provider supports backups/snapshots.
- Commit the generated migration files under
  `apps/web/prisma/migrations/` to Git — they are part of the codebase.

---

## 8. Deploying to Vercel

1. Push the repository to GitHub.
2. Go to [vercel.com](https://vercel.com/), sign in, and click
   **Add New → Project**.
3. **Import** the WHYTRL repository.
4. Configure the project:
   - **Framework Preset:** Next.js (auto-detected).
   - **Root Directory:** click **Edit** and set it to **`apps/web`**.
     This is the most important step for this monorepo — without it,
     Vercel will look for the Next.js app in the wrong place.
   - **Build Command / Install Command / Output Directory:** leave the
     defaults unless the repo documents otherwise. Vercel detects the
     workspace root for installs.
5. Add **Environment Variables** (Production, and Preview if you want
   preview deployments to work): every variable from §3, with
   production values, e.g.:

   ```bash
   AUTH_URL=https://<your-project>.vercel.app
   NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app
   ```

   (Update these to your custom domain later, in step 8.)
6. Click **Deploy** and wait for the build to finish.
7. Apply database migrations against the production database (from your
   laptop, with production `DATABASE_URL`/`DIRECT_URL` set in your shell,
   or via CI):

   ```bash
   npm run db:deploy
   npm run db:seed   # first deploy only, if seeding is needed
   ```

   > Tip: if your build pipeline already runs `db:deploy`, don't run it
   > twice — check the repo's build script first.
8. **Custom domain (optional but recommended):**
   Project → **Settings → Domains → Add** → enter `<your-domain>`, then
   create the DNS records Vercel shows you at your registrar. Once the
   domain is verified:
   - Update `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` to
     `https://<your-domain>` and redeploy.
   - Add `https://<your-domain>/api/auth/callback/google` to Google
     (§4) and `https://<your-domain>/api/auth/callback/microsoft-entra-id`
     to Microsoft Entra (§5).
   - Add `<your-domain>` to the Turnstile widget hostnames (§6).
9. Run the post-deploy checklist in §11.

Preview deployments: each pull request gets a unique
`https://<project>-<hash>.vercel.app` URL. OAuth sign-in will not work
on preview URLs unless that exact redirect URI is registered with
Google/Microsoft, so test sign-in on production or locally.

---

## 9. Deploying to Render

The repository root contains **`render.yaml`**, a Render Blueprint that
defines a Node web service plus a PostgreSQL database.

1. Push the repository to GitHub (make sure `render.yaml` is committed).
2. Go to [render.com](https://render.com/), sign in, and click
   **New → Blueprint**.
3. Connect the WHYTRL repository. Render reads `render.yaml` and shows
   the resources it will create (web service + PostgreSQL). Review the
   names/plans/region, then click **Apply**.
4. Set environment variables: open the web service →
   **Environment** tab. Some values may be wired automatically by the
   Blueprint (e.g. `DATABASE_URL` from the Render Postgres instance);
   fill in the rest from §3 yourself:

   ```bash
   AUTH_URL=https://<your-service>.onrender.com
   NEXT_PUBLIC_SITE_URL=https://<your-service>.onrender.com
   ```

   Plus `AUTH_SECRET`, the Google and Microsoft credentials, the
   Turnstile keys, and `ADMIN_EMAILS`.
5. Trigger a deploy (**Manual Deploy → Deploy latest commit**) if one
   didn't start automatically, and watch the logs until the service is
   **Live**.
6. Apply database migrations. Options:
   - If `render.yaml` defines a pre-deploy/release command that runs
     migrations, it happens automatically on each deploy.
   - Otherwise, run it from your laptop using the database's
     **External Database URL** as `DATABASE_URL`/`DIRECT_URL`:

     ```bash
     npm run db:deploy
     npm run db:seed   # first deploy only, if seeding is needed
     ```

   - Or open the service's **Shell** tab on Render (paid plans) and run
     the migration command there.
7. **Health check:** the service's health check path should be
   **`/api/health`** (set in `render.yaml` and/or under
   Service → Settings → Health Check Path). Verify manually:

   ```bash
   curl https://<your-service>.onrender.com/api/health
   ```

   You should get a successful (HTTP 200) response. If the health check
   fails, Render will keep the old version running / mark deploys failed.
8. **Custom domain (optional but recommended):**
   Service → **Settings → Custom Domains → Add Custom Domain** → enter
   `<your-domain>`, create the DNS records Render shows you, and wait
   for the TLS certificate to be issued. Then:
   - Update `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` to
     `https://<your-domain>` and redeploy.
   - Add `https://<your-domain>/api/auth/callback/google` to Google
     (§4) and `https://<your-domain>/api/auth/callback/microsoft-entra-id`
     to Microsoft Entra (§5).
   - Add `<your-domain>` to the Turnstile widget hostnames (§6).
9. Run the post-deploy checklist in §11.

> Note: on Render's free tier the web service may spin down when idle,
> so the first request after a quiet period can be slow. That is normal
> and not a deployment failure.

---

## 10. Updating and redeploying

### Normal code update

1. Make your change on a branch, run `npm run lint`,
   `npm run typecheck`, and `npm run test` locally.
2. If you changed `apps/web/prisma/schema.prisma`, run
   `npm run db:migrate` locally and commit the new migration files.
3. Merge/push to the branch connected to Vercel/Render (usually `main`).
   Both platforms auto-deploy on push if auto-deploy is enabled.
4. If the release includes migrations, ensure `npm run db:deploy` runs
   against production (via the platform's release/pre-deploy step, CI,
   or manually as in §8/§9) — ideally before the new code starts
   serving traffic, or in the same release window.
5. Watch the deploy logs, then check `/api/health` and the homepage.

### Environment variable changes

Changing a variable in the Vercel or Render dashboard does **not**
affect the currently running deployment. After any change:

- **Vercel:** Deployments → ⋯ on the latest deployment → **Redeploy**
  (or push a new commit).
- **Render:** **Manual Deploy → Deploy latest commit** (or
  **Restart service** for runtime-only variables, if offered).

Remember: `NEXT_PUBLIC_*` values are baked in at **build** time, so they
always need a fresh build/redeploy.

### Rolling back

- **Vercel:** Deployments → choose a previous successful deployment →
  **Promote to Production**.
- **Render:** Events / Deploys → **Rollback** to a previous deploy.
- Database migrations are **not** automatically rolled back. If a
  migration caused the problem, restore from a backup or write a
  follow-up migration that reverses it. Prefer additive, backward-
  compatible migrations (add columns before removing old ones) so old
  and new code can both run during a deploy.

---

## 11. Post-deploy checklist

Run through this after the first deploy and after any auth/domain change:

- [ ] Homepage loads over HTTPS with no console errors.
- [ ] `GET /api/health` returns HTTP 200.
- [ ] **First admin sign-in:** sign in with Google or Microsoft using an
      email listed in `ADMIN_EMAILS`. Confirm you are promoted to
      `SUPER_ADMIN` and can open `/admin`.
- [ ] **Non-admin denial:** sign in with an account that is *not* in
      `ADMIN_EMAILS` (or sign out) and confirm `/admin` is denied
      (redirected or shown an access-denied page) — never the admin UI.
- [ ] Google sign-in completes without `redirect_uri_mismatch`.
- [ ] Microsoft sign-in completes without redirect/consent errors.
- [ ] **Turnstile:** open a public form (e.g. the enquiry form) and
      confirm the Turnstile widget renders and passes.
- [ ] **Test enquiry:** submit a test enquiry end-to-end and confirm it
      is stored and visible where expected (e.g. in `/admin`), then
      delete the test entry.
- [ ] Submitting a form with Turnstile blocked/incomplete is rejected.
- [ ] `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` match the live domain
      exactly (https, no trailing slash).
- [ ] Custom domain (if any) has a valid TLS certificate and redirects
      `www` ↔ apex the way you intend.
- [ ] No secrets are visible in the browser (check page source /
      network tab for anything other than the `NEXT_PUBLIC_` values).

---

## 12. Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Google: `Error 400: redirect_uri_mismatch` | The exact callback URL isn't registered, or http/https / trailing slash differs. | Add the exact URI `https://<your-domain>/api/auth/callback/google` in Google Cloud Console (§4). Wait a few minutes for propagation. |
| Microsoft: `AADSTS50011` redirect URI mismatch | Callback URL not registered in the app registration. | Add `https://<your-domain>/api/auth/callback/microsoft-entra-id` under Authentication → Web redirect URIs (§5). |
| Microsoft sign-in suddenly broke after months | Client secret expired. | Create a new secret (§5 step 6), update `AUTH_MICROSOFT_ENTRA_ID_SECRET`, redeploy. Note the new expiry date. |
| Google sign-in works for you but not others | OAuth consent screen still in **Testing** mode. | Add test users, or publish the app (§4 step 3). |
| Turnstile widget doesn't render / always fails | Current hostname not in the widget's hostname list, or wrong site/secret key pair. | Add the hostname in Cloudflare (§6); confirm `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` come from the same widget; redeploy after changes. |
| `Can't reach database server` / Prisma `P1001` | Wrong `DATABASE_URL`, database paused/asleep, or SSL required but not enabled. | Re-copy the connection string from the provider; ensure `?sslmode=require` where required; check the database is running. On Render, prefer the Internal Database URL from the web service. |
| Migrations fail with pooler/PgBouncer errors | `prisma migrate deploy` running through a pooled connection. | Set `DIRECT_URL` to the direct (non-pooled) connection string (§7.1) and re-run `npm run db:deploy`. |
| Vercel build fails: app not found / no Next.js detected | Root Directory not set for the monorepo. | Set **Root Directory** to `apps/web` (§8 step 4) and redeploy. |
| Env var change has no effect | Running deployment still uses old values; `NEXT_PUBLIC_*` are build-time. | Redeploy (§10). Double-check you edited the right environment (Production vs Preview). |
| Sign-in loop / callback goes to wrong domain | `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` don't match the live domain. | Set both to the exact live origin, e.g. `https://<your-domain>`, and redeploy. |
| `/admin` denies everyone, including you | Your sign-in email isn't in `ADMIN_EMAILS`, or you signed in before it was set. | Add your exact email to `ADMIN_EMAILS`, redeploy, sign out and back in. Promotion happens on sign-in. |
| Render deploy fails health check | App crashes on boot or `/api/health` errors. | Check service logs; verify all required env vars are set; confirm health check path is `/api/health`; test the URL with `curl` (§9 step 7). |
| First request on Render is very slow | Free-tier service spun down while idle. | Normal behaviour; upgrade the plan or accept cold starts. |
| Prisma client errors after schema change | Client not regenerated. | Run `npm run db:generate`, commit if needed, redeploy. |
| Build works locally, fails on Vercel/Render | Missing env var in the platform dashboard, or Node version mismatch. | Compare dashboard variables against §3; align the platform's Node version with local. |

---

## Related documents

- [SECURITY.md](./SECURITY.md) — threat model, auth/RBAC, and security
  practices for this platform.
