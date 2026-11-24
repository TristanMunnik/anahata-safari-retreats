import { Quote } from 'lucide-react'
import { testimonials, testimonialsSection } from '../data/content.js'
import Section from './ui/Section.jsx'

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      heading={testimonialsSection.heading}
      intro={testimonialsSection.subheading}
      className="bg-olive/10"
    >
      <ul className="grid gap-8 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li key={testimonial.name}>
            <figure className="flex h-full flex-col rounded-3xl bg-linen p-8 shadow-sm ring-1 ring-bark/5">
              <Quote className="size-8 text-ochre" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 font-serif text-xl leading-relaxed text-bark">
                <p>{testimonial.quote}</p>
              </blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-olive">
                {testimonial.name}, {testimonial.location}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
