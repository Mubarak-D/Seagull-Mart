# Seagull Mart Project Overview

## What is Seagull Mart?
Seagull Mart is a physical retail shop located at **233 Colombo Main Rd, Galle 80000, Sri Lanka**. The store specializes in selling **imported and foreign chocolates, sweets, coffee, nuts, potato chips, and dates**. 

Their primary market differentiator is offering **bulk chocolate and toffee packets** at wholesale-competitive prices. Based on numerous reviews, they have built a strong local reputation for offering great prices, a wide imported selection, and excellent customer service.

## What Kind of Site is Needed?
The digital strategy for Seagull Mart is hyper-focused and minimalist. Instead of a full e-commerce platform, the project requires a **mobile-first, single-page catalog and landing site**. 

**Primary Goal:** To convert highway drivers and travelers passing through Galle into a WhatsApp message inquiry or an immediate in-store visit—ideally within 3 to 5 seconds of loading the page.

### Key Requirements:
- **Mobile-First & Fast:** The target audience will primarily view the site on mobile devices while in transit. The design prioritizes clear typography, large touch targets, and high performance. Desktop support is secondary.
- **Conversion via WhatsApp:** There is no shopping cart or backend checkout flow. All calls-to-action (CTAs) are WhatsApp deep links with pre-filled messages (e.g., *"Hi, I'm interested in [category]"*), aligning with their current hybrid order-verification business model.
- **No Backend (Static Export):** The site uses Next.js 14+ (App Router) configured for a fully static export (`output: 'export'`). This means zero hosting costs on platforms like Netlify and maximum page load speeds.
- **Local SEO:** The site is heavily optimized to capture search traffic for terms like *"imported chocolates Galle"* using semantic HTML, meta tags, and `LocalBusiness` JSON-LD schema.

---

## Repository Structure and File Analysis

The repository is built using **Next.js 16**, **React 19**, and **Tailwind CSS v4**. Below is a detailed breakdown of the files in the project.

### 1. Project Planning & Configuration (Root Directory)
- [plan.md](file:///c:/Users/Mubarak/Desktop/Seagull/plan.md): The master strategy document. It outlines blockers, audience goals, tech stack, design tokens (Color palette focusing on chocolate-brown, white, and raspberry-pink), copywriting guidelines, and build order.
- [package.json](file:///c:/Users/Mubarak/Desktop/Seagull/package.json): Defines the project dependencies. Notable inclusions are Next.js, React, and Tailwind CSS v4.
- **Config Files** (`next.config.ts`, `tailwind/postcss` configurations, `tsconfig.json`): Standard boilerplate settings for a TypeScript-enabled Next.js application.

### 2. The Application Core (`app/`)
- [app/layout.tsx](file:///c:/Users/Mubarak/Desktop/Seagull/app/layout.tsx): The root layout of the site. It loads the brand's typography (Google Fonts **Inter** and **Poppins**), sets up robust SEO metadata, and injects critical `LocalBusiness` JSON-LD schema for Google Rich Snippets (containing hours, address, and contact info).
- [app/page.tsx](file:///c:/Users/Mubarak/Desktop/Seagull/app/page.tsx): The single-page application orchestrator. It structures the user journey linearly: Navigation Header → Hero → Categories → Trust Points → Bulk Deals → Contact/Map → Footer. It wires together all UI components and defines the core WhatsApp URL.

### 3. UI Components (`components/`)
The architecture is heavily componentized to keep the main page clean. Each section serves a distinct marketing purpose:
- `Hero.tsx`: The critical "above-the-fold" section. It contains the store name, a one-line positioning statement, and the primary WhatsApp CTA.
- `CategoryStrip.tsx`: Displays four distinct item categories (Imported Chocolates, Coffee, Nuts, Bulk Packets). Tapping any of these generates a specific WhatsApp inquiry.
- `BulkCallout.tsx`: A dedicated section emphasizing their unique selling point—wholesale-priced bulk packets.
- `TrustPoints.tsx`: Highlights three core strengths verified by real Google Reviews: competitive pricing, friendly staff, and a wide selection.
- `VisitContact.tsx`: Contains the essential logistical information for travelers, including the address, business hours, and an embedded Google Map.
- `StickyWhatsAppButton.tsx`: A persistent floating button that stays in the bottom-right corner as the user scrolls, ensuring the primary conversion action is never out of reach.

> [!WARNING]
> **Pre-Launch Blockers**
> According to the `plan.md`, the site contains unverified placeholder data that **must** be confirmed before the domain goes live:
> 1. The phone number (`+94 76 409 5180`) must be tested to ensure the WhatsApp link works.
> 2. Store operating hours must be confirmed.
> 3. Generic stock imagery must be swapped out for 5–10 real photos of the shop's shelves, storefront, and products.
