# Anahata Safari Retreats: concept redesign

A rebuild of [anahatasafariretreats.com](https://anahatasafariretreats.com/) in React, Vite and Tailwind CSS. Anahata
plans all-inclusive safari retreats in Tanzania, Kenya, Uganda and Rwanda for yoga teachers and wellness professionals.

The live site runs on WordPress. This concept keeps the business's real content but fixes the structure, accessibility
and calls to action, in a codebase that's easy to keep improving.

![Desktop hero](docs/screenshots/desktop-hero.png)

| Mobile | Mobile menu |
|---|---|
| <img src="docs/screenshots/mobile-hero.png" alt="Mobile view of the hero section" width="300"> | <img src="docs/screenshots/mobile-menu.png" alt="Mobile navigation menu open" width="300"> |

## What changed from the live site

| Problem on the live site | Fix in this redesign |
|---|---|
| "Why Choose Us" is five images of text with no alt text, so screen readers and search engines can't read it | Real text: six problem → solution pairs ([screenshot](docs/screenshots/desktop-why-choose-us.png)) |
| Package features and full testimonials are hidden in pop-ups | Shown directly on the page |
| Destination pop-ups aren't accessible | Photo-led cards open an accessible `<dialog>`: focus stays inside, Escape and backdrop clicks close it, and focus returns to the card's button |
| Five competing CTAs ("How it works?", "Tell me more", "Let's Go", "Enquire Now", "Take the next step") | One CTA everywhere: **Book a free discovery call** (Calendly) |
| No enquiry form, only a newsletter sign-up | Enquiry form (name, email, group size, preferred destination, message) with accessible validation |
| The Kenya, Uganda and Rwanda photos all have the alt text "Tanzania" | Accurate alt text for every image |
| The hero copy appears three times, and the How It Works intro repeats copy from other sections | Repeated copy removed |

**Results:** Lighthouse scores 94 for performance and 100 for accessibility, best practices and SEO, with zero layout
shift. The page has no horizontal scroll from 320px up.

## Tech stack

- **React 19 and Vite**: fast dev server and a simple static build.
- **Tailwind CSS v4**: the brand colors and fonts are defined once as theme tokens in `src/index.css`.
- **lucide-react**: icons.
- **Vitest and React Testing Library**: tests query the page by role and label, the way users and screen readers find things.

## Getting started

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
```

> **Most photos aren't included in this repo.** Hero slides 2–4, the destination photos and the About photo are
> licensed stock images, so they can't be redistributed. The free-licensed first hero photo and the logos are included.
> A fresh clone runs fine, but those other photo spots show their alt text instead of an image. With the originals in
> `photos-original/`, `npm run images` generates the web versions.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run all tests once (`npm run test:watch` to watch) |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
src/
├── data/content.js        # all site text and image paths: one source of truth
├── components/            # one component per page section
│   ├── Nav.jsx  Hero.jsx  Destinations.jsx  WhyChooseUs.jsx  Packages.jsx
│   ├── HowItWorks.jsx  Testimonials.jsx  About.jsx  Contact.jsx  Footer.jsx
│   ├── EnquiryForm.jsx
│   └── ui/                # shared pieces: CtaButton, Section, InstagramIcon
├── utils/validateEnquiry.js   # pure validation logic, unit tested
└── index.css              # Tailwind theme tokens (colors, fonts)
public/images/             # placeholder images, ready to swap for real photos
docs/intent/               # the feature's intent and design doc
```

## Editing content and images

- **Text:** edit `src/data/content.js`. Components never hard-code copy.
- **Photos:** full-size originals go in `photos-original/` (git ignores them). `npm run images` turns them into
  small WebP files in `public/images/`, at two widths each, with location metadata removed. To change a photo:
  1. Put the original in `photos-original/`.
  2. Point its entry in `scripts/optimize-images.js` at the new file. A `crop` option fits wide photos into portrait slots.
  3. Run `npm run images`.
  4. Update its `width`, `height` and `alt` in `content.js`. The tests fail if a file is missing or the size doesn't match.

## Key decisions

- **Content as data.** Keeping all copy in one file lets the owner review the wording in one place, and lets tests check
  it (for example: 4 destinations, 5 steps, no visible "TODO").
- **Validation as a pure function.** `validateEnquiry` has no React in it, so it's easy to unit-test and can be reused
  when the form gets a backend.
- **The form is honest.** It isn't connected to a service yet, so the success message says so rather than pretending
  the enquiry was sent.
- **No prices.** The business discusses pricing on the discovery call, so packages list features only.
- **A transparent nav that never changes size.** The fixed header sits over the full-screen hero with a white logo,
  then fades to cream with a dark logo gradually as the visitor scrolls through the hero. Scroll position is read with React's
  `useSyncExternalStore`, the built-in way to subscribe to something outside React. The two transparent logo
  versions are generated from the original's beige-box screenshot by `npm run images`, which turns each pixel's
  darkness into opacity.
- **Full-width photography with readable text.** Photos behind text are decorative (`alt=""`) and sit under at
  least a 75% dark overlay, so the text keeps WCAG AA contrast even over the brightest part of the photo.
- **Sliders without a library.** The hero and testimonials share a small tested hook (`useSlides`) and a
  `SlideControls` component. There's no autoplay (moving content needs a pause control under WCAG 2.2.2). The hero only
  renders photos that have been seen plus both neighbours, so the first load stays fast. Testimonials share one grid
  cell, so the page never jumps between quotes.
- **Native `<dialog>` for destination details.** `showModal()` makes the page behind inert and keeps keyboard focus
  inside, so there's no focus-trap library to maintain. jsdom doesn't implement it, so the tests use a small stand-in
  (`src/test/setup.js`), and the real behavior was checked in a browser.
- **A deliberate, non-template look.** Left-aligned headings, full-width photography, a numbered timeline, one featured
  testimonial and sharp corners, instead of repeated centered headings and identical rounded card grids.
- **Responsive images.** Each photo comes in two widths with `srcset` and `sizes`, so phones download the small one.
  Every `<img>` has `width` and `height`, so the page never jumps while images load (Lighthouse layout shift: 0).
  The originals totalled about 60 MB, and the whole page now weighs about 460 KB.

## Roadmap

- Connect the enquiry form (e.g. Formspree or Netlify Forms)
- Preload the hero image so it shows sooner (Lighthouse estimates about 0.6 s faster)
- Deploy a live demo and add CI (test, lint and build on each PR)
- Self-host fonts to improve performance

## Photo credits

- Hero: [Acacia tree silhouetted against an african sunset](https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI)
  by Catherine Merlin on Unsplash ([Unsplash License](https://unsplash.com/license)).
- Testimonials background: [Acacia trees on golden savanna](https://unsplash.com/photos/acacia-trees-on-golden-savanna-92MgFhlWD-8)
  by David Clode on Unsplash ([Unsplash License](https://unsplash.com/license)).
- Why Choose Us background: [Illuminated safari lodge with a pool at dusk](https://unsplash.com/photos/Gq9DqlF2H7I)
  by Rafael Peier on Unsplash ([Unsplash License](https://unsplash.com/license)).
- Hero slides 2–4, the How It Works and Contact backgrounds, and the destination and About photos: licensed stock
  images supplied by the business, not included in this repo.

## How this was built

_TODO: write this section in your own words: the workflow, what you learned and what you'd do next._
