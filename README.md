# HJN Motors — Premium Vehicle Dealership Website

A fully admin-manageable dealership website built with Next.js: vehicle marketplace, customer accounts, a CRM,
M-Pesa payments, a blog, newsletter and a back office that can change almost everything without a code change.

## Stack

- Next.js 16 (App Router, Cache Components, all routes statically generated)
- TypeScript, Tailwind CSS v4, Framer Motion, Lucide React

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed URL so metadata and the sitemap use absolute links.

## Documentation

- [`docs/ADMIN.md`](docs/ADMIN.md): running the back office: roles, leads and requests, stock and CSV, payments, content, settings, reports, backups.
- [`docs/OPERATIONS.md`](docs/OPERATIONS.md): configuration, email and M-Pesa integrations, deployment, backups and restore, security and data protection, launch checklist, tests.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with quick search, featured vehicles, categories, recent arrivals, import, sale on behalf, why us, partners, journal, contact — headline and sections editable in Admin → Settings |
| `/about` | Who we are, what we do, mission, vision and values |
| `/vehicles` | Searchable inventory: make, model, price, year, body, transmission, fuel and location filters, sorting and pagination (state kept in the URL) |
| `/vehicles/[slug]` | Gallery with full-screen lightbox, price, specifications, features, listing notes, enquiry form, WhatsApp enquiry, similar vehicles |
| `/import-on-behalf` | The four-step importation process, current import offers and an import enquiry form |
| `/sale-on-behalf` | Service explanation, benefits, process outline and a vehicle submission form |
| `/partners` | Partner benefits, posting information and dealer registration |
| `/car-loan-calculator` | Repayment calculator plus bank asset finance requirements and procedure |
| `/blog`, `/blog/[slug]` | Starter articles with a category filter and article layout, fully editable from Admin → Blog |
| `/sell` | How selling works for private sellers and dealers |
| `/account`, `/account/listings/new`, `/account/listings/[slug]/edit` | Dealer and private-seller accounts: sign up, post and edit vehicles with photo upload, mark sold, delete listings or the whole account |
| `/search` | Search results for vehicles, articles and pages (also reachable from the header search box) |
| `/saved` | The visitor's saved vehicles, with a single enquiry about all of them |
| `/careers` | Current vacancies (if any) and an expression-of-interest form |
| `/terms`, `/privacy` | Terms of use and a privacy notice that reflects the current delivery mode — both starter drafts; have a lawyer review before relying on them |
| `/newsletter/confirm`, `/newsletter/unsubscribe` | Signed one-click newsletter confirmation and unsubscribe |
| `/admin` | Back office (owner + staff roles): **Leads** CRM, **Stock** (CSV import/export, statuses incl. reserved, featured), **Members**, **Payments**, **Blog**, **Reviews**, **Newsletter** campaigns, **Settings** (branding, homepage, pages, FAQs, SEO), **Reports**, **Staff**, **Activity** log, **Email** setup, **Backup**. See `docs/ADMIN.md` |
| `/track` | Customers follow an import, sale or vehicle request with their reference and email, answer quotes and send messages |
| `/reviews`, `/receipt/[id]` | Moderated customer reviews, private payment receipts |
| `/contact` | Contact details, Google Maps link, WhatsApp, FAQs and contact form |

## Content and honesty rules

