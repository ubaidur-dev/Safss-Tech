# SAFSS Tech

The corporate website for SAFSS Tech (System Automation and Fort Security Services), a Karachi based provider of security, automation, IT and infrastructure solutions for government, corporate, industrial and commercial clients across Pakistan.

## What it does

- **Home** — hero section with animated canvas background, a scrolling brand/client logo marquee, service highlights and the industry sectors served.
- **About** — company background, core values and a brand/client logo marquee.
- **Services** — the full list of service lines (security & surveillance, IT & networking, electric fencing & automation, jammer & drone technology, vehicle security & tracking, lighting & electrical, construction & civil works, support and maintenance) along with the engagement process (assess, design, deploy, support).
- **Expertise** — a breakdown of technical expertise areas and the industry sectors SAFSS Tech serves.
- **Brand Partners** — the brands and manufacturers SAFSS Tech works with.
- **Contact** — a contact form, direct call/WhatsApp/email links, and a brand logo marquee.

A floating WhatsApp button, a scroll aware navigation bar and animated on scroll sections (fade, flip, zoom) run across every page.

## Tech Stack

- **Frontend:** React 19, React Router, Vite
- **Styling:** Plain CSS (`src/styles/style.css`), no CSS framework
- **Linting:** Oxlint
- **Hosting:** Vercel

## Running it locally

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint       # run Oxlint
```

## Project structure

- `src/pages/` — one component per route (Home, About, Services, Expertise, BrandPartners, Contact)
- `src/components/` — shared UI: Navbar, Footer, Layout, HeroCanvas, CtaBand, WhatsAppFloat, icons
- `src/hooks/` — small reusable hooks for page `<title>`/meta tags, scroll reveal animations, animated counters and touch friendly marquees
- `src/data/` — static data such as the brand/client logo list
- `public/img/` — service, sector and brand images used across the site

## Status

Live marketing and services site for SAFSS Tech, deployed on Vercel.
