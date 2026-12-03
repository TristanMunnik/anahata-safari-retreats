import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { testimonials } from '../data/content.js'
import Testimonials from './Testimonials.jsx'

const count = testimonials.length
// Hidden testimonials are aria-hidden, so a role query only finds the one on show.
const visibleQuote = () => screen.getByRole('blockquote')

describe('Testimonials slider', () => {
  it('shows one testimonial at a time, starting with the first', () => {
    render(<Testimonials />)
    expect(visibleQuote()).toHaveTextContent(testimonials[0].quote)
  })

  it('keeps every testimonial in the page markup', () => {
    render(<Testimonials />)
    for (const testimonial of testimonials) {
      expect(screen.getByText(testimonial.quote)).toBeInTheDocument()
    }
  })

  it('moves with the arrows and dots, and announces the change', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    await user.click(screen.getByRole('button', { name: 'Next testimonial' }))
    expect(visibleQuote()).toHaveTextContent(testimonials[1].quote)
    expect(screen.getByText(`Testimonial 2 of ${count}`)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: `Show testimonial 1 of ${count}` }))
    expect(visibleQuote()).toHaveTextContent(testimonials[0].quote)

    await user.click(screen.getByRole('button', { name: 'Previous testimonial' }))
    expect(visibleQuote()).toHaveTextContent(testimonials[count - 1].quote)
  })

  it('changes testimonial on a swipe but not on a short drag', () => {
    render(<Testimonials />)
    const slider = screen.getByRole('group', { name: 'Testimonials' })
    const swipe = (fromX, toX) => {
      fireEvent.touchStart(slider, { touches: [{ clientX: fromX }] })
      fireEvent.touchEnd(slider, { changedTouches: [{ clientX: toX }] })
    }

    swipe(200, 180) // 20px: too short to count
    expect(visibleQuote()).toHaveTextContent(testimonials[0].quote)

    swipe(200, 100) // swipe left: next
    expect(visibleQuote()).toHaveTextContent(testimonials[1].quote)

    swipe(100, 200) // swipe right: previous
    expect(visibleQuote()).toHaveTextContent(testimonials[0].quote)
  })
})
