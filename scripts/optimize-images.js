// Turns the full-size originals in photos-original/ into small WebP files in public/images/.
// Run with `npm run images` after adding or replacing a photo.
//
// Each photo is saved at a few widths so the browser can download the smallest one that still looks
// sharp (see ResponsiveImage.jsx). sharp drops EXIF metadata by default, so the web copies don't
// include camera details or GPS location.
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE_DIR = 'photos-original'
const OUTPUT_DIR = 'public/images'
const QUALITY = 75

// `name` must match the `name` of the image in src/data/content.js.
// `crop` (optional) cuts the photo to a new shape first. `aspect` is width / height, and `position`
// picks which part to keep (e.g. 'left'), so a wide photo can fill a portrait slot without blurring.
const photos = [
  // Free under the Unsplash License: "Acacia tree silhouetted against an african sunset" by Catherine Merlin.
  // Full-width hero, so it gets a larger size for wide screens.
  { source: 'unsplash-acacia-dawn-catherine-merlin.jpg', name: 'hero', widths: [800, 1600, 2400] },
  // More hero slides. These are licensed stock photos, so they're named slide-* (not hero-*) to stay out of git.
  { source: 'AdobeStock_292354085.jpeg', name: 'slide-balloons', widths: [800, 1600, 2400] },
  { source: 'AdobeStock_288288718.jpeg', name: 'slide-acacia-sunset', widths: [800, 1600, 2400] },
  { source: 'AdobeStock_294549636.jpeg', name: 'slide-savanna-view', widths: [800, 1600, 2400] },
  { source: 'AdobeStock_235274956.jpeg', name: 'tanzania', widths: [600, 1200] },
  { source: 'AdobeStock_160605126.jpeg', name: 'kenya', widths: [600, 1200] },
  { source: 'AdobeStock_191611521.jpeg', name: 'uganda', widths: [600, 1200] },
  { source: 'AdobeStock_231659491.jpeg', name: 'rwanda', widths: [600, 1200] },
  {
    source: 'AdobeStock_246737749.jpeg',
    name: 'about',
    widths: [600, 1000],
    crop: { aspect: 5 / 6, position: 'left' },
  },
  // Full-width section backgrounds. bg-* are licensed stock photos, so git ignores them.
  { source: 'AdobeStock_319184773.jpeg', name: 'bg-elephants', widths: [800, 1600, 2400] },
  { source: 'AdobeStock_193813506.jpeg', name: 'bg-yoga-hills', widths: [800, 1600, 2400] },
  // Free under the Unsplash License: "Acacia trees on golden savanna" by David Clode. free-* is committed.
  { source: 'unsplash-golden-savanna-david-clode.jpg', name: 'free-savanna', widths: [800, 1600, 2400] },
  // Free under the Unsplash License: "Illuminated safari lodge with a pool at dusk" by Rafael Peier (Tanzania).
  { source: 'unsplash-lodge-dusk-rafael-peier.jpg', name: 'free-lodge-dusk', widths: [800, 1600, 2400] },
]

const logo = { source: 'ASR Logo.jpg', name: 'logo', widths: [96, 192] }

// The script logo is saved in white (for over photos) and in dark bark (for the cream nav), each with a
// transparent background, at each width with the source's own proportions.
// - The source is the owner's high-resolution PNG (1836×857): black ink on a solid beige background. How dark
//   each pixel is becomes its opacity, so the ink stays and the beige disappears.
// - If it's replaced with a logo that already has a transparent background (PNG or SVG), that transparency
//   is used directly.
// If the source's proportions change, update the logo's height in content.js (a test checks it).
const scriptLogo = {
  source: 'Anahata Safari Retreats Logo.png',
  widths: [450, 900],
  colors: { light: { r: 251, g: 248, b: 243 }, dark: { r: 46, g: 38, b: 32 } },
}

