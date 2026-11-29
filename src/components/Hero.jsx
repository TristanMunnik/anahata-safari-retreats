import { destinations, hero } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="px-4 pb-20 pt-12 sm:px-6 md:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-olive">
            {destinations.map((d) => d.name).join(' · ')}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 text-5xl font-semibold leading-[1.05] text-bark sm:text-6xl lg:text-7xl"
          >
            {hero.heading}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-stone lg:mx-0">{hero.subheading}</p>
          <div className="mt-10">
            <CtaButton />
          </div>
        </div>

        <ResponsiveImage
          image={hero.image}
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl shadow-bark/10"
        />
      </div>
    </section>
  )
}
