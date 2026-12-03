import { nextIndex, previousIndex } from './slides.js'

describe('slide helpers', () => {
  it('moves forward and wraps from the last slide to the first', () => {
    expect(nextIndex(0, 4)).toBe(1)
    expect(nextIndex(3, 4)).toBe(0)
  })

  it('moves back and wraps from the first slide to the last', () => {
    expect(previousIndex(2, 4)).toBe(1)
    expect(previousIndex(0, 4)).toBe(3)
  })

  it('stays put when there is only one slide', () => {
    expect(nextIndex(0, 1)).toBe(0)
    expect(previousIndex(0, 1)).toBe(0)
  })
})
