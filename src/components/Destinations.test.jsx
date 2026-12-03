import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { destinations } from '../data/content.js'
import Destinations from './Destinations.jsx'

const kenya = destinations.find((d) => d.id === 'kenya')
const getExploreKenya = () => screen.getByRole('button', { name: /explore kenya/i })
const queryKenyaDialog = () => screen.queryByRole('dialog', { name: 'Kenya' })

describe('Destinations', () => {
  it('shows every destination’s name and description on the page', () => {
    render(<Destinations />)
    for (const destination of destinations) {
      expect(screen.getByRole('heading', { level: 3, name: destination.name })).toBeInTheDocument()
      // The description also appears inside the (closed) dialog, so check that one copy is on the card itself.
      const onCard = screen.getAllByText(destination.description).filter((el) => !el.closest('dialog'))
      expect(onCard).toHaveLength(1)
    }
  })

  it('keeps the details closed until the visitor asks for them', () => {
    render(<Destinations />)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('opens a dialog with the highlights, best time and trip length', async () => {
    const user = userEvent.setup()
    render(<Destinations />)

    await user.click(getExploreKenya())

    const dialog = queryKenyaDialog()
    expect(dialog).toBeInTheDocument()
    expect(within(dialog).getByText(kenya.highlights[0])).toBeInTheDocument()
    expect(within(dialog).getByText(kenya.bestTime)).toBeInTheDocument()
    expect(within(dialog).getByText(kenya.tripLength)).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /book a free discovery call/i })).toBeInTheDocument()
  })

  it('closes with the close button and returns focus to the Explore button', async () => {
    const user = userEvent.setup()
    render(<Destinations />)

    await user.click(getExploreKenya())
    await user.click(within(queryKenyaDialog()).getByRole('button', { name: 'Close' }))

    expect(queryKenyaDialog()).toBeNull()
    expect(getExploreKenya()).toHaveFocus()
  })

  it('closes on a backdrop click but not on a click inside the dialog box', async () => {
    const user = userEvent.setup()
    render(<Destinations />)
    await user.click(getExploreKenya())
    const dialog = queryKenyaDialog()

    // jsdom lays everything out as a 0×0 box at the origin, so (0, 0) is "inside" and (500, 500) is outside.
    fireEvent.click(dialog, { clientX: 0, clientY: 0 })
    expect(queryKenyaDialog()).toBeInTheDocument()

    fireEvent.click(dialog, { clientX: 500, clientY: 500 })
    expect(queryKenyaDialog()).toBeNull()
  })

  it('closes with Escape and returns focus to the Explore button', async () => {
    const user = userEvent.setup()
    render(<Destinations />)

    await user.click(getExploreKenya())
    await user.keyboard('{Escape}')

    expect(queryKenyaDialog()).toBeNull()
    expect(getExploreKenya()).toHaveFocus()
  })
})
