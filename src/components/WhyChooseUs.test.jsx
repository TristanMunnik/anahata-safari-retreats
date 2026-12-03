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

  it('shows both halves of the before/after lead-in under the heading, outside the cards', () => {
    render(<WhyChooseUs />)
    expect(screen.getByRole('heading', { level: 2, name: whyChooseUs.heading })).toBeInTheDocument()

    const list = screen.getByRole('list')
    const visibleOutsideCards = (text) =>
      screen.getAllByText(text).filter((el) => !el.classList.contains('sr-only') && !list.contains(el))
    expect(visibleOutsideCards(whyChooseUs.problemsHeading)).toHaveLength(1)
    expect(visibleOutsideCards(whyChooseUs.solutionsHeading)).toHaveLength(1)
  })

  it('shows the copy word for word, without added quote marks', () => {
    render(<WhyChooseUs />)
    expect(screen.getAllByRole('listitem')[0]).not.toHaveTextContent('“')
  })
})
