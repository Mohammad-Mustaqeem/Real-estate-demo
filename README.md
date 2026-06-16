# Aurelia Estates · Luxury Real Estate

A production-ready, fully responsive luxury real-estate brand website. Premium dark theme,
gold/bronze accents, glassmorphism, large rounded corners, and tasteful Framer Motion
animations throughout.

## Tech Stack

- **React 18** + **Vite 5**
- **React Router 6**
- **Tailwind CSS 3**
- **Framer Motion 11**
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, featured properties, why-us, categories, stats, testimonials, CTA |
| `/properties` | Filterable property grid with tabs, search, budget filter & pagination |
| `/properties/:id` | Property details — gallery, amenities, floor plan, agent, inquiry form, related |
| `/about` | Company story, mission/vision, achievements, timeline, team |
| `/services` | Six services, process steps, CTA |
| `/contact` | Contact form, details, socials, map placeholder |

## Project Structure

```
src/
├── components/
│   ├── common/    # AnimatedBackground, MouseGlow, PageTransition, ScrollToTop
│   ├── layout/    # Navbar, Footer, Layout, WhatsAppButton, Logo
│   ├── sections/  # Home page sections (Hero, FeaturedProperties, …)
│   └── ui/        # Button, PropertyCard, SectionHeading, Counter, PageHeader
├── data/          # properties, services, testimonials, team, site config
├── hooks/         # useScrolled, useCountUp
├── pages/         # Home, Properties, PropertyDetails, About, Services, Contact, NotFound
├── App.jsx
└── main.jsx
```

## Notes

- Property imagery is loaded from Unsplash for demo purposes — swap the URLs in
  `src/data/properties.js` and `src/data/site.js` with your own assets.
- The WhatsApp number lives in `src/data/site.js` (`whatsapp`).
- Forms are front-end only (simulated success state); wire them to your backend / email service.
