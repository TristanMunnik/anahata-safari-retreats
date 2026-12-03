# Anahata Safari Retreats (concept redesign)

Single-page marketing site for a safari retreat planning business. It's a concept rebuild of the
WordPress site at https://anahatasafariretreats.com/. Intent and design: `docs/intent/site-redesign.md`.

## Stack
React 19 + Vite, Tailwind CSS v4 (`@tailwindcss/vite`), lucide-react icons, Vitest + React Testing Library.

## Commands
- `npm run dev`: dev server
- `npm test`: run tests once (`npm run test:watch` to watch)
- `npm run lint`: ESLint
- `npm run build`: production build

Run test, lint and build before calling anything done.

## Conventions
- **All business copy and image paths live in `src/data/content.js`.** Components never hard-code marketing copy.
  Interface labels (form labels, button text, screen-reader text, "Best time to travel") may live in the component that uses them.
  Copy comes from the live site word for word. Never invent content. Mark unknowns as `null` with a `// TODO:` comment.
  Components skip `null` fields.
- **One component per page section** in `src/components/`. Shared pieces live in `src/components/ui/`.
- **One call to action:** "Book a free discovery call" via `CtaButton` (Calendly). Don't add competing CTAs.
  The desktop nav has no CTA. The phone menu keeps one.
- **Header and hero layout:**
  - Phones: one sticky bar (logo and menu button).
  - Desktop: a centered logo row that scrolls away, then a sticky links row.
  - The heights live in `--header-height` and `--sticky-height` in `index.css`. Update them whenever a nav row's
    height changes. The hero uses `--header-height` to fill the rest of the screen, and anchor jumps use `--sticky-height`.
- **Scrollbars are hidden** (the owner's choice) with the `no-scrollbar` utility on `html` and the destination dialog.
  Scrolling must still work by wheel, touch and keyboard.
- **Pop-ups:** only destination details open in a dialog (`DestinationDialog`, a native `<dialog>` opened with
  `showModal()`, which returns focus to its "Explore" button when it closes). Each destination's photo, name and
  description stay visible on the page. No other pop-ups or modals.
- **Visual style (avoid the generic template look):**
  - Use `Section` for headings: left-aligned, with no decorative divider.
    Choose `spacing`, `tone` and `introLayout` from its named options instead of passing padding or color classes.
  - Corners are `rounded-sm`. Don't combine outline rings with shadows on cards.
  - Use icons only where they carry meaning (menu, close, contact links). Never as bullet decoration.
  - Let photos and serif type carry the design. Avoid small uppercase spaced-out labels.
  - Text must meet WCAG AA contrast. Don't put semi-transparent text (e.g. `text-sand/85`) on colored backgrounds
    without checking it.
- **Colors and fonts** come from the `@theme` tokens in `src/index.css`. Don't use raw hex values in components.
- **Pure logic** (e.g. form validation) lives in `src/utils/` with unit tests.
- **Tests** sit next to the code (`*.test.jsx`) and query by role or label, as a user would.
- **Accessibility:**
  - Every image gets accurate alt text, and decorative icons get `aria-hidden`.
  - Use semantic landmarks with one `h1`.
  - Links that open in a new tab use `rel="noopener noreferrer"`.
- **Images:**
  - Originals live in `photos-original/` (git-ignored). Never put originals in `public/`, because Vite ships everything there.
  - `npm run images` (`scripts/optimize-images.js`) writes WebP files named `<name>-<width>.webp` to `public/images/`.
  - Render photos with `ResponsiveImage`, passing a `sizes` value that matches the layout. Only the first hero slide gets `priority`.
  - Image entries in `content.js` are `{ name, widths, width, height, alt }`. Alt text describes what's visible.
    Don't name places you can't verify from the photo.
  - Logos: the nav's script logo (`site.scriptLogo`) *is* the business name, so its alt text is "Anahata Safari Retreats".
    The round footer logo (`site.logo`) sits next to the name, so it's decorative (`alt: ''`).
  - What's committed: logos, favicons and free-licensed photos (the Unsplash hero, `hero-*`). Licensed stock photos
    (`slide-*`, destinations, About) are git-ignored. Name new stock images so `.gitignore` excludes them.
- **Sliders:** build them on `useSlides` and `SlideControls`. No autoplay. Hidden slides are `aria-hidden`, and `inert`
  if they could contain anything focusable. Swipes count only when mostly sideways and made with one finger.
  Name a slider "carousel" with `aria-roledescription`. Make it a `group` if it's inside a section that's already a region.

## Workflow
Feature branches (`feature/<name>`), small imperative commits, no attribution lines in commits or PRs.
