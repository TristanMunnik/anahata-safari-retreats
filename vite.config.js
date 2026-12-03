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

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), linkPreviewUrl(mode)],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
  },
}))
