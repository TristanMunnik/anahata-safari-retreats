// Shared wrapper so every section has the same spacing and a labelled heading.
export default function Section({ id, heading, intro, className = '', children }) {
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className={`px-4 py-20 sm:px-6 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 id={headingId} className="text-4xl font-semibold text-bark md:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-4 block h-px w-16 bg-ochre" aria-hidden="true" />
          {intro && <p className="mt-6 text-lg leading-relaxed text-stone">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
