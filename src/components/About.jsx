import { about } from '../data/content.js'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        <ResponsiveImage
          image={about.image}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[5/6] w-full rounded-[2rem] object-cover shadow-xl shadow-bark/10"
        />
        <div>
          <h2 id="about-heading" className="text-4xl font-semibold md:text-5xl">
            {about.heading}
          </h2>
          <span className="mt-4 block h-px w-16 bg-ochre" aria-hidden="true" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-stone">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
