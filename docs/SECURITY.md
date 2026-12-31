# WHYTRL Platform — Security

This document describes how the WHYTRL platform protects users, admins,
and data, what it deliberately does **not** protect against, and what to
do when something goes wrong. It is written for the WHYTRL team and for
anyone reviewing the platform's security posture.

Stack context: Next.js 15 (TypeScript, App Router) in `apps/web`,
Prisma + PostgreSQL, Auth.js v5 with Google and Microsoft Entra ID,
Cloudflare Turnstile, admin panel at `/admin`, deployed to Vercel or
Render. See [DEPLOYMENT.md](./DEPLOYMENT.md) for setup and environment
variables.

**Reporting a vulnerability:** email **officialwhytrl@gmail.com**
(see §12). Please do not open a public issue for security problems.

---

## 1. Threat model summary

### What we are protecting

- **Admin access** to `/admin` and everything behind it (enquiries,
  user/role management, site content).
- **User accounts and sessions** created via Google / Microsoft sign-in.
- **Personal data** submitted through public forms (e.g. enquiries:
  names, emails, messages).
- **Secrets**: database credentials, OAuth client secrets, the Auth.js
  secret, and the Turnstile secret key.
- **Availability and integrity** of the public website.

### Who we defend against

| Threat actor | Typical attacks | Main defences |
|---|---|---|
| Unauthenticated internet attacker / bots | Spam and fake enquiries, credential stuffing (limited — there are no passwords), scraping, brute-forcing endpoints | Turnstile + honeypot, rate limiting, input validation, security headers |
| Malicious or curious signed-in user (`USER`) | Trying to reach `/admin`, tampering with IDs/parameters to read or modify other people's data (IDOR), XSS via form fields | Server-side RBAC on every admin route/action, per-record authorization checks, output escaping by React, validation |
| Compromised admin account | Full admin takeover via a stolen Google/Microsoft account | OAuth delegated to Google/Microsoft (their MFA applies), least-privilege roles, audit logging, small `ADMIN_EMAILS` allowlist |
| Attacker with a leaked secret | Database access, forged sessions, bypassed bot checks | Secrets only in platform env stores, rotation procedure (§9, §11), separate secrets per environment |
| Supply-chain attacker | Malicious or vulnerable npm dependency | Lockfile, dependency updates/audits (§10), minimal dependency surface |

### Out of scope / accepted risks

- Attacks against Google, Microsoft, Cloudflare, Vercel, Render, or the
  database provider themselves — we rely on their security.
- A fully compromised admin's Google/Microsoft account with MFA already
  bypassed; audit logs help detect this, they cannot prevent it.
- Large-scale DDoS: we rely on the hosting platform / Cloudflare edge;
  no dedicated WAF is included (see §10, Known limitations).
- Physical/device security of team members' laptops.

---

## 2. Authentication and session model

- Authentication is handled by **Auth.js v5**. There are **no passwords
  stored by WHYTRL** — users sign in with **Google** or **Microsoft
  Entra ID** via OAuth 2.0 / OpenID Connect.
  - Google callback: `/api/auth/callback/google`
  - Microsoft callback: `/api/auth/callback/microsoft-entra-id`
- Because identity is delegated, account security (password strength,
  MFA, recovery) is enforced by Google/Microsoft. **Team members with
  admin access must enable MFA/2-Step Verification on their Google and
  Microsoft accounts.** This is the single most important admin-security
  control.
- Sessions are managed by Auth.js and stored server-side (database
  sessions via the Prisma adapter), referenced by an HTTP-only cookie.
  Session cookies are:
  - `HttpOnly` — not readable from JavaScript, so XSS cannot directly
    steal the session cookie.
  - `Secure` in production — sent only over HTTPS.
  - `SameSite=Lax` — not sent on most cross-site POSTs (CSRF defence,
    see §7).
- `AUTH_SECRET` signs/encrypts Auth.js tokens and cookies. It must be a
  long random value (`openssl rand -base64 32`), unique per environment,
  and never committed to Git. Rotating it invalidates existing sessions
  (everyone must sign in again) — that is the correct response to a
  suspected leak.
- `AUTH_URL` should be set to the canonical production URL so callback
  and redirect URLs are always built for the real domain.
- Only the identity claims needed for sign-in are requested (basic
  profile/email scopes). No access to users' mail, files, or other
  Google/Microsoft data is requested.

---

## 3. Authorization: RBAC roles and server-side enforcement

### Roles

