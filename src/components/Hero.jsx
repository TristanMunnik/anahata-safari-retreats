import { hero } from '../data/content.js'
import CtaButton from './ui/CtaButton.jsx'
import ResponsiveImage from './ui/ResponsiveImage.jsx'

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[85svh] items-end overflow-hidden px-4 pb-16 pt-32 sm:px-6 md:items-center md:pb-24"
    >
      <ResponsiveImage
        image={hero.image}
        sizes="100vw"
        priority
        className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
      />
      {/* Darkens the photo behind the text so it stays readable: evenly on phones, from the left on wider screens. */}
      <div
        className="absolute inset-0 -z-10 bg-bark/55 md:bg-transparent md:bg-linear-to-r md:from-bark/85 md:via-bark/45 md:to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-2xl">
          <h1 id="hero-heading" className="text-5xl font-semibold leading-[1.02] text-linen sm:text-6xl lg:text-7xl">
            {hero.heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand/90 md:text-xl">{hero.subheading}</p>
          <div className="mt-10">
            <CtaButton />
          </div>
        </div>
      </div>
    </section>
  )
}
