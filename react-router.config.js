// Fully static site: no server at runtime. Every page below is rendered to HTML at build time.
/** @type {import('@react-router/dev/config').Config} */
export default {
  ssr: false,
  basename: process.env.BASE_PATH || '/',
  async prerender({ getStaticPaths }) {
    return [
      ...getStaticPaths(), // "/"
      '/404', // copied to 404.html after the build (see package.json)
    ]
  },
}