| Role | Who gets it | Capabilities |
|---|---|---|
| `USER` | Default for everyone who signs in | Use signed-in user features only. No admin access. |
| `ADMIN` | Promoted by a `SUPER_ADMIN` | Day-to-day admin work in `/admin` (e.g. viewing/managing enquiries and content), within the limits the code grants. |
| `SUPER_ADMIN` | Emails in the `ADMIN_EMAILS` allowlist are promoted on first sign-in; thereafter managed by existing super admins | Full admin access, including managing other users' roles. |

### Rules

1. **Server-side enforcement is the only enforcement.** Every admin page,
   route handler, and server action must check the session and role on
   the server before returning data or performing a mutation. Hiding a
   link or button in the UI is cosmetic and is never relied upon.
2. **Default deny.** If there is no session, or the role is insufficient,
   the request is denied (redirect to sign-in, or 401/403) — never
   partially rendered admin data.
3. **Check the role at the point of use**, not only in middleware/layout.
   Middleware is a useful first gate for `/admin`, but each sensitive
   action re-verifies, because middleware alone can be bypassed by
   misconfiguration and does not know which record is being touched.
4. **Per-record authorization.** Role checks are not enough for
   user-owned data: before reading/updating/deleting a record, verify
   the signed-in user owns it (or is an admin). Never trust an ID from
   the client without this check (prevents IDOR).
5. **Least privilege.** Keep `ADMIN_EMAILS` as small as possible (ideally
   1–3 people). Give `ADMIN` rather than `SUPER_ADMIN` for routine work.
   Remove people promptly when they leave the team, and review the
   allowlist and role assignments regularly.
6. **Bootstrap carefully.** `ADMIN_EMAILS` promotion happens on sign-in.
   After the first super admin exists, treat changes to `ADMIN_EMAILS`
   as a privileged operation: it requires dashboard access to Vercel/
   Render, which itself must be protected with MFA.
7. **Never trust client-supplied role data.** Role always comes from the
   server-side session/database record, never from a request body,
   query parameter, or cookie value the client can edit.

---

## 4. Bot protection: Turnstile, honeypot, rate limiting

Public forms (such as the enquiry form) are protected by three layers:

### 4.1 Cloudflare Turnstile

- The widget renders in the browser using
  `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public).
- On submit, the browser sends a Turnstile token with the form. The
  **server verifies the token with Cloudflare** using
  `TURNSTILE_SECRET_KEY` before accepting the submission.
- Verification is mandatory and fail-closed: missing, expired, reused,
  or invalid tokens are rejected. A token is single-use and short-lived,
  so replaying a captured token does not work.
- The widget is restricted to an allowlist of hostnames in the
  Cloudflare dashboard (see DEPLOYMENT.md §6), so the site key cannot be
  reused on an attacker's site.

### 4.2 Honeypot

- Forms include a hidden field that real users never see or fill in.
  Submissions with the honeypot filled are silently rejected/discarded
  as bot traffic. This catches simple form-filling bots that ignore
  Turnstile rendering.
- The honeypot complements Turnstile; it is not a replacement for it.

### 4.3 Rate limiting

- Sensitive endpoints (form submissions, auth-related actions, and other
  abuse-prone routes) are rate limited per client (typically per IP,
  and per account where a session exists).
- Exceeding the limit returns HTTP 429 and the request is not processed.
- Rate limiting slows down spam floods, enumeration, and brute-force
  attempts, and protects downstream resources (database, email).
- **Limitation:** the current limiter is **in-memory and per-instance**
  (see §10). On serverless/multi-instance deployments each instance has
  its own counters, so effective limits are higher than configured.

---

## 5. Input validation and output safety

- **Validate everything on the server.** All form fields, query
  parameters, and request bodies are validated server-side (type,
  length, format, allowed values) before use — client-side validation is
  only for user experience.
- **Reject, don't repair.** Invalid input is rejected with a clear error;
  the server does not silently coerce suspicious input into something
  else.
- **Database access goes through Prisma** with parameterized queries.
  Never build SQL by string concatenation. If raw SQL is ever
  unavoidable, use Prisma's parameterized raw-query APIs
  (`$queryRaw` with tagged templates), never `$queryRawUnsafe` with
  user input.
- **Output escaping:** React escapes rendered values by default. Avoid
  `dangerouslySetInnerHTML`; if rich text must be rendered, sanitize it
  with a well-maintained sanitizer first and treat it as a security-
  sensitive code change.
- **URLs and redirects:** only redirect to relative paths or an
  allowlist of hosts. Never redirect to an arbitrary user-supplied URL
  (open-redirect / phishing risk), especially after sign-in.
- **File uploads** (if/when added): validate type by content, not just
  extension; enforce size limits; store outside the web root / in object
  storage; serve with safe `Content-Type` and
  `Content-Disposition`. Do not add uploads without a security review.
- **Error messages** shown to users are generic. Stack traces, SQL
  errors, and internal details are logged server-side only, never
  returned to the client.

---

## 6. Security headers and CSP

The app sets security headers on responses (configured centrally, e.g.
in `next.config` headers or middleware). The intended set is:

| Header | Purpose |
|---|---|
| `Content-Security-Policy` | Restricts where scripts, styles, images, fonts, and connections may load from; primary mitigation for XSS impact. Must allow the Turnstile script/frame origins (`https://challenges.cloudflare.com`) and any analytics/fonts actually used — nothing more. |
| `Strict-Transport-Security` (HSTS) | Forces HTTPS for future visits, preventing downgrade attacks. Only sent over HTTPS in production. |
| `X-Content-Type-Options: nosniff` | Prevents browsers from MIME-sniffing responses into a different content type. |
| `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`) | Prevents the site (especially `/admin`) from being framed — clickjacking defence. |
| `Referrer-Policy: strict-origin-when-cross-origin` (or stricter) | Limits referrer leakage to third parties. |
| `Permissions-Policy` | Disables browser features the site doesn't use (camera, microphone, geolocation, etc.). |

