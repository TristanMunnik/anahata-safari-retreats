import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav.jsx'

const getMenuButton = () => screen.getByRole('button', { name: /menu/i })
// Hidden elements are left out of role queries, so this returns null while the menu is closed.
const queryMobileMenu = () => screen.queryByRole('navigation', { name: 'Mobile' })
const solidity = () => Number(document.getElementById('site-header').dataset.solidity)

// jsdom has no layout, so a stand-in hero says where its headline sits: 500px below the hero's top. (jsdom also
// has no CSS variables, so the header height reads as 0 and the fade runs over the full 500px.) The page's scroll
// position is set directly. Both are reset after every test (even a failing one), so nothing leaks.
afterEach(() => {
  document.getElementById('top')?.remove()
  window.scrollY = 0
})

function renderWithHero() {
  const hero = document.createElement('section')
  hero.id = 'top'
  hero.getBoundingClientRect = () => ({ top: 0 })
  const heading = document.createElement('h1')
  heading.id = 'hero-heading'
  heading.getBoundingClientRect = () => ({ top: 500 })
  hero.append(heading)
  document.body.append(hero)

  const result = render(<Nav />)
  const scrollTo = (pixels) => {
    window.scrollY = pixels
    act(() => {
      fireEvent.scroll(window)
    })
  }
  return { ...result, scrollTo }
}

describe('Nav', () => {
  it('shows the script logo as a link to the top, named after the business', () => {
    render(<Nav />)
    const logoLink = screen.getByRole('link', { name: 'Anahata Safari Retreats' })
    expect(logoLink).toHaveAttribute('href', '#top')
    // The white logo carries the name. The dark one is a decorative duplicate for the solid state.
    expect(within(logoLink).getByRole('img')).toHaveAttribute('src', '/images/logo-script-light-900.webp')
  })

  it('starts transparent and turns solid gradually, finishing as the headline reaches the nav', () => {
    const { scrollTo } = renderWithHero()
    expect(solidity()).toBe(0)

    scrollTo(50) // the moment scrolling starts, it begins to fill in
    expect(solidity()).toBe(0.1)

    scrollTo(250) // halfway to the headline
    expect(solidity()).toBe(0.5)

    scrollTo(500) // the headline has reached the nav
    expect(solidity()).toBe(1)

    scrollTo(2000) // further down the page it stays solid
    expect(solidity()).toBe(1)

    scrollTo(0) // back at the top
    expect(solidity()).toBe(0)
  })

  it('keeps the links white until the nav is cream enough for dark text', () => {
    const { scrollTo } = renderWithHero()
    const link = () => screen.getByRole('link', { name: 'Packages' })

    scrollTo(300) // 60% solid: still white
    expect(link()).toHaveClass('text-linen')

    scrollTo(400) // 80% solid: dark brown
    expect(link()).toHaveClass('text-bark')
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
