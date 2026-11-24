import { CircleAlert, CircleCheck } from 'lucide-react'
import { whyChooseUs } from '../data/content.js'
import Section from './ui/Section.jsx'

export default function WhyChooseUs() {
  return (
    <Section id="why-choose-us" heading={whyChooseUs.heading}>
      <div className="overflow-hidden rounded-3xl bg-linen ring-1 ring-bark/5">
        <div className="grid bg-olive text-center text-linen md:grid-cols-2">
          <h3 className="flex items-center justify-center gap-3 px-6 py-5 text-2xl font-semibold">
            <CircleAlert className="size-5 shrink-0 text-ochre" aria-hidden="true" />
            {whyChooseUs.problemsHeading}
          </h3>
          <h3 className="flex items-center justify-center gap-3 border-t border-linen/20 px-6 py-5 text-2xl font-semibold md:border-l md:border-t-0">
            <CircleCheck className="size-5 shrink-0" aria-hidden="true" />
            {whyChooseUs.solutionsHeading}
          </h3>
        </div>

        <ul className="divide-y divide-bark/10">
          {whyChooseUs.pairs.map((pair) => (
            <li key={pair.problem} className="grid gap-4 p-6 sm:px-8 md:grid-cols-2 md:gap-10">
              <p className="flex gap-3 leading-relaxed text-stone">
                <CircleAlert className="mt-1 size-5 shrink-0 text-ochre" aria-hidden="true" />
                <span>
                  <span className="sr-only">{whyChooseUs.problemsHeading} </span>
                  {pair.problem}
                </span>
              </p>
              <p className="flex gap-3 leading-relaxed text-bark">
                <CircleCheck className="mt-1 size-5 shrink-0 text-olive" aria-hidden="true" />
                <span>
                  <span className="sr-only">{whyChooseUs.solutionsHeading}: </span>
                  {pair.solution}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
