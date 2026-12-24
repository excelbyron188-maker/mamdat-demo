# MAMD﻿AT — Solar Company Demo

A responsive, mobile-first-ready Next.js demo inspired by the supplied Solvanta reference.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build for Vercel

```bash
npm install
npm run build
```

Import this folder/repository into Vercel. Framework preset: Next.js. No environment variables are required.

## Rebrand for another company

Edit `config/company.ts` to change the company name, contact details and WhatsApp number. Edit the colours in `app/globals.css` (`:root`) and the Tailwind theme in `tailwind.config.ts`. Replace the demo imagery URLs in `app/globals.css` with the new company's licensed images.

## Demo functionality

- Responsive desktop layout and mobile layout.
- Fixed bottom navigation on mobile.
- Working section navigation and mobile menu.
- Quote enquiry modal with client-side validation and demo success state.
- Expandable FAQ.
- WhatsApp shortcut (replace the demo number in `config/company.ts`).
- All content is demonstration content. No data is sent or stored.
- Customer and admin portal/backend integrations are intentionally not included: this deliverable is a frontend sales demo.

## Notes

Some photos are loaded from Unsplash at runtime and therefore require an internet connection. Replace them with approved company photography before client delivery. Sample project names, statistics and testimonials are illustrative and must not be represented as verified customer claims.
