import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav.jsx'

const getMenuButton = () => screen.getByRole('button', { name: /menu/i })
// Hidden elements are left out of role queries, so this returns null while the menu is closed.
const queryMobileMenu = () => screen.queryByRole('navigation', { name: 'Mobile' })
const solidity = () => Number(document.getElementById('site-header').dataset.solidity)

// jsdom has no layout, so a stand-in 800px hero reports how far it has scrolled up the screen. (jsdom also has no
// CSS variables, so the header height reads as 0 and the fade runs over FADE_PORTION of the 800px hero: 280px.) It's removed
// after every test (even a failing one), so it can't leak into the next test.
afterEach(() => {
  document.getElementById('top')?.remove()
})

function renderWithHero() {
  const hero = document.createElement('section')
  hero.id = 'top'
  let heroTop = 0
  hero.getBoundingClientRect = () => ({ top: heroTop, bottom: heroTop + 800 })
  Object.defineProperty(hero, 'offsetHeight', { value: 800 })
  document.body.append(hero)

  const result = render(<Nav />)
  const scrollBy = (pixels) => {
    heroTop = -pixels
    act(() => {
      fireEvent.scroll(window)
    })
  }
  return { ...result, scrollBy }
}

describe('Nav', () => {
  it('shows the script logo as a link to the top, named after the business', () => {
    render(<Nav />)
    const logoLink = screen.getByRole('link', { name: 'Anahata Safari Retreats' })
    expect(logoLink).toHaveAttribute('href', '#top')
    // The white logo carries the name. The dark one is a decorative duplicate for the solid state.
    expect(within(logoLink).getByRole('img')).toHaveAttribute('src', '/images/logo-script-light-450.webp')
  })

  it('starts transparent and turns solid gradually as the visitor scrolls through the hero', () => {
    const { scrollBy } = renderWithHero()
    expect(solidity()).toBe(0)

    scrollBy(28) // the moment scrolling starts, it begins to fill in
    expect(solidity()).toBe(0.1)

    scrollBy(140) // halfway through the fade
    expect(solidity()).toBe(0.5)

    scrollBy(280) // the fade is complete, well before the hero has scrolled away
    expect(solidity()).toBe(1)

    scrollBy(900) // further down the page it stays solid
    expect(solidity()).toBe(1)

    scrollBy(0) // back at the top
    expect(solidity()).toBe(0)
  })

  it('is solid whenever the phone menu is open, so the menu is readable', async () => {
    const user = userEvent.setup()
    renderWithHero()

    await user.click(getMenuButton())
    expect(solidity()).toBe(1)

    await user.click(getMenuButton())
    expect(solidity()).toBe(0)
  })

  it('opens and closes the mobile menu with the menu button', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(queryMobileMenu()).toBeNull()

    await user.click(getMenuButton())
    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'true')
    expect(getMenuButton()).toHaveAccessibleName('Close menu')
    expect(queryMobileMenu()).toBeInTheDocument()

    await user.click(getMenuButton())
    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(queryMobileMenu()).toBeNull()
  })

  it('closes the mobile menu when a link is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    await user.click(getMenuButton())
    await user.click(within(queryMobileMenu()).getByRole('link', { name: 'Packages' }))

    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(queryMobileMenu()).toBeNull()
  })

  it('closes on Escape and returns focus to the menu button', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    await user.click(getMenuButton())
    within(queryMobileMenu()).getByRole('link', { name: 'Packages' }).focus()
    await user.keyboard('{Escape}')

    expect(queryMobileMenu()).toBeNull()
    expect(getMenuButton()).toHaveFocus()
  })
})
