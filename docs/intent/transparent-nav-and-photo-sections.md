# Intent: Transparent nav, bigger logo, full-width photo sections

Status: approved

## Problem
- The nav sits above the hero as a solid cream block. The owner wants it transparent over the hero photo, like
  premium travel sites.
- On desktop, the logo row scrolls away and the nav shrinks to the links row. The owner wants the whole nav (logo and
  links) to stay the same size while scrolling.
- The logo is a little small.
- Apart from the hero, destination cards and About photo, the page is mostly text. The owner wants more full-width photography.

## Success criteria
- **Transparent nav:** at the top of the page, the nav (logo and links) sits over the hero photo, with a white logo
  and white links. Once the hero has scrolled behind it, the nav turns solid cream with the dark logo and dark links.
- **Constant size:** the nav stays the same size at all times. Nothing collapses on scroll.
- **Logo:** bigger on all screen sizes (softness is acceptable, since the owner will supply the original file later).
- **Photos:** at least two sections get full-width photo backgrounds, plus one full-width photo band.
- **Quality:** text over photos is readable (strong overlays). Lighthouse accessibility stays at 100. No horizontal scroll from 320px up.
- Tests, lint and build all pass.

## Non-goals
- Replacing the logo screenshot with the original file (the owner will supply it).
- Parallax or scroll animations.

## Design

### Logo
- **Two transparent versions:** `npm run images` makes them from the screenshot. The beige background is removed by
  turning how dark each pixel is into opacity, after a 2× smooth enlargement. The versions are `logo-script-light`
  (white, for over photos) and `logo-script-dark` (bark, for the cream nav). The old beige-box logo file is removed.
  A prototype was checked visually, and both versions read cleanly.
- **Size:** 64px tall on phones (was 56px) and 96px on desktop (was 80px).

### Nav (`Nav.jsx`)
- **Position:** one `<header>`, `fixed` to the top so it overlays the hero, and the same height at all times.
  Phones: an 80px bar with the logo and the menu button. Desktop: a 112px logo row plus a 56px links row.
- **Two states:**
  - *Over the hero:* transparent background, white logo and links.
  - *Solid:* cream background, dark logo and links, and a bottom border.
  - The switch happens when the hero's bottom edge passes under the nav. A passive scroll listener compares
    `window.scrollY` with the hero's height minus the nav's height. Colors fade over about 300ms, and instantly with reduced motion.
- **Phone menu:** opening it forces the solid state, so the menu is always readable.
- **Readable over bright slides:** the hero gets a soft dark gradient across its top edge.
- **CSS variables:** `--header-height` becomes the full fixed nav height (80px on phones, 168px on desktop).
  `--sticky-height` was removed, since nothing scrolls away now, so one variable covers both. The hero fills the full
  screen (`100svh`) and pads its content down by `--header-height`. `scroll-padding-top` on `html` uses it too, so
  anchor jumps and keyboard focus never land under the header.

### Full-width photo sections
| Where | Photo | Treatment |
|---|---|---|
| New band between Destinations and Why Choose Us | Elephant panorama (owner's stock spare, very wide) | A photo strip across the whole width (about 45% of the screen height), with no text. The alt text describes the scene. |
| How It Works | Yoga above misty hills (owner's stock spare) | A full-width background photo with a strong dark overlay, and light text for the timeline and heading |
| Testimonials | Acacia trees on golden savanna, by David Clode on [Unsplash](https://unsplash.com/photos/acacia-trees-on-golden-savanna-92MgFhlWD-8) (free licence, can be committed) | Replaces the plain olive band: the photo with a dark olive-tinted overlay, quotes in light text |

- **Accessibility:** background photos sit behind text and are decorative, so they get `alt=""` (WCAG's rule for
  decorative images). The band photo isn't behind any text, so it gets descriptive alt text.
- **Readability:** overlays are at least 70% dark, and the light text stays fully opaque.
- **Performance:** all three are below the fold and lazy-loaded.

### Licences
- The elephant and yoga photos are stock, so they stay out of git (named `bg-*`, which git ignores).
- The Unsplash savanna photo is committed and credited in the README.

### Tests
- **Nav:**
  - Starts transparent with the white logo.
  - Turns solid once scrolled past the hero (simulated scroll).
  - Is solid whenever the phone menu is open.
  - The logo link is still named "Anahata Safari Retreats".
- **Content:** every new image has its files, and decorative background images are marked as decorative.
- **App:** still a single `h1`, and the photo count updated.
- **Manual checks:**
  - Screenshots at 375, 1024 and 1280px, both at the top of the page and scrolled.
  - The nav height is measured as constant while scrolling.
  - Lighthouse.

## Open questions
None. The owner asked for this layout and said "whatever you think looks best" for the photo sections.

## Follow-up changes (requested after the first build)
- **Gradual nav:** instead of switching once the hero has passed, the nav fades from transparent to solid cream
  in step with scrolling through the hero (`navSolidity` in `src/utils/navProgress.js`, a tested pure function).
  The logos cross-fade with it. Testing in the browser showed that a fade spread over the whole hero left the nav
  half-transparent just as the big hero headline scrolled under it, which made both unreadable. So the fade now
  finishes exactly when the headline reaches the nav (measured from the real layout, so it works at every screen
  size), and the nav blurs what passes behind it as it fills in. After code review, the links stay white with a soft
  shadow until 75% solid, the point where dark text passes contrast on the cream.
  The links switch from white to dark at the halfway point, because at mid-fade neither colour reads well.
- **Elephant photo:** moved from a standalone photo band to the Contact section's background (decorative, darkened).
  The enquiry form keeps its solid card. Contact was chosen so photo and plain sections keep alternating down the page.
