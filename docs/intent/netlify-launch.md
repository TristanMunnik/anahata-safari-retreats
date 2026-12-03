# Intent: Ready to launch on Netlify

Status: approved

## Problem
The concept is ready to show, but:
- The enquiry form doesn't send anything.
- Shared links show no preview.
- Fonts load from Google, which causes a small layout shift.
- There's no hosting config or automatic checks, and the logo is a low-resolution screenshot.
- The repo stays public, so the licensed stock photos can't be in git. Deploys must work from a local build.

## Success criteria
- **Enquiry form:** the fields are name, email, group size, subject and message (subject replaces "Preferred
  destination"). Submissions go to the owner's email through Netlify Forms. The visitor sees an honest success
  or failure message.
- **Link previews:** sharing the site (WhatsApp, iMessage, LinkedIn) shows the hero photo, the business name and a
  description.
- **Fonts:** served from the site itself, with no Google Fonts request.
- **Netlify:** build settings in `netlify.toml`, caching and security headers in `public/_headers` (which also works
  with drag-and-drop deploys).
- **CI:** GitHub Actions runs lint, test and build on every PR and every push to `main`.
- **Logo:** made from the owner's high-resolution PNG (1836×857).
- **README:** live-demo placeholder, deploy steps (Netlify Drop) and form setup.
- **Quality:** tests, lint and build pass, Lighthouse accessibility stays at 100, and every link still works.

## Non-goals
- A private repo, or committing the licensed photos (the owner decided against it).
- A custom domain (a later step).

## Design
- **Netlify Forms with React:**
  - Netlify finds forms by scanning the deployed HTML, so `index.html` gets a hidden static copy of the form with
    the same field names.
  - The React form posts URL-encoded data (including `form-name`) to `/` with `fetch`.
  - A hidden "bot-field" honeypot catches spam bots.
  - The field is named `subject`, so the visitor's subject can be used for the email subject line.
  - Notification emails are switched on in the Netlify dashboard (Forms → Notifications), not in code.
- **Form states:**
  - While sending, the button is disabled.
  - On success, a thank-you message, and the form resets.
  - On failure, an error message with the email address, and the typed text is kept.
  - The status message is announced via `role="status"`.
- **Link previews:**
  - Open Graph and Twitter tags in `index.html`.
  - A 1200×630 preview image is generated from the free-licensed hero photo, so it can be committed.
  - The image URL must be absolute, so it's built from a `VITE_SITE_URL` value in `.env` (documented in `.env.example`).
- **Fonts:** `@fontsource-variable/inter` and `@fontsource-variable/cormorant-garamond`, imported in `main.jsx`.
- **Tests:**
  - The form posts the right encoded body, and handles success, failure and the field change.
  - `index.html` keeps its Netlify form in sync with the React form's fields.
  - The content tests check the new logo sizes.
