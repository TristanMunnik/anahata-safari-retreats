import { hero } from '../data/content.js'
import { useSlides } from '../hooks/useSlides.js'
import { nextIndex, previousIndex } from '../utils/slides.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'
import SlideControls from './ui/SlideControls.jsx'

// The hero is wider than the rest of the page, and its width grows with the screen: 70% of the window on large
// monitors, but never narrower than 75rem, so laptops use nearly the full width. The text sits at its left edge and
// the slide controls at its right edge. Both use these same classes, so they stay equally far from the sides.
const sideMargin = 'px-4 sm:px-6 lg:px-10'
const heroWidth = 'mx-auto w-full max-w-[max(75rem,70vw)]'

export default function Hero() {
  const count = hero.images.length
  const { current, visited, next, previous, goTo, swipeHandlers } = useSlides(count)
  // Only render photos that have been shown, plus both neighbours so Next and Previous never show a blank
  // hero. Hidden-but-rendered photos would all download straight away, slowing the first page load.
  const shouldRender = (index) =>
    visited.has(index) || index === nextIndex(current, count) || index === previousIndex(current, count)

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className={`relative isolate flex min-h-svh items-end overflow-hidden pb-40 pt-[calc(var(--header-height)+2rem)] md:items-center md:pb-24 ${sideMargin}`}
      {...swipeHandlers}
    >
      {/* The carousel region covers the hero but ignores the pointer, so the headline and CTA stay clickable.
          Its controls turn pointer events back on. */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Photos"
        className="pointer-events-none absolute inset-0"
      >
        {hero.images.map((image, index) => (
          <div
            key={image.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            aria-hidden={index !== current}
            className={`absolute inset-0 -z-20 transition-opacity duration-700 ${index === current ? 'opacity-100' : 'opacity-0'}`}
          >
            {shouldRender(index) && (
              <ResponsiveImage
                image={image}
                sizes="100vw"
                priority={index === 0}
                className="size-full object-cover object-[70%_center]"
              />
            )}
          </div>
        ))}

        {/* Raised off the bottom edge, so the host's badge in the bottom-right corner doesn't cover the buttons. */}
        <div className={`pointer-events-auto absolute inset-x-0 bottom-20 ${sideMargin}`}>
          <div className={`flex md:justify-end ${heroWidth}`}>
            <SlideControls
              count={count}
              current={current}
              itemLabel="photo"
              onPrevious={previous}
              onNext={next}
              onGoTo={goTo}
            />
          </div>
        </div>

        {/* Screen readers hear "Photo 2 of 4" after each change. */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Photo {current + 1} of {count}
        </p>
      </div>

      {/* The hero fills the whole screen behind the transparent nav. This darkens the top edge so the white logo
          and links stay readable over any slide. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-56 bg-linear-to-b from-bark/70 to-transparent" aria-hidden="true" />

      {/* Darkens the photo behind the text so it stays readable: evenly on phones, from the left on wider screens. */}
      <div
        className="absolute inset-0 -z-10 bg-bark/60 md:bg-transparent md:bg-linear-to-r md:from-bark/90 md:via-bark/60 md:to-bark/10"
        aria-hidden="true"
      />

      <div className={heroWidth}>
        <div className="max-w-2xl">
          <h1 id="hero-heading" className="text-5xl font-semibold leading-[1.02] text-linen sm:text-6xl lg:text-7xl">
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand md:text-xl">{hero.subheading}</p>
          <div className="mt-10">
            <CtaButton />
          </div>
        </div>
      </div>
    </section>
  )
}
