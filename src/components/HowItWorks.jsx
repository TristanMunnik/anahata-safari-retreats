import { Brain, CalendarDays, ClipboardCheck, ListChecks, Plane } from 'lucide-react'
import { howItWorks } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import Section from './ui/Section.jsx'

const icons = {
  calendar: CalendarDays,
  brain: Brain,
  checklist: ListChecks,
  clipboard: ClipboardCheck,
  travel: Plane,
}

export default function HowItWorks() {
  return (
    <Section id="how-it-works" heading={howItWorks.heading} intro={howItWorks.intro} className="bg-linen">
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {howItWorks.steps.map((step, index) => {
          const Icon = icons[step.icon]

          return (
            <li key={step.text} className="flex flex-col items-center rounded-3xl bg-sand p-6 text-center ring-1 ring-bark/5">
              <span className="flex size-14 items-center justify-center rounded-full bg-clay/10 text-clay">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="mt-4 font-serif text-lg font-semibold text-olive">Step {index + 1}</span>
              <p className="mt-2 text-sm leading-relaxed text-stone">{step.text}</p>
            </li>
          )
        })}
      </ol>

      <div className="mt-12 text-center">
        <CtaButton />
      </div>
    </Section>
  )
}