async function saveTransparentLogos() {
  const { source, widths, colors } = scriptLogo
  const input = path.join(SOURCE_DIR, source)
  const { width: sourceWidth, height: sourceHeight, hasAlpha } = await sharp(input).metadata()

  for (const width of widths) {
    const height = Math.round((width / sourceWidth) * sourceHeight)
    const resized = sharp(input).resize(width, height, { kernel: 'lanczos3' })

    const opacity = hasAlpha
      ? // Already transparent: keep its own alpha channel.
        await resized.extractChannel('alpha').raw().toBuffer()
      : // Ink on a light background: greyscale, invert (ink becomes bright), then stretch so the background
        // (about 15 after inverting) maps to fully transparent and full ink to fully opaque.
        await resized
          .removeAlpha()
          .greyscale()
          .negate()
          .linear(255 / 225, (-15 * 255) / 225)
          .raw()
          .toBuffer()

    for (const [variant, background] of Object.entries(colors)) {
      const output = path.join(OUTPUT_DIR, `logo-script-${variant}-${width}.webp`)
      await sharp({ create: { width, height, channels: 3, background } })
        .joinChannel(opacity, { raw: { width, height, channels: 1 } })
        .webp({ quality: 92, alphaQuality: 100 })
        .toFile(output)
      console.log(`${output}  ${width}x${height} transparent`)
    }
  }
}

async function savePhoto({ source, name, widths, crop, quality = QUALITY }) {
  const input = path.join(SOURCE_DIR, source)

  for (const width of widths) {
    const output = path.join(OUTPUT_DIR, `${name}-${width}.webp`)
    // rotate() applies the camera's orientation before the metadata is dropped.
    const resize = crop
      ? { width, height: Math.round(width / crop.aspect), fit: 'cover', position: crop.position }
      : { width }
    const info = await sharp(input).rotate().resize(resize).webp({ quality }).toFile(output)
    console.log(`${output}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`)
  }
}

// A white circle on a transparent square. Used as a mask, it keeps only the pixels inside the circle.
function circleMask(size) {
  const r = size / 2
  return Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${r}" cy="${r}" r="${r}" fill="#fff"/></svg>`)
}

async function saveFavicons() {
  const input = path.join(SOURCE_DIR, logo.source)

  // Round tab icon: PNG because it supports the transparent corners (JPEG doesn't).
  // 'dest-in' keeps the logo only where the mask is opaque, so the corners become transparent.
  await sharp(input)
    .resize(32)
    .ensureAlpha()
    .composite([{ input: circleMask(32), blend: 'dest-in' }])
    .png()
    .toFile(path.join(OUTPUT_DIR, 'favicon-32.png'))

  // The iPhone home-screen icon stays square: iOS fills transparent corners with black and
  // applies its own rounded-corner mask anyway.
  await sharp(input).resize(180).png().toFile(path.join(OUTPUT_DIR, 'apple-touch-icon.png'))
  console.log('favicons saved')
}

// The link-preview image (Open Graph) shown when the site is shared on WhatsApp, iMessage, LinkedIn and so on:
// the free-licensed hero photo at the standard 1200×630, slightly darkened, with the white script logo on it.
// JPEG, because every link-preview app supports it. Built from free-licensed images only, so it's committed.
async function saveLinkPreview() {
  const width = 1200
  const height = 630
  const logoWidth = 560
  const logo = await sharp(path.join(OUTPUT_DIR, 'logo-script-light-900.webp')).resize(logoWidth).toBuffer()
  const { height: logoHeight } = await sharp(logo).metadata()
  const shade = Buffer.from(`<svg width="${width}" height="${height}"><rect width="100%" height="100%" fill="#2e2620" fill-opacity="0.45"/></svg>`)

  await sharp(path.join(SOURCE_DIR, 'unsplash-acacia-dawn-catherine-merlin.jpg'))
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .composite([
      { input: shade, top: 0, left: 0 },
      { input: logo, top: Math.round((height - logoHeight) / 2), left: Math.round((width - logoWidth) / 2) },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUTPUT_DIR, 'og-image.jpg'))
  console.log('link preview saved')
}

await mkdir(OUTPUT_DIR, { recursive: true })
for (const photo of [...photos, logo]) {
  await savePhoto(photo)
}
await saveTransparentLogos()
await saveFavicons()
await saveLinkPreview()
