// How solid the nav should be, from 0 (fully transparent, at the very top) to 1 (fully solid cream).
// It grows evenly as the visitor scrolls through the hero, reaching 1 when the hero's bottom edge reaches
// the bottom of the nav. Rounded to 2 decimals, so tiny scroll movements don't re-render the nav for nothing.
export function navSolidity(scrolled, distance) {
  if (distance <= 0) return 1
  const progress = Math.min(Math.max(scrolled / distance, 0), 1)
  return Math.round(progress * 100) / 100
}

// Past this point, the nav's background is cream enough that dark links and the dark logo read better than white.
export const DARK_TEXT_FROM = 0.5
