import { testimonials, testimonialsSection } from '../data/content.js'
import Section from './ui/Section.jsx'

function Testimonial({ testimonial, featured = false }) {
  return (
    <figure>
      {/* A typographic opening quote mark, decorative only. */}
      <span className="block font-serif text-7xl leading-none text-ochre" aria-hidden="true">
        “
      </span>
      <blockquote
        className={`font-serif leading-snug text-linen ${featured ? 'max-w-4xl text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}
      >
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="mt-5 text-sand">
        {testimonial.name}, {testimonial.location}
      </figcaption>
    </figure>
  )
}

export default function Testimonials() {
  const [featured, ...others] = testimonials

  return (
    <Section
      id="testimonials"
      heading={testimonialsSection.heading}
      intro={testimonialsSection.subheading}
      introLayout="below"
      tone="dark"
      spacing="loose"
      className="bg-olive"
    >
      {/* A list, so screen readers announce "list, 3 items" and can jump between testimonials. */}
      <ul className="grid gap-14 md:grid-cols-2 md:gap-x-16">
        <li className="md:col-span-2">
          <Testimonial testimonial={featured} featured />
        </li>
        {others.map((testimonial) => (
          <li key={testimonial.name}>
            <Testimonial testimonial={testimonial} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
