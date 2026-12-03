# Anahata Safari Retreats: concept redesign

[![CI](https://github.com/TristanMunnik/anahata-safari-retreats/actions/workflows/ci.yml/badge.svg)](https://github.com/TristanMunnik/anahata-safari-retreats/actions/workflows/ci.yml)

A rebuild of [anahatasafariretreats.com](https://anahatasafariretreats.com/) in React, Vite and Tailwind CSS. Anahata
plans all-inclusive safari retreats in Tanzania, Kenya, Uganda and Rwanda for yoga teachers and wellness professionals.

The live site runs on WordPress. This concept keeps the business's real content but fixes the structure, accessibility
and calls to action, in a codebase that's easy to keep improving.

**Live demo:** _coming soon (Netlify)_

![Desktop hero](docs/screenshots/desktop-hero.png)

| Mobile | Mobile menu |
|---|---|
| <img src="docs/screenshots/mobile-hero.png" alt="Mobile view of the hero section" width="300"> | <img src="docs/screenshots/mobile-menu.png" alt="Mobile navigation menu open" width="300"> |

## What changed from the live site

| Problem on the live site | Fix in this redesign |
|---|---|
| "Why Choose Us" is five images of text with no alt text, so screen readers and search engines can't read it | Real text: six before/after cards over a photo ([screenshot](docs/screenshots/desktop-why-choose-us.png)) |
| Package features and full testimonials are hidden in pop-ups | Shown directly on the page |
| Destination pop-ups aren't accessible | Photo-led cards open an accessible `<dialog>`: focus stays inside, Escape and backdrop clicks close it, and focus returns to the card's button |
| Five competing CTAs ("How it works?", "Tell me more", "Let's Go", "Enquire Now", "Take the next step") | One CTA everywhere: **Book a free discovery call** (Calendly) |
| No enquiry form, only a newsletter sign-up | An enquiry form (name, email, group size, subject, message) with accessible validation, sent to the owner's inbox via Netlify Forms |
| The Kenya, Uganda and Rwanda photos all have the alt text "Tanzania" | Accurate alt text for every image |
| The hero copy appears three times, and the How It Works intro repeats copy from other sections | Repeated copy removed |

**Results:** Lighthouse scores 100 for accessibility, best practices and SEO, with zero layout shift. Performance is
in the high 80s on Lighthouse's simulated slow mobile connection, held back by the headline only appearing once
React has run (see the roadmap). The page has no horizontal scroll from 320px up.

## Tech stack

- **React 19 and Vite**: fast dev server and a simple static build.
- **Tailwind CSS v4**: the brand colors and fonts are defined once as theme tokens in `src/index.css`.
- **Self-hosted variable fonts** (Fontsource): Cormorant Garamond and Inter, served with the site.
- **lucide-react**: icons.
- **sharp**: the image pipeline (`npm run images`).
- **Vitest and React Testing Library**: tests query the page by role and label, the way users and screen readers find things.
- **GitHub Actions**: lint, tests and a production build on every pull request.
- **Netlify**: hosting, and Netlify Forms for the enquiry form.

## Getting started

Requires Node 20 or newer.

```bash
npm install
cp .env.example .env   # then set VITE_SITE_URL (needed for link previews in production builds)
npm run dev            # http://localhost:5173
```

> **Most photos aren't included in this repo.** Hero slides 2–4, the How It Works and Contact backgrounds, and the
> destination and About photos are licensed stock images, so they can't be redistributed. The free-licensed photos
> (first hero slide, Why Choose Us and Testimonials backgrounds) and the logos are included. A fresh clone runs fine,
> but the other photo spots fall back to a solid color or their alt text. With the originals in `photos-original/`,
> `npm run images` generates the web versions.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run all tests once (`npm run test:watch` to watch) |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run images` | Turn the originals in `photos-original/` into optimized WebP files |

## Deploying to Netlify

The repo is public, so the licensed photos aren't in it. The site is therefore built on your own computer (where
the photos are) and uploaded with **Netlify Drop**:

1. In `.env`, set `VITE_SITE_URL` to the site's address (e.g. `https://anahata-safari-retreats.netlify.app`). Link
   previews need it for their image.
2. Run `npm run build`.
3. Drag the `dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop). To update the site later, rebuild
   and drag `dist` onto the site's **Deploys** page.

`public/_headers` (caching and security headers) is copied into `dist`, so it works with drag-and-drop deploys.
`netlify.toml` holds the build settings in case the site is ever built from Git instead.

### Enquiry form (Netlify Forms)

Netlify detects the form from a hidden copy in `index.html`, because it can't see forms that React creates. The
React form posts the same fields to `/`. A hidden honeypot field filters out spam bots. After the first deploy:

1. In the Netlify dashboard, open the site → **Forms**, and enable form detection if it's off. Then redeploy.
2. Under **Forms → Form notifications**, add an **email notification** for the `enquiry` form, sent to the owner's
   address.
3. Send a test enquiry from the live site and check it arrives.

The form only sends on Netlify. On the local dev server it shows its "couldn't be sent" message, which is expected.

## Project structure

```
src/
├── data/content.js        # all site text and image paths: one source of truth
├── components/            # one component per page section
│   ├── Nav.jsx  Hero.jsx  Destinations.jsx  DestinationDialog.jsx  WhyChooseUs.jsx
│   ├── HowItWorks.jsx  Packages.jsx  Testimonials.jsx  About.jsx  Contact.jsx  Footer.jsx
│   ├── EnquiryForm.jsx
│   └── ui/                # shared pieces: Section, CtaButton, ResponsiveImage, SlideControls, InstagramIcon
├── hooks/useSlides.js     # slider state, swipe handling
├── utils/                 # pure, unit-tested logic: validation, form submission, slide and nav-fade maths
└── index.css              # Tailwind theme tokens (colors, fonts)
scripts/optimize-images.js # the image pipeline
public/images/             # optimized images (stock ones are git-ignored)
public/_headers            # Netlify caching and security headers
docs/intent/               # each feature's intent and design doc
```

## Editing content and images

- **Text:** edit `src/data/content.js`. Components never hard-code copy.
- **Photos:** full-size originals go in `photos-original/` (git ignores them). `npm run images` turns them into
  small WebP files in `public/images/`, in several widths, with location metadata removed. To change a photo:
  1. Put the original in `photos-original/`.
  2. Point its entry in `scripts/optimize-images.js` at the new file. A `crop` option fits wide photos into portrait slots.
  3. Run `npm run images`.
  4. Update its `width`, `height` and `alt` in `content.js`. The tests fail if a file is missing or the size doesn't match.

## Key decisions

- **Content as data.** Keeping all copy in one file lets the owner review the wording in one place, and lets tests check
  it (for example: 4 destinations, 5 steps, no visible "TODO").
- **Pure logic in `src/utils/`.** Validation, form encoding and the nav-fade and slide maths have no React in them, so
  they're easy to unit-test.
- **Netlify Forms without a backend.** A hidden static copy of the form registers it with Netlify, and the React form
  posts to it with `fetch`. The visitor sees an honest success or failure message, and if sending fails, what they
  typed is kept.
- **No prices.** The business discusses pricing on the discovery call, so packages list features only.
- **A transparent nav that never changes size.** The fixed header sits over the full-screen hero with a white logo and
  fades to a solid tan as the visitor scrolls, finishing exactly when the hero headline reaches it (measured from the real
  layout). Scroll position is read with React's `useSyncExternalStore`, the built-in way to subscribe to something
  outside React. The white and dark transparent logos are generated from the owner's logo by `npm run images`, which
  turns each pixel's darkness into opacity.
- **Full-width photography with readable text.** Photos behind text are decorative (`alt=""`) and sit under at
  least a 75% dark overlay, so the text keeps WCAG AA contrast even over the brightest part of the photo.
- **Sliders without a library.** The hero and testimonials share a small tested hook (`useSlides`) and a
  `SlideControls` component. There's no autoplay (moving content needs a pause control under WCAG 2.2.2). The hero only
  renders photos that have been seen plus both neighbours, so the first load stays fast. Testimonials share one grid
  cell, so the page never jumps between quotes.
- **Native `<dialog>` for destination details.** `showModal()` makes the page behind inert and keeps keyboard focus
  inside, so there's no focus-trap library to maintain. jsdom doesn't implement it, so the tests use a small stand-in
  (`src/test/setup.js`), and the real behavior was checked in a browser.
- **A deliberate, non-template look.** Left-aligned headings, full-width photography, a numbered timeline, before/after
  cards and sharp corners, instead of repeated centered headings and identical rounded card grids.
- **Responsive images.** Each photo comes in several widths with `srcset` and `sizes`, so phones download the small
  one. Every `<img>` has `width` and `height`, so the page never jumps while images load. The originals totalled
  about 60 MB.
- **Self-hosted fonts.** No connection to Google Fonts, and no late font swap shifting the hero text.
- **Link previews.** Open Graph tags and a 1200×630 share image (the free hero photo with the logo) show a proper
  preview when the site is shared on WhatsApp, iMessage or LinkedIn.

## Roadmap

- Pre-render the page's HTML at build time, so the headline is in the page before any JavaScript runs (the main
  remaining performance gain: Lighthouse's largest-paint time is limited by React rendering in the browser)
- Custom domain on Netlify
- A photo of the founders for the About section

## Photo credits

- Hero: [Acacia tree silhouetted against an african sunset](https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI)
  by Catherine Merlin on Unsplash ([Unsplash License](https://unsplash.com/license)). Also used for the link-preview image.
- Testimonials background: [Acacia trees on golden savanna](https://unsplash.com/photos/acacia-trees-on-golden-savanna-92MgFhlWD-8)
  by David Clode on Unsplash ([Unsplash License](https://unsplash.com/license)).
- Why Choose Us background: [Illuminated safari lodge with a pool at dusk](https://unsplash.com/photos/Gq9DqlF2H7I)
  by Rafael Peier on Unsplash ([Unsplash License](https://unsplash.com/license)).
- Hero slides 2–4, the How It Works and Contact backgrounds, and the destination and About photos: licensed stock
  images supplied by the business, not included in this repo.

## How this was built

_TODO: write this section in your own words: the workflow, what you learned and what you'd do next._
