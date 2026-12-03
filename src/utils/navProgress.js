// How solid the nav should be, from 0 (fully transparent) to 1 (fully solid nav colour), after scrolling `scrolled`
// pixels. It grows evenly and reaches 1 after `distance` pixels. The caller sets `distance` to how far the hero
// headline is from the nav, so the nav is solid before the headline scrolls behind it. Rounded to 2 decimals,
// so tiny scroll movements don't re-render the nav for nothing.
export function navSolidity(scrolled, distance) {
  if (distance <= 0) return 1
  const progress = Math.min(Math.max(scrolled / distance, 0), 1)
  return Math.round(progress * 100) / 100
}

// The links switch from white to dark once the nav is at least this solid. Below it, white text (with a soft
// shadow) reads better. From here the nav colour is opaque enough for dark text to pass WCAG AA, even over a dark photo.
export const DARK_TEXT_FROM = 0.75

// How strongly the nav blurs whatever passes behind it, at full solidity (in px). Grows with the fade, so text
// scrolling under a half-transparent nav becomes a soft blur instead of competing letters.
export const MAX_BLUR_PX = 12
