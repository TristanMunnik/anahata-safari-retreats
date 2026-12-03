import { packages, packagesSection } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import Section from './ui/Section.jsx'

// The featured (Signature) package is a dark card, so it stands out without an outline or badge pill.
const styles = {
  standard: {
    card: 'bg-linen text-bark border border-bark/15',
    subtitle: 'text-olive',
    marker: 'marker:text-ochre',
    nested: 'text-stone',
  },
  featured: {
    card: 'bg-bark text-sand',
    subtitle: 'text-ochre',
    marker: 'marker:text-ochre',
    nested: 'text-sand/75',
  },
}

function FeatureItem({ feature, style }) {
  // A feature is either plain text or { text, items } for a nested list.
  const text = typeof feature === 'string' ? feature : feature.text

  return (
    <li>
      {text}
      {feature.items && (
        <ul className={`mt-2 list-[circle] space-y-1 pl-5 ${style.nested}`}>
          {feature.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Packages() {
  return (
    <Section id="packages" heading={packagesSection.heading} intro={packagesSection.intro}>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        {packages.map((pkg) => {
          const style = pkg.badge ? styles.featured : styles.standard

          return (
            <article
              key={pkg.id}
              aria-labelledby={`${pkg.id}-package-name`}
              className={`relative rounded-sm p-6 sm:p-10 ${style.card}`}
            >
              {/* Pinned to the corner so both package titles line up. */}
              {pkg.badge && (
                <p className="mb-3 text-sm font-medium text-ochre sm:absolute sm:right-10 sm:top-10 sm:mb-0">{pkg.badge}</p>
              )}
              {/* Right padding keeps a long title clear of the corner badge. */}
              <h3
                id={`${pkg.id}-package-name`}
                className={`text-3xl font-semibold md:text-4xl ${pkg.badge ? 'sm:pr-32' : ''}`}
              >
                {pkg.name}
              </h3>
              <p className={`mt-2 text-lg ${style.subtitle}`}>{pkg.subtitle}</p>

              <p className="mt-8 font-semibold">{pkg.featuresIntro}</p>
              <ul className={`mt-4 list-disc space-y-3 pl-5 leading-relaxed ${style.marker}`}>
                {pkg.features.map((feature) => (
                  <FeatureItem key={typeof feature === 'string' ? feature : feature.text} feature={feature} style={style} />
                ))}
              </ul>
            </article>
          )
        })}
      </div>

      <div className="mt-12">
        <CtaButton />
      </div>
    </Section>
  )
}
