import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Link previews (Open Graph tags in index.html) need the site's full address, e.g. for the preview image. This
// fills in %SITE_URL% at build time from:
// - VITE_SITE_URL in .env, for deploys built on your own computer (e.g. Netlify Drop), or
// - URL, which Netlify sets automatically when it builds the site from Git.
// Without either, the build warns and the previews fall back to a relative address, which most apps can't show.
function siteUrl(mode) {
  const env = loadEnv(mode, process.cwd(), '')
  return (env.VITE_SITE_URL || env.URL || '').replace(/\/$/, '')
}

function linkPreviewUrl(mode) {
  const url = siteUrl(mode)
  return {
    name: 'link-preview-url',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', url)
    },
    buildStart() {
      if (!url && mode === 'production') {
        this.warn('VITE_SITE_URL is not set, so link previews will not show an image. See .env.example.')
      }
    },
  }
}

// Fonts are only discovered once the CSS has been read, so the hero headline first paints in a fallback font and
// then reflows when the real font arrives (a layout shift). Preloading the headline font starts its download
// alongside the CSS, which removed the shift (Lighthouse CLS 0.029 → 0). Only that one file is preloaded:
// preloading Inter too measured no better and competes with the JavaScript for bandwidth. The file name includes
// a content hash (e.g. cormorant-garamond-latin-wght-normal-CUoBjw-S.woff2), so the preload tag is added at build
// time with the real name.
const PRELOAD_FONTS = /cormorant-garamond-latin-wght-normal-[\w-]+\.woff2$/

function preloadFonts() {
  return {
    name: 'preload-fonts',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      return Object.keys(ctx.bundle)
        .filter((fileName) => PRELOAD_FONTS.test(fileName))
        .map((fileName) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${fileName}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head-prepend',
        }))
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), linkPreviewUrl(mode), preloadFonts()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
}))
