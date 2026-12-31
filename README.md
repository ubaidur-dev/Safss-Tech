# SAFSS Tech

The corporate website for SAFSS Tech (System Automation and Fort Security Services), a Karachi based provider of security, automation, IT and infrastructure solutions for government, corporate, industrial and commercial clients across Pakistan.

It's a single page app built with React and React Router, each route rendering straight into a shared layout (navbar, footer, floating WhatsApp button) that stays mounted across page changes.

## What it does

- **Home** — hero section with an animated canvas background, animated counters (service lines, support hours, sectors served), a scrolling brand/client logo marquee, service highlight cards and the industry sectors served.
- **About** — company background, core values and a brand/client logo marquee.
- **Services** — the full list of service lines (security & surveillance, IT & networking, electric fencing & automation, jammer & drone technology, vehicle security & tracking, lighting & electrical, construction & civil works, support and maintenance), plus the engagement process (assess, design, deploy, support).
- **Expertise** — a breakdown of technical expertise areas and the industry sectors SAFSS Tech serves.
- **Brand Partners** — the brands and manufacturers SAFSS Tech works with.
- **Contact** — a contact form, direct call/WhatsApp/email cards, location, and a brand logo marquee.

Shared behaviour across every page:
- A scroll aware navbar that hides on scroll down and reappears on scroll up, plus a separate mobile menu.
- Scroll reveal animations (fade, flip, zoom) on sections marked with `data-anim`, driven by an `IntersectionObserver` so nothing animates until it's actually on screen.
- Animated number counters on stat blocks (`data-count` / `data-suffix`), using `requestAnimationFrame` with an eased count-up.
- A floating WhatsApp button and a shared "Get In Touch" call-to-action band on every page.
- Per-page `<title>` and meta description, set by a small hook instead of a separate head-management library.

## Tech Stack

- **Frontend:** React 19, React Router 7, Vite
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

- `src/pages/` — one component per route (Home, About, Services, Expertise, Contact)
- `src/components/` — shared UI: `Layout` (navbar + outlet + footer), `Navbar`, `Footer`, `HeroCanvas`, `CtaBand`, `icons`
- `src/hooks/` — `usePageMeta` (title/description per page), `useScrollReveal` (on-scroll animations), `useCounters` (animated stat numbers)
- `public/img/` — service, sector, team and brand images used across the site

## Status

Freelance project for SAFSS Tech, currently in progress.
