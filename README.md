# Servico.xyz — Online Service Portal

A full-featured home service booking platform built with **React 18 + Vite + Tailwind CSS**, modeled after [Sheba.xyz](https://sheba.xyz).

## Features

- 🏠 **45+ Services** across 17 categories (AC Repair, Cleaning, Beauty, Shifting, Health & Care, Men's Salon, Electronics, Plumbing, Pest Control, Car Care, Painting & Renovation, and more)
- 🔍 **Live Search** with instant suggestions in the Navbar
- 📍 **Location Selector** — 50+ Dhaka areas
- 🛒 **4-Step Booking Flow** — Details → Schedule → Payment → Confirmation
- 🗂 **Service Detail Pages** — 5 tabs: Overview, FAQ, How to Order, Review, Details
- 👤 **Auth System** — Login (mobile/email), Register with validation
- 📊 **User Dashboard** — My Bookings, Profile, Provider Dashboard
- 📱 **Fully Responsive** — Mobile-first design
- ✅ **Deploy Ready** — Netlify `_redirects` + `vercel.json` included

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling |
| React Router 6 | Client-side routing |
| Lucide React | Icons |
| localStorage | Auth persistence |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (runs on http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Demo Login

- **Email:** any email (e.g. `test@test.com`)
- **Password:** `password`

## Project Structure

```
src/
├── components/
│   ├── Hero/           # Homepage hero banner with search
│   ├── HowItWorks/     # 3-step process section
│   ├── Navbar/         # Top nav with location, search, category row
│   ├── Testimonials/   # Customer reviews
│   ├── FAQ.jsx         # Accordion FAQ
│   ├── common/         # StarRating, ScrollToTop
│   └── ui/Footer/      # Footer with contact info
├── contexts/
│   └── AuthContext.jsx # Auth state (login, register, logout, bookings)
├── data/
│   └── services.jsx    # All 45 services, 17 categories, testimonials
├── layout/
│   └── Root.jsx        # Navbar + Outlet + Footer wrapper
├── pages/
│   ├── Home.jsx        # For Your Home, Recommended, Trending, Stats
│   ├── AllServices.jsx # Sidebar + grouped category view
│   ├── ServiceDetail.jsx # Tabbed service detail page
│   ├── BookingPage.jsx # 4-step booking flow
│   ├── Login.jsx       # Mobile/email toggle login
│   ├── Register.jsx    # Registration form
│   ├── About.jsx       # About page
│   ├── Contact.jsx     # Contact form
│   ├── NotFound.jsx    # 404 page
│   └── Dashboard/      # User dashboard, bookings, profile
└── routes/
    └── Router.jsx      # All routes defined here
```

## Deploy to Netlify

1. Run `npm run build`
2. Drag-and-drop the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)
3. The `public/_redirects` file is already included for React Router support

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

The `vercel.json` file is already configured for SPA routing.

## Customization

- **Brand name/colors:** Edit `tailwind.config.js` (primary color) and search-replace "Servico" with your brand name
- **Services:** Edit `src/data/services.jsx` — add/remove services and categories
- **Contact info:** Edit `src/components/ui/Footer/Footer.jsx`
- **Locations:** Edit the `locations` array in `src/data/services.jsx`

---

© 2026 Servico Platform. Built for FNF Planet project.
