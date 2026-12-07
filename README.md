# Seagull Mart

Mobile-first landing and catalogue page for Seagull Mart, an imported chocolate and sweets shop in Galle, Sri Lanka. The one goal is to turn a passing visitor into a WhatsApp message or a visit to the shop.

## Features

- Single page: hero, category strip, featured products, trust points, bulk-buying callout, testimonials, FAQ, and visit and contact details.
- Every call to action is a WhatsApp link with a prefilled message, and a sticky WhatsApp button stays on screen. There is no cart or checkout.
- `LocalBusiness` structured data and metadata for local search.
- Static export, so it needs no server.

## Tech stack

Next.js (App Router, `output: "export"`), React, TypeScript, Tailwind CSS 4, ESLint.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static export to out/
```

No environment variables and no tests.

## Project structure

```text
app/          layout (fonts, metadata, JSON-LD) and the single page
components/   Hero, CategoryStrip, FeaturedProducts, TrustPoints, BulkCallout,
              Testimonials, FAQSection, VisitContact, StickyWhatsAppButton
plan.md       Build plan, copy rules and launch blockers
```

## Status

Approved client concept, parked until launch. Before it goes live, the shop must confirm the phone number, opening hours and card-payment wording, and supply real product photos (see the blockers in `plan.md`).
