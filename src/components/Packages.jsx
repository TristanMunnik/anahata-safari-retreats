import { Check } from 'lucide-react'
import { packages, packagesSection } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import Section from './ui/Section.jsx'

function FeatureItem({ feature }) {
  // A feature is either plain text or { text, items } for a nested list.
  const text = typeof feature === 'string' ? feature : feature.text

  return (
    <li className="flex gap-3">
      <Check className="mt-1 size-4 shrink-0 text-clay" aria-hidden="true" />
      <div>
        {text}
        {feature.items && (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-stone marker:text-ochre">
            {feature.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

export default function Packages() {
  return (
    <Section id="packages" heading={packagesSection.heading} intro={packagesSection.intro} className="bg-linen">
      <div className="grid items-start gap-8 lg:grid-cols-2">
        {packages.map((pkg) => {
          const isFeatured = Boolean(pkg.badge)

          return (
            <article
              key={pkg.id}
              aria-labelledby={`${pkg.id}-package-name`}
              className={`relative rounded-3xl bg-sand p-6 sm:p-10 ${
                isFeatured ? 'ring-2 ring-clay' : 'ring-1 ring-bark/10'
              }`}
            >
              {pkg.badge && (
                <p className="absolute -top-3.5 left-6 rounded-full bg-clay px-4 py-1 text-xs font-semibold uppercase tracking-wider text-linen sm:left-10">
                  {pkg.badge}
                </p>
              )}
              <h3 id={`${pkg.id}-package-name`} className="text-3xl font-semibold">
                {pkg.name}
              </h3>
              <p className="mt-1 font-medium text-olive">{pkg.subtitle}</p>

              <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-bark">{pkg.featuresIntro}</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                {pkg.features.map((feature) => (
                  <FeatureItem key={typeof feature === 'string' ? feature : feature.text} feature={feature} />
                ))}
              </ul>
            </article>
          )
        })}
      </div>

      <div className="mt-12 text-center">
        <CtaButton />
      </div>
    </Section>
  )
}
