import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav.jsx'

const getMenuButton = () => screen.getByRole('button', { name: /menu/i })
// Hidden elements are left out of role queries, so this returns null while the menu is closed.
const queryMobileMenu = () => screen.queryByRole('navigation', { name: 'Mobile' })
const navState = () => document.getElementById('site-header').dataset.state

// jsdom has no layout, so a stand-in hero reports where its bottom edge is on screen. It's removed after every
// test (even a failing one), so it can't leak into the next test.
afterEach(() => {
  document.getElementById('top')?.remove()
})

function renderWithHero() {
  const hero = document.createElement('section')
  hero.id = 'top'
  let heroBottom = 800
  hero.getBoundingClientRect = () => ({ bottom: heroBottom })
  document.body.append(hero)

  const result = render(<Nav />)
  const scrollHeroTo = (bottom) => {
    heroBottom = bottom
    act(() => {
      fireEvent.scroll(window)
    })
  }
  return { ...result, scrollHeroTo }
}

describe('Nav', () => {
  it('shows the script logo as a link to the top, named after the business', () => {
    render(<Nav />)
    const logoLink = screen.getByRole('link', { name: 'Anahata Safari Retreats' })
    expect(logoLink).toHaveAttribute('href', '#top')
    // The white logo carries the name. The dark one is a decorative duplicate for the solid state.
    expect(within(logoLink).getByRole('img')).toHaveAttribute('src', '/images/logo-script-light-450.webp')
  })

  it('is transparent over the hero and turns solid once the hero scrolls behind it', () => {
    const { scrollHeroTo } = renderWithHero()
    expect(navState()).toBe('transparent')

    scrollHeroTo(-20) // the hero's bottom edge has passed under the nav
    expect(navState()).toBe('solid')

    scrollHeroTo(600) // scrolled back up
    expect(navState()).toBe('transparent')
  })

  it('is solid whenever the phone menu is open, so the menu is readable', async () => {
    const user = userEvent.setup()
    renderWithHero()

    await user.click(getMenuButton())
    expect(navState()).toBe('solid')

    await user.click(getMenuButton())
    expect(navState()).toBe('transparent')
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
