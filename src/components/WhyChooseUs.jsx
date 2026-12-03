import { whyChooseUs } from '../data/content.js'
import Section from './ui/Section.jsx'

export default function WhyChooseUs() {
  return (
    <Section id="why-choose-us" heading={whyChooseUs.heading} spacing="loose">
      {/* Column labels. On phones they read as a short lead-in before the pairs. */}
      <div className="grid gap-2 border-b border-bark/20 pb-4 md:grid-cols-2 md:gap-16">
        <h3 className="font-serif text-2xl italic text-stone">{whyChooseUs.problemsHeading}</h3>
        <h3 className="font-serif text-2xl font-semibold text-clay-dark">{whyChooseUs.solutionsHeading}</h3>
      </div>

      <ul className="divide-y divide-bark/10">
        {whyChooseUs.pairs.map((pair) => (
          <li key={pair.problem} className="grid gap-3 py-8 md:grid-cols-2 md:gap-16">
            <p className="font-serif text-xl italic leading-relaxed text-stone md:text-2xl">
              <span className="sr-only">{whyChooseUs.problemsHeading} </span>
              {pair.problem}
            </p>
            <p className="leading-relaxed text-bark md:pt-1 md:text-lg">
              <span className="sr-only">{whyChooseUs.solutionsHeading}: </span>
              {pair.solution}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
