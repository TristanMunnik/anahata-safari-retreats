import ResponsiveImage from './ResponsiveImage.jsx'

// Shared section wrapper: a labelled, left-aligned heading with an optional intro beside it.
// `spacing` and `tone` are named options rather than raw classes, because two Tailwind classes for
// the same property (e.g. py-20 and py-32) don't override each other by the order they're written in.
const spacingClasses = {
  default: 'py-20 md:py-28',
  tight: 'py-16 md:py-20',
  loose: 'py-24 md:py-36',
}

const toneClasses = {
  light: { heading: 'text-bark', intro: 'text-stone' },
  dark: { heading: 'text-linen', intro: 'text-sand' },
}

// Darkening layers for sections with a background photo. Each keeps light text above WCAG AA contrast even
// over the brightest part of the photo (the overlay is at least 75% dark).
const overlayClasses = {
  bark: 'bg-bark/80',
  'bark-strong': 'bg-bark/75 md:bg-linear-to-r md:from-bark/90 md:via-bark/75 md:to-bark/65',
}

// `intro` is text or short inline content (it renders inside a <p>). `introLayout`: 'beside' puts a long intro next to the
// heading on wide screens, and 'below' suits a short line.
// `background` (optional): a decorative full-width photo behind the section, darkened by `overlay`. Use with tone="dark".
// The section also gets a dark background color, so the light text stays readable if the photo is missing
// (stock photos aren't in the repo, so a fresh clone has none).
export default function Section({
  id,
  heading,
  intro,
  introLayout = 'beside',
  spacing = 'default',
  tone = 'light',
  background,
  overlay = 'bark',
  className = '',
  children,
}) {
  const headingId = `${id}-heading`
  const colors = toneClasses[tone]
  const beside = intro && introLayout === 'beside'

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`px-4 sm:px-6 ${spacingClasses[spacing]} ${background ? 'relative isolate overflow-hidden bg-bark' : ''} ${className}`}
    >
      {background && (
        <>
          <ResponsiveImage image={background} sizes="100vw" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className={`absolute inset-0 -z-10 ${overlayClasses[overlay]}`} aria-hidden="true" />
        </>
      )}
      <div className="mx-auto max-w-6xl">
        <header
          className={`mb-12 max-w-3xl md:mb-16 ${beside ? 'md:grid md:max-w-none md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16' : ''}`}
        >
          <h2 id={headingId} className={`text-4xl font-semibold leading-tight md:text-6xl ${colors.heading}`}>
            {heading}
          </h2>
          {intro && <p className={`mt-6 text-lg leading-relaxed ${beside ? 'md:mt-0' : ''} ${colors.intro}`}>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
