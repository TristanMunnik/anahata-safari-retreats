import { existsSync, readFileSync } from 'node:fs'
import sharp from 'sharp'

// Link previews are read straight from index.html by apps like WhatsApp, so the tags must be there in the HTML.
const html = readFileSync('index.html', 'utf8')
const meta = (property) => html.match(new RegExp(`property="${property}"\\s+content="([^"]*)"`))?.[1]

describe('link previews', () => {
  it('has the Open Graph title, description and a large-image card', () => {
    expect(meta('og:title')).toMatch(/Anahata Safari Retreats/)
    expect(meta('og:description')).toBeTruthy()
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
  })

  it('builds the image and page addresses from the site URL, since previews need full addresses', () => {
    expect(meta('og:image')).toBe('%SITE_URL%/images/og-image.jpg')
    expect(meta('og:url')).toBe('%SITE_URL%/')
  })

  it('has the preview image at the standard 1200×630 size', async () => {
    const file = 'public/images/og-image.jpg'
    expect(existsSync(file)).toBe(true)
    const { width, height } = await sharp(file).metadata()
    expect({ width, height }).toEqual({ width: 1200, height: 630 })
  })
})
