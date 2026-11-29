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
- **No pop-ups or modals** for content. Everything is visible on the page.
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
  - Render photos with `ResponsiveImage`, passing a `sizes` value that matches the layout. Only the hero gets `priority`.
  - Image entries in `content.js` are `{ name, widths, width, height, alt }`. Alt text describes what's visible.
    Don't name places you can't verify from the photo. The logo is decorative (`alt: ''`) because the business name sits next to it.

## Workflow
Feature branches (`feature/<name>`), small imperative commits, no attribution lines in commits or PRs.
