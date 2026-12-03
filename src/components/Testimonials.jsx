import { testimonials, testimonialsSection } from '../data/content.js'
import { useSlides } from '../hooks/useSlides.js'
import Section from './ui/Section.jsx'
import SlideControls from './ui/SlideControls.jsx'

export default function Testimonials() {
  const count = testimonials.length
  const { current, next, previous, goTo, swipeHandlers } = useSlides(count)

  return (
    <Section
      id="testimonials"
      heading={testimonialsSection.heading}
      intro={testimonialsSection.subheading}
      introLayout="below"
      tone="dark"
      spacing="loose"
      background={testimonialsSection.background}
      overlay="bark"
    >
      {/* A group, not a region: the section around it is already a region named "Testimonials". */}
      <div role="group" aria-roledescription="carousel" aria-label="Testimonials" {...swipeHandlers}>
        {/* Every testimonial sits in the same grid cell, so the box is as tall as the longest one and the page
            doesn't jump when the slide changes. Hidden ones are invisible and hidden from screen readers. */}
        <ul className="grid">
          {testimonials.map((testimonial, index) => {
            const isCurrent = index === current
            return (
              <li
                key={testimonial.name}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                aria-hidden={!isCurrent}
                inert={!isCurrent}
                className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-500 ${isCurrent ? 'visible opacity-100' : 'invisible opacity-0'}`}
              >
                <figure>
                  {/* A typographic opening quote mark, decorative only. */}
                  <span className="block font-serif text-7xl leading-none text-ochre" aria-hidden="true">
                    “
                  </span>
                  <blockquote className="max-w-4xl font-serif text-2xl leading-snug text-linen md:text-4xl">
                    <p>{testimonial.quote}</p>
                  </blockquote>
                  <figcaption className="mt-5 text-sand">
                    {testimonial.name}, {testimonial.location}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>

        <div className="mt-10 flex items-center gap-6">
          <SlideControls
            count={count}
            current={current}
            itemLabel="testimonial"
            onPrevious={previous}
            onNext={next}
            onGoTo={goTo}
          />
          <p className="text-sand" aria-hidden="true">
            {current + 1} / {count}
          </p>
        </div>

        {/* Screen readers hear "Testimonial 2 of 3" after each change. */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Testimonial {current + 1} of {count}
        </p>
      </div>
    </Section>
  )
}
