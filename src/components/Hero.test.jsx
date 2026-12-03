import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { hero } from '../data/content.js'
import Hero from './Hero.jsx'

const count = hero.images.length
// Hidden slides are aria-hidden, so a role query only finds the photo currently on show.
const visiblePhoto = () => screen.getByRole('img')

describe('Hero slider', () => {
  it('starts on the first photo with a single h1 and the CTA', () => {
    render(<Hero />)
    expect(visiblePhoto()).toHaveAccessibleName(hero.images[0].alt)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(hero.heading)
    expect(screen.getByRole('link', { name: /book a free discovery call/i })).toBeInTheDocument()
  })

  it('moves forward and back with the arrow buttons, wrapping around', async () => {
    const user = userEvent.setup()
    render(<Hero />)

    await user.click(screen.getByRole('button', { name: 'Next photo' }))
    expect(visiblePhoto()).toHaveAccessibleName(hero.images[1].alt)

    await user.click(screen.getByRole('button', { name: 'Previous photo' }))
    await user.click(screen.getByRole('button', { name: 'Previous photo' }))
    expect(visiblePhoto()).toHaveAccessibleName(hero.images[count - 1].alt)
  })

  it('jumps to a photo with its dot and marks that dot as current', async () => {
    const user = userEvent.setup()
    render(<Hero />)

    const thirdDot = screen.getByRole('button', { name: `Show photo 3 of ${count}` })
    await user.click(thirdDot)

    expect(visiblePhoto()).toHaveAccessibleName(hero.images[2].alt)
    expect(thirdDot).toHaveAttribute('aria-current', 'true')
    expect(screen.getByText(`Photo 3 of ${count}`)).toBeInTheDocument()
  })

  it('only renders photos that have been shown, plus both neighbours', () => {
    const { container } = render(<Hero />)
    const rendered = [...container.querySelectorAll('img')].map((img) => img.getAttribute('alt'))
    // Current (first), next (second) and previous (last, since it wraps around).
    expect(rendered).toEqual([hero.images[0].alt, hero.images[1].alt, hero.images[count - 1].alt])
  })
})
