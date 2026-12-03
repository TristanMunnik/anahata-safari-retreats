import { whyChooseUs } from '../data/content.js'
import Section from './ui/Section.jsx'

// Before/after cards over a darkened photo: each card shows the visitor's worry in small italics, then the answer
// larger and clearer. The cards are slightly darker than the overlay and lightly blurred, so the text keeps strong
// contrast wherever a bright part of the photo (a lantern, the lit lodge) sits behind it.
export default function WhyChooseUs() {
  return (
    <Section
      id="why-choose-us"
      heading={whyChooseUs.heading}
      tone="dark"
      spacing="loose"
      background={whyChooseUs.background}
      overlay="bark"
      introLayout="below"
      // The intro is a lead-in, so the before/after structure of the cards is clear at a glance.
      intro={
        <span className="flex flex-wrap items-baseline gap-x-3 font-serif text-2xl md:text-3xl">
          <span className="italic text-sand">{whyChooseUs.problemsHeading}</span>
          <span className="text-ochre" aria-hidden="true">
            →
          </span>
          <span className="text-linen">{whyChooseUs.solutionsHeading}</span>
        </span>
      }
    >
      <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
        {whyChooseUs.pairs.map((pair) => (
          <li
            key={pair.problem}
            className="flex flex-col rounded-sm border border-linen/15 bg-bark/60 p-6 backdrop-blur-sm sm:p-8"
          >
            <p className="font-serif text-lg italic leading-relaxed text-sand md:text-xl">
              <span className="sr-only">{whyChooseUs.problemsHeading} </span>
              {pair.problem}
            </p>
            <span className="my-5 block h-px w-12 bg-ochre" aria-hidden="true" />
            <p className="text-lg leading-relaxed text-linen">
              <span className="sr-only">{whyChooseUs.solutionsHeading}: </span>
              {pair.solution}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
