import { products, categories } from './app/data/products.js'

// Fully static site: no server at runtime. Every page below is rendered to HTML at build time.
/** @type {import('@react-router/dev/config').Config} */
export default {
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(), // /, /products, /about, /contact
      ...categories.map((c) => `/products/category/${c.slug}`),
      ...products.map((p) => `/products/${p.slug}`),
      '/404', // copied to 404.html after the build (see package.json)
    ]
  },
}
