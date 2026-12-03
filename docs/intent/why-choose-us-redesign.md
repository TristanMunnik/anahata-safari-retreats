# Intent: Why Choose Us redesign with a background photo

Status: draft (the owner chose the photo and the layout from previews; waiting for the owner to mark it approved)

## Problem
The Why Choose Us section is plain rows of text on a flat background. The owner doesn't enjoy the design and
wants a background photo, like How It Works, Testimonials and Contact.

## Success criteria
- **Photo:** a full-width background photo behind the section, darkened so the text passes WCAG AA.
- **Cards:** the six problem → answer pairs become before/after cards in a 2-column grid (1 column on phones).
  Each shows the worry in small italics, then the answer larger and clearer.
- **Copy unchanged:** all copy stays word for word from `content.js`.
- **Quality:** Lighthouse accessibility stays at 100, no horizontal scroll from 320px up, and tests, lint and build pass.

## Design
- **Photo:** "Illuminated safari lodge with a pool at dusk" by Rafael Peier on
  [Unsplash](https://unsplash.com/photos/Gq9DqlF2H7I). Its page says "Free to use under the Unsplash License", and
  the location is Tanzania. It's saved as `free-lodge-dusk` (committed, credited in the README).
  It's decorative (`alt: ''`), with the `bark` overlay.
- **Lead-in:** "Does this sound like you? → Skip to the fun part" sits under the heading, so the card structure is clear.
- **Cards:** a `<ul>` of six `<li>` cards. Each is a darkened, lightly blurred card with a thin light border:
  - the problem in italic serif, in light sand text;
  - a short ochre rule (decorative);
  - the answer in larger linen text.
  - The screen-reader prefixes ("Does this sound like you?" / "Skip to the fun part:") stay on each card.
- **Tests:** the section shows all six pairs as list items and keeps the screen-reader prefixes. The content and
  App tests count the new decorative background.
