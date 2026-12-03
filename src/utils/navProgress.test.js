import { navSolidity } from './navProgress.js'

describe('navSolidity', () => {
  it('is 0 at the very top and 1 once the hero has scrolled behind the nav', () => {
    expect(navSolidity(0, 600)).toBe(0)
    expect(navSolidity(600, 600)).toBe(1)
  })

  it('grows evenly in between', () => {
    expect(navSolidity(150, 600)).toBe(0.25)
    expect(navSolidity(300, 600)).toBe(0.5)
  })

  it('stays between 0 and 1 (e.g. elastic over-scroll at the top, or far down the page)', () => {
    expect(navSolidity(-40, 600)).toBe(0)
    expect(navSolidity(5000, 600)).toBe(1)
  })

  it('rounds to 2 decimals so tiny scroll movements give the same value', () => {
    expect(navSolidity(1, 600)).toBe(0)
    expect(navSolidity(200, 600)).toBe(0.33)
  })

  it('is fully solid if there is no hero distance to scroll through', () => {
    expect(navSolidity(0, 0)).toBe(1)
  })
})