- **Business information** (`src/lib/site.ts`): starter placeholder values, shipped deliberately generic (no real
  third party's details). Replace every one of them from **Admin → Settings → Business** — see `src/lib/settings/site.ts`,
  which overlays saved settings on top of these defaults and is what pages actually read at request time.
- **Vehicles**: live stock is kept in the private store (`src/lib/stock`). It starts from a small built-in sample
  catalogue (`src/data/stock.json`) so the site is never empty. Until the owner clicks **Import** in `/admin/stock`,
  the sample is served read-only. Sample vehicles use generated placeholder photos (`src/components/ui/PlaceholderPhoto.tsx`,
  tokens like `gen:<id>`), never real photographs of someone else's real inventory — upload real photos per vehicle
  once real stock is added. Stock is cached and refreshed the moment a listing changes.
- **Payments**: the two featured-listing prices are starter defaults (KES 1,200 for 30 days or KES 900 for 15 days).
  Change them, and set the business's own M-Pesa Paybill/Till, in Admin once the business is ready. See `docs/OPERATIONS.md`.
- **Journal**: starter articles on importation, finance and car care, written for this site. Edit or replace them
  from Admin → Blog.
- **Forms**: see "Backend" below. In the default demo mode, visitors are told plainly that their enquiry is kept in
  the site owner's private inbox and has **not** been emailed to the team yet.
- **Images**: there is no stock photography or AI-generated imagery pretending to be real vehicles. Hero and section
  backgrounds are a generated gradient mark (`PlaceholderPhoto`) until replaced; the logo is a coded SVG monogram
  until a real one is uploaded in Admin → Settings → Branding.

## Backend

All forms (contact, vehicle enquiry, import, sale on behalf with photos, dealer registration, careers, quick enquiry, call-back, review) post to `POST /api/enquiries`. Each enquiry also becomes a lead in the CRM.

- **Validation**: the same rules (`src/lib/forms/validate.ts`) run in the browser and again on the server. The server
  accepts only the fields each form defines, enforces select options, number ranges and length limits, and checks a
  vehicle enquiry points at a real vehicle.
- **Abuse protection**: same-origin check, JSON-only, 32 KB body cap, hidden honeypot field, minimum fill time, and a
  best-effort in-memory limit of 5 submissions per IP per 10 minutes. For strict limits add a Vercel Firewall rate rule.
- **Storage**: a **private** Vercel Blob store (`BLOB_READ_WRITE_TOKEN`). Every record is deleted automatically after
  `FORMS_RETENTION_DAYS` (default 90). IP addresses are never stored. In local development, with no token, records
  go to `./.data` (git-ignored); production never falls back to disk.
- **Delivery modes** (`FORMS_DELIVERY`):
  - `demo` (default): enquiries stay in the owner's inbox. Visitors are told they have not been emailed yet.
  - `live`: each enquiry is emailed through [Resend](https://resend.com) to `FORMS_TO_EMAIL`, and visitors are told it
    was emailed to the team **only if sending succeeded**. If email is not configured, or the send fails, the visitor
    sees an error with phone/WhatsApp fallbacks (a failed send is still saved). It never silently falls back to demo wording.
  - Set `live` once the business is ready to receive enquiries this way (set up email first — see `docs/ADMIN.md`).
- **Back office**: `/admin`. The owner signs in with `ADMIN_PASSWORD`; staff sign in with email and password and see only what their role allows
  (signed, HttpOnly, SameSite=Strict cookie, 8 hours). Sign-in attempts are rate limited and every sign-in and change is written to the activity log.
  CSV exports neutralise spreadsheet formulas.

| Variable | Purpose |
| --- | --- |
| `BLOB_READ_WRITE_TOKEN` | Set automatically when a private Blob store is connected to the project |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `SESSION_SECRET` | 32+ random characters used to sign admin, member and newsletter-link tokens. Accounts, uploads and the newsletter switch off without it |
| `FORMS_DELIVERY` | `demo` (default) or `live` |
| `FORMS_RETENTION_DAYS` | Days before records are deleted (default 90, max 730) |
| `RESEND_API_KEY`, `FORMS_FROM_EMAIL`, `FORMS_TO_EMAIL` | Email delivery (comma-separate multiple recipients). In demo mode this only notifies the owner |
| `NEXT_PUBLIC_PRIVACY_CONTACT` | Email address shown on the privacy page for data requests |
| `NEXT_PUBLIC_SITE_URL` | Public https URL, for metadata, the sitemap and M-Pesa callbacks |
| `ALLOW_INDEXING` | `true` lets search engines index the site. Leave unset until the site is ready to launch |
| `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_SHORTCODE`, `MPESA_PASSKEY` | Daraja credentials. Without them payments run in simulation; with them, in the Safaricom sandbox |
| `MPESA_ENV` | `production` switches to live payments (the business's own credentials and Safaricom approval required) |
| `CRON_SECRET` | Enables the nightly backup (`vercel.json`) |

Changing any variable needs a redeploy. Forms wording is decided at build time, so `FORMS_DELIVERY` must be changed
together with a redeploy.

## Search, enquiry and saved vehicles

- **Site search**: the header search opens a dialog (also `/` or Ctrl/⌘+K anywhere). It searches vehicles, articles and pages as you type
  and is fully keyboard operable. Queries are understood in plain language: `prado diesel`, `suv under 6m`, `2018 hybrid`, `1m-2m`,
  `auto toyota` (prices, years, and words like *auto*, *sedan*, *4x4*). The same matching powers `/search` and the catalogue's search
  box (`src/lib/search`). Recent searches stay in the visitor's browser.
- **Enquiry panel**: an "Enquire" button in the header (and buttons across the site) opens a slide-over with WhatsApp, a phone link, a
  quick message form and a "call me back" request. Opened from a vehicle it becomes a vehicle enquiry — choosing "Schedule a test drive"
  there is how a viewing/test-drive request reaches the CRM. On phones, vehicle pages get a sticky bar with Enquire, WhatsApp and call.
- **Saved vehicles**: a heart on every card and vehicle page saves to the visitor's own browser (no account). `/saved` lists them and
  can enquire about all of them at once or send the list on WhatsApp.
- **Polish**: hero photo settles in with a light parallax, cards fade to a second photo on hover, galleries swipe and respond to arrow
  keys, a hairline reading-progress bar, and a "shop by manufacturer" index on the home page. All motion respects *reduce motion*.

## Stock, accounts and the newsletter

- **Stock admin** (`/admin/stock`): import the starter catalogue once, then add and edit vehicles (with photos), approve or reject
  member listings with a reason, mark sold, relist, feature on the homepage, or delete.
- **Member accounts** (`/account`): private sellers and dealers sign up, post vehicles (3–12 photos) and manage them. New
  and edited listings stay **pending** until the owner approves them; nothing a member posts is public before that. Names,
  emails and phone numbers are never shown on listings. Passwords are hashed with scrypt, sessions are signed HttpOnly
  cookies, sign-up and sign-in are rate limited, and members can delete their account, listings and photos themselves.
  Members can reset a forgotten password by email link when an email provider is configured; otherwise the owner resets it in `/admin/users`.
- **Photos**: resized to 1600 px in the browser, checked on the server (type, magic bytes, size), stored privately and served
  through `/media/...` with random names and a five-minute cache, so deleted photos vanish quickly. They are deleted with their listing or account.
- **Newsletter**: footer sign-up, confirmation by signed link, one-click unsubscribe, suppression list, and a CSV export of
  **confirmed** addresses only. Without an email provider, sign-ups stay *pending* and the form says so. Campaigns (draft, test, send once to confirmed
  subscribers, with each person's unsubscribe link) are sent from `/admin/subscribers` when an email provider is configured.
- **Settings** (`/admin/settings`): business and contact details, logo upload, homepage headline and subheading, About/Contact
  page copy, FAQs and an optional announcement banner, plus the default search-engine description — see `docs/ADMIN.md`.

## Structure

```
src/
  app/                 routes: public pages, /account, /admin, /track, /receipt, /api (enquiries, newsletter, uploads, payments, mpesa, cron), /media,
                       /newsletter, sitemap, robots, icon and opengraph-image (generated), page transition template
  components/
    layout/            header (desktop dropdown + mobile menu), footer, newsletter form, wordmark/logo
    ui/                buttons, section headings, page hero, reveal animation, timeline, notices, PlaceholderPhoto/SceneImage
    vehicles/          vehicle card, inventory browser, gallery, share buttons
    forms/             enquiry form and context
    enquiry/           enquiry panel, floating launcher, provider
    search/            search dialog and its shortcuts
    stock/             listing form (photo upload, reorder, validation echo)
    blog/              post card, blog index
    admin/             logo uploader and other back-office-only widgets
    LoanCalculator.tsx
  data/                stock sample catalogue, make list, blog articles
  lib/
    search/            query parser/matcher, page index, site-wide search
    stock/             types, sample seed, store, cached queries, validation, service
    accounts/          password hashing, signed sessions, user store
    forms/             validation, definitions, storage, email, rate limiting
    admin/             owner/staff session and roles
    settings/          site.ts — business info, homepage/page copy, FAQs, branding, SEO (admin-editable)
    storage.ts         one private-storage layer (Vercel Blob in production, ./.data in development)
    newsletter.ts, email.ts, origin.ts, site.ts, format.ts
```