CSP guidance for the team:

- Start from a restrictive policy (`default-src 'self'`) and add only
  the origins the site genuinely needs.
- Avoid `'unsafe-inline'` and `'unsafe-eval'` for scripts wherever
  possible; if a third-party embed forces an exception, document why in
  the code/config.
- After changing CSP, test sign-in (Google/Microsoft redirects),
  Turnstile rendering, and the admin panel — these are the flows most
  likely to break.
- Consider `Content-Security-Policy-Report-Only` briefly when tightening
  the policy in production, then enforce.

---

## 7. CSRF and origin checks

- Auth.js applies its own CSRF protection to its auth endpoints
  (CSRF token + cookie checks).
- Session cookies use `SameSite=Lax`, so cross-site POST requests do not
  carry the session cookie in modern browsers.
- State-changing requests (form submissions, server actions, API
  mutations) must additionally verify the request **origin**: the
  `Origin` (or `Referer`, as fallback) header must match the site's own
  origin (`NEXT_PUBLIC_SITE_URL` / `AUTH_URL`). Requests with a foreign
  or missing origin on sensitive mutations are rejected. (Next.js server
  actions perform an origin/host check by default; do not disable it.)
- GET requests must never mutate state. Anything that changes data uses
  POST/PUT/PATCH/DELETE with the checks above.
- Turnstile verification on public forms also raises the bar for
  cross-site form forgery, but it is not a substitute for origin checks
  on authenticated actions.

---

## 8. Audit and security event logging

Log security-relevant events server-side, with timestamp, actor (user ID
/ email), action, target, and outcome (success/failure). At minimum:

- Sign-ins (success and failure) and sign-outs.
- Role promotions/demotions and `ADMIN_EMAILS` bootstrap promotions.
- Admin actions: viewing/exporting enquiries, editing/deleting content
  or records, changing user roles.
- Access-denied events for `/admin` (signed-in non-admins and
  unauthenticated attempts).
- Rate-limit rejections (HTTP 429) and Turnstile verification failures.
- Validation failures on sensitive endpoints, in aggregate.

Rules for logs:

- **Never log secrets**: no passwords (there are none), OAuth tokens,
  session tokens, `AUTH_SECRET`, client secrets, Turnstile secret, or
  full database URLs.
- Be careful with personal data in logs (enquiry contents, emails):
  log identifiers needed for investigation, not whole message bodies.
- Logs go to the platform's log system (Vercel / Render). Restrict who
  on the team can access those dashboards, and protect the accounts
  with MFA.
- Review logs after any incident and periodically for anomalies
  (repeated `/admin` denials, unusual sign-in locations/times reported
  by Google/Microsoft, spikes in Turnstile failures).
- If an audit-log table exists in the database, treat it as append-only:
  application code inserts rows; it does not update or delete them, and
  only `SUPER_ADMIN` can view them.

---

## 9. Secrets management

