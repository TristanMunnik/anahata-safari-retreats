import { testimonials, testimonialsSection } from '../data/content.js'
import Section from './ui/Section.jsx'

function Testimonial({ testimonial, featured = false }) {
  return (
    <figure className={featured ? 'md:col-span-2' : ''}>
      {/* A typographic opening quote mark, decorative only. */}
      <span className="block font-serif text-7xl leading-none text-ochre" aria-hidden="true">
        “
      </span>
      <blockquote
        className={`font-serif leading-snug text-linen ${featured ? 'max-w-4xl text-3xl md:text-4xl' : 'text-xl md:text-2xl'}`}
      >
        <p>{testimonial.quote}</p>
      </blockquote>
      <figcaption className="mt-5 text-sand/85">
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
      <div className="grid gap-14 md:grid-cols-2 md:gap-x-16">
        <Testimonial testimonial={featured} featured />
        {others.map((testimonial) => (
          <Testimonial key={testimonial.name} testimonial={testimonial} />
        ))}
      </div>
    </Section>
  )
}
