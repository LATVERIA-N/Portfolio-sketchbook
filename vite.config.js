import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The site runs at the root by default. GitHub Pages serves it from a sub-folder, so the
// deploy workflow sets BASE_PATH (e.g. /Portfolio-sketchbook) and SITE_URL (the full address).
const base = `${(process.env.BASE_PATH || '').replace(/\/+$/, '')}/`
const siteUrl = (process.env.SITE_URL || '').replace(/\/+$/, '')

// Vite adds the base to imports and CSS, but not to paths written as text in the code
// ('/textures/...') or to links in index.html. This adds it to those too.
const subFolderPaths = () => ({
  name: 'sub-folder-paths',
  enforce: 'pre',
  transform(code, id) {
    if (base === '/' || !/\/src\/.*\.jsx?$/.test(id.split('?')[0])) return null
    return {
      code: code.replace(/(["'`(])\/(textures|sounds|fonts|cursors|images)\//g, `$1${base}$2/`),
      map: null,
    }
  },
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html
      .replace(/<a href="\/(?!\/)/g, `<a href="${base}`)
      .replace(/content="\/og-image\.webp"/g, `content="${siteUrl || base.slice(0, -1)}/og-image.webp"`),
  },
})

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [subFolderPaths(), react()],
})
