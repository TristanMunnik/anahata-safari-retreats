import { CalendarDays, Check, Sun } from 'lucide-react'
import { destinations, destinationsSection } from '../data/content.js'
import Section from './ui/Section.jsx'

export default function Destinations() {
  return (
    <Section id="destinations" heading={destinationsSection.heading} intro={destinationsSection.intro} className="bg-linen">
      <div className="grid gap-10 md:grid-cols-2">
        {destinations.map((destination) => (
          <article
            key={destination.id}
            aria-labelledby={`${destination.id}-name`}
            className="flex flex-col overflow-hidden rounded-3xl bg-sand shadow-sm ring-1 ring-bark/5"
          >
            <img
              src={destination.image.src}
              alt={destination.image.alt}
              width="1200"
              height="800"
              loading="lazy"
              className="aspect-[3/2] w-full object-cover"
            />
            <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
              <div>
                <h3 id={`${destination.id}-name`} className="text-3xl font-semibold">
                  {destination.name}
                </h3>
                <p className="mt-3 leading-relaxed text-stone">{destination.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-olive">Highlights</h4>
                <ul className="mt-3 space-y-2">
                  {destination.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed">
                      <Check className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              <dl className="space-y-5 border-t border-bark/10 pt-6 text-sm leading-relaxed">
                <div>
                  <dt className="flex items-center gap-2 font-semibold text-bark">
                    <Sun className="size-4 text-clay" aria-hidden="true" />
                    Best time to travel
                  </dt>
                  <dd className="mt-1 text-stone">{destination.bestTime}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 font-semibold text-bark">
                    <CalendarDays className="size-4 text-clay" aria-hidden="true" />
                    Suggested trip length
                  </dt>
                  <dd className="mt-1 text-stone">{destination.tripLength}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
