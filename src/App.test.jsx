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

  it('gives every image an alt attribute and every photo in the main content a description', () => {
    render(<App />)
    // The round footer logo sits next to the business name, so it's intentionally decorative (alt="").
    for (const img of document.querySelectorAll('img')) {
      expect(img).toHaveAttribute('alt')
    }
    // Hero: the current slide plus both neighbours, ready to show (the rest render once visited).
    // Then 4 destination cards, each with its photo again inside its details dialog, and the About photo.
    const photos = screen.getByRole('main').querySelectorAll('img')
    expect(photos.length).toBe(3 + 4 * 2 + 1)
    for (const img of photos) {
      expect(img.getAttribute('alt').trim()).not.toBe('')
    }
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
