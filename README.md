# FitWit-Web

The pre-launch website for FitWit, a fitness app in development for iOS and Android. A Synapses Technology product.

<img src="public/brand/fitwit-logo.png" alt="FITWIT" width="160">

This repository holds the marketing site and waitlist only. It shares no code or database with the mobile app.

## Run it

Needs Node 22 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Without credentials the site works, and the waitlist and contact forms answer "unavailable".

## Check it

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Run the build before the browser tests. To use an installed Chrome instead of downloading Chromium, set `PLAYWRIGHT_CHANNEL=chrome`.

Unit tests run the migration against real Postgres (PGlite). Email, the Supabase client and successful form responses are test doubles.

## Environment

| Variable                    | Needed for                       | Notes                                             |
| --------------------------- | -------------------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Canonical links, sitemap, emails | No trailing slash                                 |
| `SITE_INDEXABLE`            | Search indexing                  | `true` only on the approved production deployment |
| `SUPABASE_URL`              | Waitlist, contact                | Server only                                       |
| `SUPABASE_SERVICE_ROLE_KEY` | Waitlist, contact                | Server only, secret                               |
| `APP_SECRET`                | Rate limits, removal links       | 32 or more random characters, secret              |
| `RESEND_API_KEY`            | Email                            | Server only, secret                               |
| `EMAIL_FROM`                | Email                            | Address on a domain verified in Resend            |
| `CONTACT_TO_EMAIL`          | Contact form                     | Where messages arrive                             |
| `NEXT_PUBLIC_ANALYTICS_*`   | Analytics                        | Off unless all three are set                      |

Changing `APP_SECRET` invalidates removal links already sent.

## Database

Use a Supabase project separate from the mobile app. Apply the migration with the Supabase CLI:

```bash
npx supabase link --project-ref <ref>
npx supabase db push
```

`waitlist_signups` and `rate_limits` have row-level security on, no policies and no grants for browser roles. Only the server's service role can reach them.

Deletion works in two ways: each confirmation email carries a signed link that deletes the record, and `purge_expired_records()` removes unconverted records after 24 months. The period needs owner approval before it is scheduled:

```sql
select cron.schedule('purge-waitlist', '0 3 * * *', 'select public.purge_expired_records()');
```

## Deploy

The site is ready for Vercel with default Next.js settings and needs no extra configuration file. Set the variables above for each environment and leave `SITE_INDEXABLE` unset on previews. CI never deploys.

Client IP addresses come from `x-real-ip`, which Vercel sets itself. On another host, confirm the proxy overwrites that header or rate limits can be evaded.

## Preview copy

A static preview of the site is published to GitHub Pages at https://eiza-1.github.io/FitWit-Web/ on every push to `main`, by `.github/workflows/pages.yml`, for reviewing changes before they reach the live site. `scripts/preview-export.mjs` builds it once per region (Global at the root, West Africa under `/west-africa`), saves every page and checks that all links resolve. The waitlist page points visitors to the live site, forms show a note instead of sending, and the copy is hidden from search engines. Preview behaviour only switches on when the workflow sets `NEXT_PUBLIC_PREVIEW`, so the Vercel deployment is unaffected.

## Content rules

- Feature status lives in `content/capabilities.ts`. Change it there and every page follows.
- Anything invented for a visual lives in `content/samples.ts` and is labelled on the page.
- Photo sources and licences live in `content/credits.ts` and appear at `/credits`.
- Privacy and terms are drafts: marked on the page, `noindex`, and left out of the sitemap.
