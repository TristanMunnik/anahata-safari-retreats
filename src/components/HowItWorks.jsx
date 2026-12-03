import { howItWorks } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import Section from './ui/Section.jsx'

export default function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      heading={howItWorks.heading}
      intro={howItWorks.intro}
      tone="dark"
      spacing="loose"
      background={howItWorks.background}
      overlay="bark-strong"
    >
      {/* A timeline: a line runs along the top of each step on wide screens, and down the left on phones. */}
      <ol className="grid gap-10 lg:grid-cols-5 lg:gap-8">
        {howItWorks.steps.map((step, index) => (
          <li
            key={step.text}
            className="grid grid-cols-[4.5rem_1fr] gap-4 border-l border-sand/30 pl-5 lg:block lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6"
          >
            {/* The <ol> already gives screen readers the step number, so this one is visual only.
                Ochre (not clay) so the numbers keep enough contrast on the dark photo. */}
            <span className="font-serif text-5xl leading-none text-ochre lg:text-6xl" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <p className="leading-relaxed text-sand lg:mt-5">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14">
        <CtaButton />
      </div>
    </Section>
  )
}
