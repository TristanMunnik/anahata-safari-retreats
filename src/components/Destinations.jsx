import { useRef } from 'react'
import { destinations, destinationsSection } from '../data/content.js'
import DestinationDialog from './DestinationDialog.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'
import Section from './ui/Section.jsx'

function DestinationCard({ destination }) {
  const dialogRef = useRef(null)
  const buttonRef = useRef(null)

  // The dialog sits next to the card, not inside it. Otherwise hovering the open dialog would count as hovering
  // the card and zoom its photo. A closed <dialog> takes no space, so it doesn't affect the grid.
  return (
    <>
      {/* overflow-clip (not overflow-hidden) lets the card grow taller than its aspect ratio when the text needs
          room, e.g. with a larger browser font size, instead of cutting off the heading. */}
      <article
        aria-labelledby={`${destination.id}-name`}
        className="group relative isolate flex aspect-4/5 flex-col justify-end overflow-clip rounded-sm text-linen sm:aspect-4/3 md:aspect-5/4"
      >
        <ResponsiveImage
          image={destination.image}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-bark/90 via-bark/40 to-transparent" aria-hidden="true" />

        <div className="p-6 sm:p-8">
          <h3 id={`${destination.id}-name`} className="text-4xl font-semibold md:text-5xl">
            {destination.name}
          </h3>
          <p className="mt-3 max-w-md leading-relaxed text-sand">{destination.description}</p>
          {/* The ::after layer stretches over the whole card, so clicking anywhere on it opens the details. */}
          <button
            ref={buttonRef}
            type="button"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
            className="mt-5 inline-flex min-h-11 items-center gap-2 border-b border-linen/60 font-medium after:absolute after:inset-0 hover:border-linen"
          >
            Explore {destination.name}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
      <DestinationDialog destination={destination} ref={dialogRef} onClose={() => buttonRef.current?.focus()} />
    </>
  )
}

export default function Destinations() {
  return (
    <Section id="destinations" heading={destinationsSection.heading} intro={destinationsSection.intro} className="bg-linen">
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {destinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </Section>
  )
}
