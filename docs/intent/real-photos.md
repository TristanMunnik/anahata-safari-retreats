# Intent: Replace placeholder images with real photos

Status: approved

## Problem
The site uses labelled SVG placeholders. The owner has supplied her real photos. Large originals would slow the
page down, especially on phones.

## Success criteria
- Every placeholder is replaced by a real photo, and the placeholder SVGs are deleted.
- Each photo is resized and compressed. The goal is under about 250 KB per image at the largest size.
- Phones download smaller versions than desktops.
- Alt text describes each real photo, using the owner's descriptions, and no "Placeholder" text remains.
- The layout doesn't jump while images load.
- Lighthouse accessibility stays at 100, and performance doesn't drop below the current 87.
- Tests, lint and build all pass.

## Non-goals
- Image galleries, sliders or lightboxes.
- A CMS or image hosting service.

## Design

### Files
- **`photos-original/`:** the full-size originals. Git ignores them.
- **`scripts/optimize-images.js`** (new) reads the originals and writes WebP files to `public/images/`, two sizes each.
  It's run with `npm run images`, so it can be re-run whenever a photo changes.
- **`public/images/`:** the generated files, such as `tanzania-600.webp` and `tanzania-1200.webp`. The placeholder SVGs are removed.
- **`src/data/content.js`:** each image becomes `{ name, width, height, alt }`.
- **`src/components/ui/ResponsiveImage.jsx`** (new) is one shared `<img>` that builds `srcset` and `sizes` from the name.
  Hero, Destinations and About use it.
- **Logo (only if supplied):** an image in the Nav and Footer instead of the text wordmark, keeping the business name as its alt text.

### Image sizes
| Image | Sizes made | Shown at |
|---|---|---|
| Hero | 800 and 1600px wide | Half the screen on desktop, full width on phones |
| Destinations ×4 | 600 and 1200px wide | Half the screen on desktop, full width on phones |
| About | 600 and 1000px wide | Half the screen on desktop, full width on phones |

### Why these choices
- **WebP** is about 30% smaller than JPEG at the same quality and works in all current browsers.
- **`srcset` and `sizes`** let the browser pick the smallest file that still looks sharp on that screen.
- **`width` and `height` on every `<img>`** reserve space before the image loads, so the page doesn't jump (layout shift).
- **Loading priority:** the hero loads first (`fetchpriority="high"`), and the rest lazy-load as you scroll.
- **Location data:** EXIF metadata, including phone GPS location, is removed from the web copies.
  Photos shouldn't reveal where they were taken.

### Dependency
**`sharp`** (dev-only) does the resizing and compression. It's the standard Node image library, and it's only used by
the script, never shipped to visitors.

### Tests
- A content test checks that every image in `content.js` has a matching file in `public/images/` for each size.
- A content test checks that no alt text starts with "Placeholder".
- A `ResponsiveImage` test checks that it renders the right `srcset`, `sizes`, `width`, `height` and alt text.
- Manual checks: screenshots at 375px and 1280px, plus a Lighthouse run.

### Risks
- **Photos may not fit the card shapes.** `object-cover` crops to fill. If an important part is cut off (e.g. a face),
  set a focus point per image with `object-position`.
- **Alt text needs the owner's descriptions.** Without one, the alt is set to `null` with a TODO and flagged, never guessed.

## Open questions
1. OK to add `sharp` as a dev dependency?
2. Do the photos include a logo?
3. Work on a new `feature/real-photos` branch from `feature/site-redesign` (which hasn't merged yet, since there's no GitHub remote)?
