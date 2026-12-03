# Intent: Anahata Safari Retreats concept redesign

Status: approved

## Problem
The current WordPress site (https://anahatasafariretreats.com/) hides key content in pop-ups
(destination facts, package details, full testimonials). "Why Choose Us" is images of text with
no alt text, so screen readers and search engines can't read it. Image alt text is wrong (Kenya,
Uganda and Rwanda are all labelled "Tanzania"). The hero copy appears 3 times, and the calls to
action compete ("How it works?", "Tell me more", "Let's Go", "Enquire Now", "Take the next step").

## Who it's for
- **Visitors:** yoga teachers and wellness professionals planning a group retreat in East Africa.
- **Owner:** my sister, who will review the concept and may adopt it.
- **Hiring managers:** reviewing this as a portfolio project.

## Success criteria
- All real content from the live site is in `src/data/content.js`, nothing invented, and gaps are marked `TODO`.
- One-page site with 9 sections, a sticky nav that scrolls to each one, and a mobile menu.
- No pop-ups. Destination facts, package features and full testimonials are visible on the page.
- One primary CTA everywhere: "Book a free discovery call", linking to Calendly.
- An enquiry form (name, email, group size, preferred destination, message) with client-side
  validation and accessible errors. It's UI only for now.
- Every image has accurate alt text. Placeholder images live in `public/images/` with clear names.
- Responsive from 320px up. Keyboard navigable with visible focus. Lighthouse accessibility score of 95 or higher.
- Tests, lint and build all pass.

## Scope
Static React + Vite + Tailwind single page. Content lives in one data file, with one component per section.

## Non-goals (for now)
- Sending the enquiry form (a later intent could use Formspree or Netlify Forms).
- Newsletter sign-up (the live site has one; we drop it to keep one CTA).
- CMS, multiple pages, prices, analytics, the real photos and logo.
- Deployment (a follow-up intent).

## Risks
- **Content accuracy:** copy must be copied exactly, not paraphrased. We'll extract it from the raw HTML.
- **"Why Choose Us" text** only exists inside images. We'll transcribe it from the images or leave a TODO.
- **Concept vs. live:** the owner must approve before anything replaces the real site.

## Decisions (resolved questions)
- **Prices:** the packages intentionally have no prices. This is by design, not a TODO.
- **Package names:** use the site's own names and subtitles, "Standard Retreat Package / Retreat Planning Only"
  and "Signature Retreat Package / Full Service Retreat Planning & Execution".
- **Phone:** keep it as "072 697 3639".
- **Newsletter:** left out for now.
- **Dependencies:** `lucide-react`, Vitest and React Testing Library are approved.
- **Why Choose Us:** the text comes from the live site's image, as six "Does this sound like you?" problems,
  each paired with a "Skip to the fun part" answer.
- **Privacy Policy:** the footer links to the existing page on the live site.

## Design

### Stack
- **App:** Vite + React with JavaScript (keeps it simple to learn; TypeScript could be a later intent).
- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite`. Colors and fonts are set once as `@theme` tokens in `src/index.css`.
- **Fonts:** Cormorant Garamond for headings and Inter for body, from Google Fonts.
- **Icons:** `lucide-react`. Decorative icons get `aria-hidden`.
- **Tests:** Vitest, jsdom, React Testing Library, user-event and jest-dom.

### Palette (earthy, premium)
| Token | Use | Hex |
|---|---|---|
| sand | page background | `#F7F1E8` |
| linen | cards | `#FBF8F3` |
| clay | primary CTA | `#9C5B3B` |
| ochre | accents | `#C49A4A` |
| olive | secondary | `#5E6B4E` |
| bark | text | `#2E2620` |

Text and button contrast must meet WCAG AA, which we'll check during the build.

### Content (`src/data/content.js`)
- **Shape:** named exports (`site`, `nav`, `hero`, `destinations[]`, `whyChooseUs`, `packages[]`, `steps[]`,
  `testimonials[]`, `about`, `contact`). Each destination has `{ id, name, image, imageAlt, description,
  highlights[], bestTime, tripLength }`.
- **Missing values:** use `null` plus a `// TODO:` comment. Components skip `null` fields, so the word "TODO" never shows on screen.
- **Images:** every image path lives in `content.js`. Swapping in a real photo means changing one file and one path.

