import { products } from './app/data/products.js'

// Fully static site: no server at runtime. Every page below is rendered to HTML at build time.
/** @type {import('@react-router/dev/config').Config} */
export default {
  ssr: false,
  basename: process.env.BASE_PATH || '/',
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(), // "/", "/shop", "/privacy", "/terms"
      ...products.map((p) => `/shop/${p.slug}`), // one page per piece
      '/404', // copied to 404.html after the build (see package.json)
    ]
  },
}
