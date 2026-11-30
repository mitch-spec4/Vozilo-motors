# Vozilo Motors — Premium Website Redesign (Concept)

An **independent concept redesign** of [vozilo.co.ke](https://vozilo.co.ke/) for Vozilo Motors, Kilimani, Nairobi.
It is not affiliated with or operated by Vozilo Motors Ltd, it does not touch their production systems, and it asks
search engines not to index it.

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

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero with quick search, featured vehicles, categories, recent arrivals, import, sale on behalf, why Vozilo, partners, journal, contact |
| `/about` | Who we are, what we do, mission, vision and values from the existing About Us page |
| `/vehicles` | Searchable inventory: make, model, price, year, body, transmission and fuel filters, sorting and pagination (state kept in the URL) |
| `/vehicles/[slug]` | Gallery with full-screen lightbox, price, specifications, features, listing notes, enquiry form, WhatsApp enquiry, similar vehicles |
| `/import-on-behalf` | The four-step importation process, current import offers and an import enquiry form |
| `/sale-on-behalf` | Service explanation, benefits, proposed process and a vehicle submission form |
| `/partners` | Partner benefits, posting information and dealer registration |
| `/how-to-pay` | Pricing table (verified vs. needs confirmation) and M-Pesa Paybill steps |
| `/car-loan-calculator` | Repayment calculator plus bank asset finance requirements and procedure |
| `/blog`, `/blog/[slug]` | The six existing blog articles with a category filter and article layout |
| `/contact` | Contact details, Google Maps link, WhatsApp and contact form |

## Content sources and honesty rules

- **Business information** (`src/lib/site.ts`): taken from the live site. Inconsistent details, such as the
  second dealer phone number, are kept in `needsConfirmation` and shown with a label.
- **Vehicles** (`src/data/stock.json`, `src/data/vehicles.ts`): a snapshot of the 28 listings on vozilo.co.ke
  taken on 30 November 2026, with the first eight photos of each listing in `public/images/stock/<listing-id>/`.
  The site always presents them as a snapshot whose prices and availability must be confirmed.
- **Payments**: featured listings cost KES 1,200 for 30 days or KES 900 for 15 days, paid to Paybill 7047459.
  Both figures were verified on the live Dealers' Corner page. Partner and banner advertising prices are not
  published, so they are marked "Needs confirmation".
- **Sale on Behalf**: the live site has no dedicated page, so the process is shown as a proposal to confirm.
- **Journal**: the six articles published on vozilo.co.ke (2020–2024), with their original wording, dates and
  images. Categories and reading times are added by the redesign. Rules and rates in them may be out of date.
- **About**: Mission, vision and "what we do" come from the existing About Us page, and the company history
  (formerly Kegeco International Limited, started 2013) from the blog. Unverifiable superlatives such as "best car
  dealers in Kenya" were left out.
- **Forms**: validated client-side only. A successful submit says nothing has been sent and offers to continue
  on WhatsApp or by email. To connect a backend, replace the submit handler in `src/components/forms/DemoForm.tsx`.
- **Images**: every image comes from the existing Vozilo website: vehicle photos, logo, import and finance
  banners, About Us photos and blog images. None are AI-generated or stock photos. See
  `public/images/SOURCES.md`. Instagram photos are not included yet because the build environment could not
  reach Instagram; add exported images under `public/images/instagram/`.

## Structure

```
src/
  app/                 routes, metadata, sitemap, robots, page transition template
  components/
    layout/            header (desktop dropdown + mobile menu), footer, wordmark
    ui/                buttons, section headings, page hero, reveal animation, timeline, notices
    vehicles/          vehicle card, inventory browser, gallery
    forms/             DemoForm + field configurations
    blog/              post card, blog index
    LoanCalculator.tsx
  data/                stock snapshot, vehicle helpers, sample posts
  lib/                 business info, formatting helpers
```
