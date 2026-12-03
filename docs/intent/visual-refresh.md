# Intent: Visual refresh: less template-like, photo-led, destination pop-ups

Status: approved

## Problem
The site works, but it looks like a generated template:
- Every section uses the same centered heading with a gold line underneath.
- Card grids look identical, with very rounded corners, an outline and a shadow.
- There are icons everywhere, small uppercase spaced-out text, and the same spacing in every section.

The owner also prefers the old site's pattern of clicking a destination to read more in a pop-up.

## Who it's for
The owner reviewing the concept, retreat hosts browsing the site, and hiring managers.

## Success criteria
- **Hero:** a full-width photo hero with a free-licensed East African photo and the headline over the image.
- **Destinations:** each card is led by its photo. "Explore <country>" opens an accessible dialog with the highlights,
  best time to travel and suggested trip length.
- **No repeated template:** headings are mostly left-aligned, there are fewer icons, corners are sharper,
  there are no outline-plus-shadow cards, and sections vary in layout and spacing.
- **No copy changes:** all copy stays word for word from `content.js`.
- **Quality:** Lighthouse accessibility stays at 100, with no horizontal scroll from 320px up.
- Tests, lint and build all pass.

## Non-goals
- New copy or sections, such as a founders block or awards. These need real content from the owner first.
- A transparent nav over the hero. It needs scroll-dependent styling and contrast handling, so it can be a later follow-up.
- A script or handwritten font. It's an extra font download and can easily look gimmicky. Revisit with the owner.

## Design

### Hero photo (free licence)
| Option | Photo | Licence |
|---|---|---|
| **A (recommended)** | Acacia silhouetted at dawn, Maasai Mara, by Catherine Merlin ([Unsplash](https://unsplash.com/photos/acacia-tree-silhouetted-against-an-african-sunset-Q4QXdCCbVzI)) | Unsplash License: free for commercial use, no attribution required |
| B | Acacia trees on golden savanna, Masai Mara, by David Clode ([Unsplash](https://unsplash.com/photos/acacia-trees-on-golden-savanna-92MgFhlWD-8)) | Unsplash License |

- **Source file:** the original goes in `photos-original/` and is processed by `npm run images` as usual.
- **Committed:** unlike the Adobe Stock photos, a free-licensed photo can be in the public repo. The `.gitignore`
  gets an exception for the hero files.
- **Credit:** a "Photo credits" line goes in the README. It isn't required, but it's good practice.
- **The current hero photo** (the woman on the rocks) moves to the spares list.

### Section by section
| Section | Change |
|---|---|
| Hero | The photo fills the full width and most of the screen height. A dark gradient sits on the left so the white text stays readable. The headline, subheading and CTA are left-aligned on top. The uppercase country list is removed. |
| Section headings (`Section.jsx`) | Left-aligned, with no gold line. The intro sits beside or under the heading, not centered. |
| Destinations | A 2×2 grid of tall photo cards. The name and description sit on the photo over a soft gradient, with an "Explore <country>" button. Facts move into a dialog. |
| Destination dialog (new `DestinationDialog.jsx`) | Built on the native `<dialog>` element with `showModal()`, which keeps focus inside and makes the page behind inert. Escape and the close button close it, and so does clicking the backdrop. Focus returns to the button that opened it. Shows the photo, the facts and the single CTA. Page scrolling is locked while it's open. |
| Why Choose Us | The green header table and circle icons are removed. Problems and answers become two columns separated by fine lines, with the problems in italic serif as if spoken by the visitor. |
| How It Works | The 5 cards with icons are replaced by a horizontal timeline with large serif numbers 01–05 (stacked on mobile). The "Step" labels and icons are removed. |
| Packages | Smaller corners, no outline or shadow. The Signature package becomes a dark card (bark background, light text) instead of an outlined one. Plain lists with ochre markers instead of a check icon on every line. |
| Testimonials | One large featured quote plus two smaller ones, instead of 3 equal cards. The quote-mark icons are removed. |
| About, Contact, Footer | Smaller corners and no shadows. Content unchanged. |
| Global | The calendar icon is removed from the CTA, section spacing varies, and the large rounded corners and outline-plus-shadow styles are removed. |

### Rule change
CLAUDE.md's "No pop-ups or modals" becomes: "Destination details open in an accessible `<dialog>`. No other pop-ups.
Summary content (photo, name, description) is always visible on the page."

### Risks
- **Text readability over a photo.** Fix: a gradient overlay, then a contrast check in Lighthouse and screenshots.
- **jsdom doesn't fully implement `<dialog>`.** Fix: a small `showModal` and `close` stand-in in `src/test/setup.js`, and a
  manual browser check of focus, Escape and backdrop clicks.
- **Content hidden in dialogs is less visible to search engines.** It's still in the page markup, and the summary is always shown.

### Tests
- DestinationDialog:
  - Opening "Explore Kenya" shows a dialog titled Kenya with its highlights, best time and trip length.
  - The close button and Escape both close it.
  - Focus returns to the button that opened it.
- App tests updated: the destination facts now live inside dialogs. There's still a single `h1`.
- Existing tests keep passing (nav, form, content, images).
- Manual checks: screenshots at 375px, 1024px and 1280px, keyboard-only use of the dialog, and Lighthouse.

### Build order
On a `feature/visual-refresh` branch:
1. Add the hero photo and set up its credit and gitignore exception.
2. Hero.
3. Section headings.
4. Destination cards and dialog, with tests.
5. Why Choose Us.
6. How It Works.
7. Packages.
8. Testimonials.
9. Global tidy-up, then screenshots and Lighthouse.

## Open questions
1. ~~Hero photo: A or B?~~ Decided: A (dawn acacia).
