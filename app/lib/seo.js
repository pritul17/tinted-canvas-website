import { site } from '../data/site'

// Builds the <title>, description and share-preview tags for a page.
// Each route exports:  export const meta = () => seo({ title, description, path, image })
export function seo({ title, description = site.tagline, path = '/', image } = {}) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} · Art by ${site.artist}`
  const url = site.url + path
  const tags = [
    { title: fullTitle },
    { name: 'description', content: description },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_IN' },
  ]
  // Canonical URL tags only once the real domain is set in site.js
  if (site.url) tags.push({ tagName: 'link', rel: 'canonical', href: url }, { property: 'og:url', content: url })
  if (image && site.url) tags.push(
    { property: 'og:image', content: site.url + image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
  )
  return tags
}
