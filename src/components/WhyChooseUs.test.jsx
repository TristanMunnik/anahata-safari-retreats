import { render, screen, within } from '@testing-library/react'
import { whyChooseUs } from '../data/content.js'
import WhyChooseUs from './WhyChooseUs.jsx'

describe('WhyChooseUs', () => {
  it('shows every worry and its answer together on one card', () => {
    render(<WhyChooseUs />)
    const cards = screen.getAllByRole('listitem')
    expect(cards).toHaveLength(whyChooseUs.pairs.length)

    whyChooseUs.pairs.forEach((pair, index) => {
      expect(cards[index]).toHaveTextContent(pair.problem)
      expect(cards[index]).toHaveTextContent(pair.solution)
    })
  })

  it('tells screen reader users which part is the worry and which is the answer', () => {
    render(<WhyChooseUs />)
    const firstCard = screen.getAllByRole('listitem')[0]
    expect(within(firstCard).getByText(whyChooseUs.problemsHeading)).toHaveClass('sr-only')
    expect(within(firstCard).getByText(`${whyChooseUs.solutionsHeading}:`)).toHaveClass('sr-only')
  })

  it('shows the before/after lead-in under the heading', () => {
    render(<WhyChooseUs />)
    expect(screen.getByRole('heading', { level: 2, name: whyChooseUs.heading })).toBeInTheDocument()
    const leadIns = screen.getAllByText(whyChooseUs.problemsHeading)
    expect(leadIns.some((el) => !el.classList.contains('sr-only'))).toBe(true)
  })
})
