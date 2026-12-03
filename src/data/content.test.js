import {
  about,
  contact,
  destinations,
  hero,
  howItWorks,
  navLinks,
  packages,
  site,
  testimonials,
  testimonialsSection,
  whyChooseUs,
} from './content.js'
import { existsSync } from 'node:fs'
import sharp from 'sharp'

const [freeHero, ...stockSlides] = hero.images
// Photos that show content, so they need a description.
const photos = [...hero.images, about.image, ...destinations.map((d) => d.image)]
// Photos used purely as backgrounds behind text.
const backgrounds = [whyChooseUs.background, howItWorks.background, testimonialsSection.background, contact.background]

// Committed to the repo: the logos and the free-licensed (Unsplash) photos. Always checked.
const committedImages = [
  site.logo,
  site.scriptLogos.light,
  site.scriptLogos.dark,
  freeHero,
  testimonialsSection.background,
  whyChooseUs.background,
]

// Licensed stock photos aren't in the repo. They're generated locally with `npm run images`. On a fresh
// clone none exist, so they're skipped. Once any has been generated, all of them are checked, so a missing
// or wrong-sized one still fails.
const stockImages = [
  ...stockSlides,
  howItWorks.background,
  contact.background,
  about.image,
  ...destinations.map((d) => d.image),
]
const stockGenerated = stockImages.some((p) => existsSync(`public/images/${p.name}-${p.widths[0]}.webp`))
const allImages = stockGenerated ? [...committedImages, ...stockImages] : committedImages

describe('site content', () => {
  it('has the four destinations, each with highlights, best time and trip length', () => {
    expect(destinations.map((d) => d.name)).toEqual(['Tanzania', 'Kenya', 'Uganda', 'Rwanda'])
    for (const destination of destinations) {
      expect(destination.highlights.length).toBeGreaterThan(0)
      expect(destination.bestTime).toEqual(expect.any(String))
      expect(destination.tripLength).toEqual(expect.any(String))
    }
  })

  it('has six why-choose-us problem/solution pairs', () => {
    expect(whyChooseUs.pairs).toHaveLength(6)
    for (const pair of whyChooseUs.pairs) {
      expect(pair.problem).toBeTruthy()
      expect(pair.solution).toBeTruthy()
    }
  })

  it('has the two packages with features and no prices', () => {
    expect(packages.map((p) => p.name)).toEqual([
      'Standard Retreat Package',
      'Signature Retreat Package',
    ])
    for (const pkg of packages) {
      expect(pkg.features.length).toBeGreaterThan(0)
      expect(pkg).not.toHaveProperty('price')
    }
  })

  it('has five how-it-works steps and three testimonials', () => {
    expect(howItWorks.steps).toHaveLength(5)
    expect(testimonials).toHaveLength(3)
  })

  it('has a generated file in public/images for every image width', () => {
    for (const image of allImages) {
      for (const width of image.widths) {
        const file = `public/images/${image.name}-${width}.webp`
        expect(existsSync(file), `missing ${file}. Run npm run images`).toBe(true)
      }
    }
  })

  it('records the real size of the largest file, so the browser reserves the right space', async () => {
    for (const image of allImages) {
      const file = `public/images/${image.name}-${Math.max(...image.widths)}.webp`
      const { width, height } = await sharp(file).metadata()
      expect({ name: image.name, width: image.width, height: image.height }).toEqual({ name: image.name, width, height })
    }
  })

  it('describes every photo, with no placeholder alt text left', () => {
    for (const image of photos) {
      expect(image.alt.trim()).not.toBe('')
      expect(image.alt).not.toMatch(/placeholder/i)
    }
  })

  it('marks background photos as decorative, with empty alt text', () => {
    for (const image of backgrounds) {
      expect(image.decorative).toBe(true)
      expect(image.alt).toBe('')
    }
  })

  it('has unique nav ids and the real contact details', () => {
    const ids = navLinks.map((link) => link.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(site.calendlyUrl).toBe('https://calendly.com/info-46333')
    expect(contact.email).toBe('bliss@anahatasafariretreats.com')
  })

  it('never shows the word TODO in content', () => {
    const allText = JSON.stringify({ hero, destinations, whyChooseUs, packages, howItWorks, about, contact })
    expect(allText).not.toMatch(/TODO/)
  })
})
