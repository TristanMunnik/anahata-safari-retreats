import { render, screen } from '@testing-library/react'
import ResponsiveImage from './ResponsiveImage.jsx'

const image = { name: 'kenya', widths: [600, 1200], width: 1200, height: 849, alt: 'Giraffes' }

describe('ResponsiveImage', () => {
  it('lists every width in srcset and uses the largest as the fallback src', () => {
    render(<ResponsiveImage image={image} sizes="50vw" />)
    const img = screen.getByRole('img', { name: 'Giraffes' })

    expect(img).toHaveAttribute('src', '/images/kenya-1200.webp')
    expect(img).toHaveAttribute('srcset', '/images/kenya-600.webp 600w, /images/kenya-1200.webp 1200w')
    expect(img).toHaveAttribute('sizes', '50vw')
    expect(img).toHaveAttribute('width', '1200')
    expect(img).toHaveAttribute('height', '849')
  })

  it('lazy-loads by default and loads eagerly with high priority when asked', () => {
    const { rerender } = render(<ResponsiveImage image={image} sizes="50vw" />)
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'lazy')
    expect(screen.getByRole('img')).not.toHaveAttribute('fetchpriority')

    rerender(<ResponsiveImage image={image} sizes="50vw" priority />)
    expect(screen.getByRole('img')).toHaveAttribute('loading', 'eager')
    expect(screen.getByRole('img')).toHaveAttribute('fetchpriority', 'high')
  })
})