### Components (one per section, in `src/components/`)
- **Nav:**
  - Sticky header with a "Skip to content" link.
  - Anchor links use CSS smooth scroll (turned off when `prefers-reduced-motion` is set). `scroll-margin-top` stops the header covering section titles.
  - Mobile menu button has `aria-expanded` and `aria-controls`. The menu closes on link click or Escape.
- **Hero:** one `h1`, a subheadline and the primary CTA. The repeated slider copy is removed.
- **Destinations:** four cards showing the description, highlights, best time and trip length, all visible.
- **WhyChooseUs:** six problem/answer pairs side by side on desktop and stacked on mobile, with alert and check icons.
- **Packages:** two cards. Signature has a "Most Popular" badge and reads "Everything in Standard, plus…". Sub-items appear as nested lists.
- **HowItWorks:** an ordered `<ol>` of 5 steps, each with an icon.
- **Testimonials:** three `<figure>`/`<blockquote>` cards with the full text.
- **About:** an image and the about text.
- **Contact:**
  - Contact details: `mailto:`, `tel:`, Instagram and Calendly.
  - EnquiryForm with name, email, group size, preferred destination (the 4 destinations plus "Not sure yet") and message.
- **Footer:** nav, contact links, Privacy Policy link and copyright with the current year.
- **Shared UI:** `CtaButton` is the single "Book a free discovery call" link, used everywhere, and `Section` is the section wrapper (`id`, heading).

### Enquiry form behavior
- **Validation:** the rules live in a pure `src/utils/validateEnquiry.js` (easy to unit-test and reusable on a server later):
  - Name, email and message are required.
  - Email must be a valid format.
  - Group size is optional, with no validation rule.
- **Errors:** checked on submit. Errors appear under each field, and fields use `aria-invalid` and `aria-describedby`.
  Focus moves to the first invalid field.
- **On success:** a `role="status"` message appears. Because the form isn't connected to anything yet, it honestly says
  "Concept preview: enquiries aren't sent yet". Nothing is stored or sent.

### Security and cost
- **No backend, secrets or cost:** it's a static site.
- **Safe rendering:** no `dangerouslySetInnerHTML`. Content renders as text.
- **External links:** they open with `rel="noopener noreferrer"`.

### Accessibility
- **Structure:** semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` and headings in logical order.
- **Keyboard:** visible focus rings and a 44px minimum touch target.
- **Images and links:** accurate alt text, and `aria-label` on icon-only links.
- **Motion:** respects reduced motion.

### Edge cases
- **Long text:** long content wraps cleanly at 320px.
- **Missing data:** fields with `null` values are hidden.
- **Mobile menu:** closes when you resize to desktop.
- **Form input:** extra spaces are trimmed before validation.

### Tests that prove it works
1. `validateEnquiry` unit tests cover valid input, each required field, a bad email, and an empty group size being accepted.
2. `EnquiryForm` tests check that errors show and focus moves to the first invalid field, and that valid input shows the success message.
3. `Nav` tests check that the mobile menu toggles `aria-expanded` and closes on link click and on Escape.
4. `App` tests check that:
   - All 9 sections render, and each nav link points to an existing section `id`.
   - Every `<img>` has non-empty alt text.
   - Every CTA links to Calendly.
5. Content integrity tests check for 4 destinations (each with highlights, best time and trip length), 5 steps, 3 testimonials
   and 6 why-choose-us pairs.
6. A manual check at 375px and 1280px, plus a Lighthouse accessibility score of 95 or higher.

### Content edits for the owner to confirm
These are the only changes made to the live site's wording:
- Removed a duplicate "Mount Kilimanjaro." line from the Kenya highlights (it seemed copied from Tanzania).
- Fixed a typo in the contact intro: "execute and unforgettable retreat" became "execute an unforgettable retreat".
- Dropped the How It Works intro, because every sentence in it repeats Hero or Why Choose Us copy.
- Dropped "Designed by Digital Precedence" from the footer, since it credits the old site's designer.
- Removed stray spaces and quote marks.
- Kept "Covid entry requirement information" as a package feature. It may be outdated, so the owner should decide.

### Build order (each step is a commit that leaves the app working)
1. Scaffold (Vite, Tailwind and Vitest) plus project CLAUDE.md and .gitignore.
2. `content.js` and its integrity tests.
3. Theme tokens, `Section`, `CtaButton`, and Nav with tests.
4. Hero, Destinations and WhyChooseUs.
5. Packages, HowItWorks, Testimonials and About.
6. `validateEnquiry`, EnquiryForm and Contact with tests, then Footer.
7. App-level tests, the accessibility pass and the README.
