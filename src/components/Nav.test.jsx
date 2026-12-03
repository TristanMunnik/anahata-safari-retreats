import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav.jsx'

const getMenuButton = () => screen.getByRole('button', { name: /menu/i })
// Hidden elements are left out of role queries, so this returns null while the menu is closed.
const queryMobileMenu = () => screen.queryByRole('navigation', { name: 'Mobile' })

describe('Nav', () => {
  it('shows the script logo as a link to the top, named after the business', () => {
    render(<Nav />)
    const logoLink = screen.getByRole('link', { name: 'Anahata Safari Retreats' })
    expect(logoLink).toHaveAttribute('href', '#top')
    expect(within(logoLink).getByRole('img')).toHaveAttribute('src', '/images/logo-script-225.webp')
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
