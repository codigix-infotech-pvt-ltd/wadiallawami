# Wadi Al Lawami — Landing Page

A fully responsive Next.js + Tailwind CSS landing page for Wadi Al Lawami, a plant
nursery and garden supplies business in Oman, built from the supplied design.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **React 19**
- **Tailwind CSS v4**
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view it. Build for production with:

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.tsx      Fonts (Fraunces + Inter) and global metadata
    page.tsx         Assembles all sections
    globals.css      Color/typography design tokens (Tailwind v4 @theme)
  components/
    Header.tsx        Sticky nav with mobile menu
    Hero.tsx           "Where Oman Comes To Grow" banner
    CategoryGrid.tsx   "Explore Our Range" 6-category grid
    Timeline.tsx       1987 / 2002 / 2012 milestones
    StoryBanner.tsx    "Growing Oman's Gardens Since 1987"
    IdeasForSpace.tsx  4 curated "shop the look" sets
    NurseryGallery.tsx "From Palms to Propagation Trays"
    WhyOurPlants.tsx   3-point trust section
    AdviceCTA.tsx      Advice form + wholesale/project panel
    Locations.tsx      Seeb & Mabelah location cards + map graphic
    BottomCTA.tsx      Final enquiry / WhatsApp banner
    Footer.tsx         Site footer
```

## Notes on imagery

Every photo in the original design has been replaced with a styled gradient
placeholder (see `src/components/Placeholder.tsx`) rather than a stock or
hotlinked photo, since I can't license or reproduce the source photography.
Swap these out for your real nursery/product photography:

- Replace `<Placeholder ... />` usages with `next/image` (or a plain `<img>`)
  pointing at your own image files placed in `/public`.
- The `palette` prop on `Placeholder` just picks a gradient tint (`forest`,
  `moss`, `clay`, `sand`, `navy`, `bloom`, `soil`, `water`) — safe to delete
  once real images are in.

## Responsive behaviour

- Mobile-first layout throughout; verified at common breakpoints (360–430px
  phones, 768–1024px tablets, 1280px+ desktop).
- Nav collapses to a slide-down menu below `xl` (1280px) to keep the
  7-item menu from crowding on tablets.
- All grids (category tiles, "ideas for your space", nursery gallery,
  footer columns) reflow from 1–2 columns on mobile up to their full desktop
  column count.

## Customization

- Colors, font families, and the `container-page` max-width all live in
  `src/app/globals.css` under `:root` / `@theme inline` — edit the hex
  values there to reskin the whole site.
- Copy (nav items, category names, form fields, footer links) is plain data
  arrays at the top of each component file.

## Content source (September 2026 update)

Home, Nursery, and Wholesale & Project Supply page copy was rewritten from
the client-supplied content briefs (`WAL_INTL_HOME_PAGE_UPDATED.docx`,
`WAL_INTL_NURSERY_PAGE_UPDATED.docx`, `WAL_WHOLESALE_AND_SUPPLY_PAGE_NEW.docx`),
including real business contact details centralized in `src/lib/siteContact.ts`
(office address, phone numbers, email) — update that one file to change the
contact info site-wide.

New sections added to match the briefs: Statement Break and Garden Finder
(Home); Shop The Look cross-link and Bulk & Project Supply teaser (Nursery);
Volume Supply Tiers, Container & Bulk Import Program, Trusted Institutions,
Seasonal Pre-Booking and Annual Agreement banners (Wholesale).

**On imagery:** this environment has no photo library or image-generation
tool, so every image slot on the site (`Placeholder.tsx`) is a styled
illustration, not a real photo. The component now supports an `alt` prop
carrying the descriptive alt text specified in the content briefs, ready to
swap in real photography — replace `<Placeholder ... />` with `next/image`
pointing at real files in `/public` once photos are available. The "Trusted
By Institutions" section on the Wholesale page is intentionally text-only
per the brief's guidance not to use official Royal Oman Police / ministry
emblems without permission.
