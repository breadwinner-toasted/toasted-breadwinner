import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import config from './src/config.js'

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Injects SEO / social preview tags from src/config.js into index.html
function seoFromConfig() {
  return {
    name: 'seo-from-config',
    transformIndexHtml: { order: 'pre', handler(html) {
      const { seo } = config
      const img = seo.ogImage.startsWith('http') ? seo.ogImage : `${seo.siteUrl}${seo.ogImage}`
      return html
        .replace(/%TITLE%/g, esc(seo.title))
        .replace(/%DESCRIPTION%/g, esc(seo.description))
        .replace(/%URL%/g, esc(seo.siteUrl + '/'))
        .replace(/%OG_IMAGE%/g, esc(img))
        .replace(/%TWITTER%/g, esc(seo.twitterHandle))
    } },
  }
}

export default defineConfig({ base: './', plugins: [react(), seoFromConfig()] })
