import { render, screen, within } from '@testing-library/react'
import App from './App.jsx'
import { hero, navLinks, site } from './data/content.js'

describe('App', () => {
  it('has a single h1 with the hero heading', () => {
    render(<App />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(hero.heading)
  })

  it('renders a section for every nav link', () => {
    const { container } = render(<App />)
    for (const link of navLinks) {
      const section = container.querySelector(`section#${link.id}`)
      expect(section, `missing section #${link.id}`).not.toBeNull()
    }
  })

  it('points every main nav link at an existing section', () => {
    const { container } = render(<App />)
    const mainNav = screen.getByRole('navigation', { name: 'Main' })
    const hrefs = within(mainNav)
      .getAllByRole('link')
      .map((a) => a.getAttribute('href'))
      .filter((href) => href.startsWith('#'))

    for (const href of hrefs) {
      expect(container.querySelector(href), `nothing matches ${href}`).not.toBeNull()
    }
  })

  it('gives every image an alt attribute: descriptions for photos, empty only for decorative backgrounds', () => {
    render(<App />)
    // Decorative images (alt=""): the round footer logo and the nav's dark logo duplicate sit next to the
    // business name, and the Why Choose Us, How It Works, Testimonials and Contact photos are backgrounds behind text.
    for (const img of document.querySelectorAll('img')) {
      expect(img).toHaveAttribute('alt')
    }

    const mainImages = [...screen.getByRole('main').querySelectorAll('img')]
    const described = mainImages.filter((img) => img.getAttribute('alt').trim() !== '')
    const decorative = mainImages.filter((img) => img.getAttribute('alt') === '')

    // Hero: the current slide plus both neighbours (the rest render once visited).
    // 4 destination cards, each with its photo again inside its details dialog. The About photo.
    expect(described).toHaveLength(3 + 4 * 2 + 1)
    // The four section backgrounds, and nothing else.
    expect(decorative).toHaveLength(4)
  })

  it('links every discovery-call button to Calendly in a new tab', () => {
    render(<App />)
    const ctas = screen.getAllByRole('link', { name: new RegExp(site.ctaLabel, 'i') })
    expect(ctas.length).toBeGreaterThan(1)
    for (const cta of ctas) {
      expect(cta).toHaveAttribute('href', site.calendlyUrl)
      expect(cta).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('has an Explore button with a details dialog for each destination', () => {
    render(<App />)
    expect(screen.getAllByRole('button', { name: /^explore /i })).toHaveLength(4)
    // Dialogs are closed, but their details are in the page markup (good for search engines).
    expect(screen.getAllByText('Best time to travel')).toHaveLength(4)
    expect(screen.getAllByText('Suggested trip length')).toHaveLength(4)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('shows package features and full testimonials directly on the page', () => {
    render(<App />)
    expect(screen.getAllByText('Venue setup').length).toBeGreaterThan(0)
    expect(screen.getByText(/Can’t recommend having a retreat planner enough!/)).toBeInTheDocument()
  })

  it('opens every new-tab link safely', () => {
    render(<App />)
    for (const link of document.querySelectorAll('a[target="_blank"]')) {
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
