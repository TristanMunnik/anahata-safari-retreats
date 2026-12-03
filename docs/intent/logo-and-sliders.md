# Intent: Script logo in the nav, hero photo slider, testimonial slider

Status: approved

## Problem
- The nav uses the round photo logo and the business name in a plain serif font. The owner's real script logo
  ("Anahata / Safari Retreats") isn't used.
- The hero shows one photo. The owner wants several photos the visitor can click through.
- The testimonials take up a lot of space. The owner wants one at a time, as a slider.

## Success criteria
- **Nav:** slightly taller, shows the script logo, and its background matches the logo's beige (#FAEFD8),
  so the logo sits seamlessly on it.
- **Hero:** several photos with previous/next buttons, dot buttons and swipe on touch screens. The headline and CTA stay fixed.
- **Testimonials:** one testimonial at a time with previous/next buttons and dots. The section's height doesn't jump between quotes.
- **Accessibility:** both sliders work with a keyboard and a screen reader, and Lighthouse accessibility stays at 100.
- **Quality:** no layout shift and no horizontal scroll from 320px up. Tests, lint and build pass.

## Non-goals
- **Autoplay.** Moving content needs a pause control (WCAG 2.2.2) and tends to annoy visitors. Slides change only when the visitor acts.
- **A carousel library.** The logic is small enough to write and test ourselves.

## Design

### Logo and nav
- **Logo file:** the screenshot (`photos-original/screenshot-2026-12-03-154154LOGO.png`, 225×105) becomes `logo-script.webp`
  via `npm run images`.
- **New color token:** `--color-cream: #faefd8` (the logo's background). The nav uses `bg-cream`.
- **Nav layout:** the script logo replaces the round logo plus text. The nav grows from 64/80px to 80/96px tall.
  The logo's alt text is "Anahata Safari Retreats", since the image is now the business name.
  The footer keeps the round logo.
- **Risk:** the screenshot is small, so the logo may look slightly soft on high-resolution screens.
  The fix is the original logo file (SVG or a large PNG) from the owner.

### Shared slider logic
- **`src/utils/slides.js`:** pure functions `nextIndex` and `previousIndex` that wrap around, with unit tests.
- **`src/hooks/useSlides.js`:** the current slide plus `next`, `previous` and `goTo`, and touch swipe handlers
  (a horizontal swipe of 50px or more).

### Hero slider
- **Photos:** proposed set (open question 1):
  1. The current Unsplash acacia at sunset.
  2. The hot-air balloons over the river (spare).
  3. The acacia at sunset (spare).
  4. The woman on the rocks overlooking the savanna (spare).
- **Layout:** the photos are stacked and the visible one fades in (instant with reduced motion). Only the first loads
  with high priority, and the rest lazy-load. Hidden slides are `aria-hidden`.
- **Controls:** "Previous photo" and "Next photo" buttons, plus dot buttons labelled "Show photo 2 of 4", with the
  current dot marked `aria-current`.
- **Screen readers:** the slider is a region labelled "Photos" with `aria-roledescription="carousel"`.
  A polite live region announces "Photo 2 of 4" after each change.

### Testimonial slider
- **Display:** one quote at a time, in the large featured style. All quotes are stacked in the same grid cell, so the box
  is as tall as the longest one and nothing jumps.
- **Controls:** "Previous testimonial" and "Next testimonial" buttons, dots, and a "1 / 3" counter.
- **Screen readers:** hidden quotes are `inert` and `aria-hidden`, and a live region announces changes.

### Content and licences
- **Image data:** hero images become an array (`hero.images`) in `content.js`, and the script logo is added to `site`.
- **Licences:** the extra hero photos are the owner's licensed Adobe Stock spares, so like the destination photos
  they stay out of git. The Unsplash photo and the logo are committed.

### Tests
- **`slides.js`:** wrapping forward and backward, and a single slide.
- **Hero slider:** next/previous change the visible photo, the dots jump to a photo, and the announcement updates.
- **Testimonial slider:** the same checks, and every quote stays in the page markup.
- **Nav:** the script logo link has the business name as its accessible name.
- **Manual checks:** keyboard, swipe (emulated touch) and screenshots at 375, 1024 and 1280px.

## Open questions
1. Hero photos: are these 4 OK, or a different mix? The other spares are yoga above misty hills and the elephant panorama.
2. Autoplay: confirm no autoplay (recommended). Otherwise it needs a visible pause button.

## Decisions
1. Hero photos: the 4 proposed (Unsplash acacia, balloons, acacia sunset, woman on rocks). Approved.
2. No autoplay.

## Follow-up changes (requested after the first build)
- **Nav:** on desktop, the logo sits on its own centered row (which scrolls away) above a sticky row of larger links
  (`text-base`). The nav CTA button is removed. The phone menu keeps its CTA.
- **Hero:** it fills the screen below the header (`100svh - --header-height`), so it reaches the bottom of the window at the top of the page.
- **Scrollbars:** hidden on the page and in the destination dialogs (`no-scrollbar` utility). Scrolling still works by wheel, touch and keyboard.
- **Verified in Edge at 375, 1024 and 1280px:** the hero bottom equals the viewport height, scrollbar width is 0,
  anchor jumps land below the sticky bar, and the logo link returns to scroll position 0.
- **Known follow-up:** a small, intermittent layout shift (CLS ≤ 0.03) when the Google-hosted heading font loads late.
  Self-hosting the fonts would remove it.
