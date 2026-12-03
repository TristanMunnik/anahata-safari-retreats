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
  whyChooseUs,
} from './content.js'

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

  it('gives every image a path in /images and non-empty alt text', () => {
    const images = [hero.image, about.image, ...destinations.map((d) => d.image)]
    for (const image of images) {
      expect(image.src).toMatch(/^\/images\//)
      expect(image.alt.trim()).not.toBe('')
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
