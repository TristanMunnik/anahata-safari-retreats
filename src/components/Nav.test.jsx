import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Nav from './Nav.jsx'

function getMenuButton() {
  return screen.getByRole('button', { name: /menu/i })
}

describe('Nav', () => {
  it('opens and closes the mobile menu with the menu button', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById('mobile-menu')).not.toBeVisible()

    await user.click(getMenuButton())
    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'true')
    expect(document.getElementById('mobile-menu')).toBeVisible()

    await user.click(getMenuButton())
    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when a link is clicked', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    await user.click(getMenuButton())
    const menu = document.getElementById('mobile-menu')
    await user.click(within(menu).getByRole('link', { name: 'Packages' }))

    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
  })

  it('closes the mobile menu when Escape is pressed', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    await user.click(getMenuButton())
    await user.keyboard('{Escape}')

    expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false')
  })
})