Secrets in this project: `DATABASE_URL`, `DIRECT_URL`, `AUTH_SECRET`,
`AUTH_GOOGLE_SECRET`, `AUTH_MICROSOFT_ENTRA_ID_SECRET`,
`TURNSTILE_SECRET_KEY`, and the IDs that pair with them
(`AUTH_GOOGLE_ID`, `AUTH_MICROSOFT_ENTRA_ID_ID`). See DEPLOYMENT.md §3
for the full variable list.

Rules:

1. **Secrets live only in environment variables**: `apps/web/.env.local`
   on a developer's machine (git-ignored), and the Vercel / Render
   environment-variable stores in production. Nowhere else.
2. **Never commit secrets to Git** — not in code, config, docs, tests,
   commit messages, or screenshots. Keep `.env*` files in `.gitignore`
   (except a placeholder-only `.env.example`).
3. **Never share secrets in chat, email, or issue trackers.** If a secret
   is pasted somewhere it shouldn't be, treat it as leaked and rotate it.
4. **`NEXT_PUBLIC_` means public.** Only `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
   and `NEXT_PUBLIC_SITE_URL` use that prefix. Never put a secret behind
   it; it will be shipped to every visitor's browser.
5. **Separate secrets per environment.** Local, preview, and production
   use different `AUTH_SECRET` values and, where practical, different
   OAuth clients / Turnstile widgets / databases. A leaked local secret
   must not unlock production.
6. **Least-privilege access.** Only team members who deploy need access
   to the Vercel, Render, Google Cloud, Microsoft Entra, Cloudflare, and
   database dashboards. Enable MFA on all of them. Remove access when
   someone leaves.
7. **Rotation:** rotate a secret immediately if it may have leaked, when
   a team member with access leaves, and otherwise periodically.
   - `AUTH_SECRET`: generate a new value, update the dashboard,
     redeploy. All sessions are invalidated.
   - Google/Microsoft client secrets: create a new secret in the
     provider console, update the env var, redeploy, then delete the old
     secret. Track the Microsoft secret's **expiry date** so sign-in
     doesn't break unexpectedly.
   - Turnstile secret: rotate in the Cloudflare dashboard, update env,
     redeploy.
   - Database password: rotate at the provider, update `DATABASE_URL`
     (and `DIRECT_URL`), redeploy.
8. **If a secret was committed to Git, rotating it is mandatory** —
   deleting the commit is not enough, because clones and caches retain
   it. Rotate first, then clean history if needed.

---

## 10. Dependency and update hygiene; known limitations

### Dependency hygiene

- Commit the lockfile (`package-lock.json`) and install with it, so
  builds are reproducible.
- Run `npm audit` regularly and before releases; fix high/critical
  vulnerabilities promptly, especially in auth, database, and
  request-handling packages.
- Keep Next.js, Auth.js, Prisma, and React on supported versions;
  apply security patch releases quickly — framework CVEs are actively
  exploited.
- Enable GitHub Dependabot (or equivalent) for vulnerability alerts and
  update pull requests; review and merge them rather than letting them
  pile up.
- Be conservative adding dependencies: prefer well-maintained packages,
  check download/maintenance signals, and avoid packages that run
  install scripts unnecessarily. Every dependency is code running with
  your server's privileges.
- Run `npm run lint`, `npm run typecheck`, and `npm run test` before
  merging; security fixes get the same review as features.
- Protect the `main` branch: require pull-request review for changes to
  auth, RBAC, headers/CSP, and env handling.

### Known limitations (be honest about these)

1. **In-memory rate limiter is per-instance.** Counters live in each
   server process's memory. On Vercel serverless or multiple Render
   instances, each instance enforces its own limit, so the effective
   limit is roughly *configured limit × instance count*, and counters
   reset on redeploy/cold start. This is acceptable for a small site
   but is not strong abuse protection at scale.
   **At scale, move rate limiting to a shared store** such as
   **Redis / Upstash** (e.g. Upstash Redis with a sliding-window
   limiter), keyed by IP and/or user ID.
2. **No WAF included.** There is no web application firewall in front of
   the app beyond what Vercel/Render/Cloudflare provide by default, and
   no dedicated DDoS mitigation, bot-management ruleset, or IP
   reputation filtering. If abuse grows, put the domain behind
   Cloudflare (proxy + WAF rules) or enable the hosting platform's
   firewall features.
3. **Admin security depends on Google/Microsoft accounts.** There is no
   additional in-app MFA or step-up authentication for `/admin`.
   Mitigation: mandatory MFA on team Google/Microsoft accounts, small
   `ADMIN_EMAILS`, audit logging.
4. **No automated anomaly alerting** is described here; log review is
   manual unless the team adds alerting on top of platform logs.
5. **Backups and disaster recovery** depend on the database provider's
   plan. Verify backups are enabled and test a restore before you need
   one; an untested backup is not a backup.

---

## 11. Incident response basics

If you suspect a security incident (leaked secret, compromised admin
account, defaced content, suspicious enquiries/data access):

1. **Contain first.**
   - Leaked secret → rotate it immediately (§9.7) and redeploy.
   - Compromised admin account → remove the email from `ADMIN_EMAILS`,
     demote/disable the user in the database/admin panel, rotate
     `AUTH_SECRET` to invalidate all sessions, and have the person
     secure their Google/Microsoft account (password change, revoke
     sessions, check MFA).
   - Active abuse/spam flood → tighten rate limits, enable Cloudflare
     protections if the domain is proxied, or temporarily disable the
     affected form.
2. **Preserve evidence.** Note times, save relevant platform logs
   (Vercel/Render, database, Google/Microsoft sign-in logs) before they
   rotate away. Don't wipe data in a panic.
3. **Assess scope.** What was accessed or changed? Which users/data are
   affected? Check audit/security logs (§8) for the window in question.
4. **Eradicate and recover.** Remove the attacker's access, patch the
   root cause (dependency update, code fix, config change), restore
   data from backup if integrity is in doubt, and redeploy.
5. **Communicate.** Tell affected users honestly what happened and what
   data was involved, if any. Use officialwhytrl@gmail.com as the
   contact point. Check whether any legal/notification duties apply.
6. **Learn.** Write a short post-incident note: timeline, root cause,
   what fixed it, and what will prevent recurrence. Update this document
   if the process changes.

Keep a short contact list (who can access Vercel, Render, Google Cloud,
Microsoft Entra, Cloudflare, and the database) so containment isn't
blocked on one unavailable person.

---

## 12. Responsible disclosure

We welcome reports from security researchers and users.

- **Contact:** **officialwhytrl@gmail.com**
- Please include: a description of the issue, steps to reproduce, the
  affected URL(s), and the potential impact. Screenshots or proof-of-
  concept requests help.
- Please **do not**: access or modify other people's data, degrade the
  service (no DoS testing), or publicly disclose the issue before we've
  had a reasonable chance to fix it.
- We will acknowledge your report, investigate, and let you know when
  the issue is resolved. We don't currently operate a paid bug-bounty
  program, but we are grateful for responsible reports and will credit
  reporters who wish to be named.

---

## Related documents

- [DEPLOYMENT.md](./DEPLOYMENT.md) — environment variables, OAuth and
  Turnstile setup, Vercel/Render deployment, and the post-deploy
  security checklist (first admin sign-in, non-admin denial of `/admin`).

## 13. Phase 4 additions

- **Developer API keys** are 32-byte random tokens (`wtrl_…`) stored only
  as SHA-256 hashes. Scopes (`read:courses`, `read:products`) are enforced
  per endpoint; invalid/revoked keys return 401 and never fall back to
  anonymous access. Creation/revocation (self and admin) is audited.
- **Webhooks**: endpoint secrets are AES-256-GCM-encrypted with a key
  derived from `AUTH_SECRET` and returned only once at registration.
  Deliveries are signed `X-WHYTRL-Signature: t=<unix>,v1=<HMAC-SHA256>`
  over `<t>.<body>`; receivers should reject timestamps older than
  5 minutes. URLs must be public HTTPS — localhost, private, link-local
  and reserved hosts are blocked at registration and again at delivery,
  and redirects are never followed. Residual risk: DNS rebinding (a
  public name later resolving to a private address) is not fully
  prevented; endpoints are admin-registered, which bounds the exposure.
  The retry cron (`/api/cron/webhooks`) requires `CRON_SECRET` and fails
  closed (503) when it is unset.
- **TOTP 2FA** (RFC 6238, SHA-1/30s/6 digits, ±1 step): secrets are
  AES-256-GCM-encrypted at rest; recovery codes are stored as SHA-256
  hashes and are single-use. Admins with 2FA enabled must pass a
  per-session step-up (`/admin/verify`, signed HttpOnly cookie, 8h)
  before any admin page or API responds. Disabling 2FA requires a valid
  code. Rotating `AUTH_SECRET` invalidates stored webhook/TOTP secrets —
  re-register/re-enrol afterwards.
- **Admin notifications** carry no message contents — only type, a short
  label and a deep link into the admin panel.
