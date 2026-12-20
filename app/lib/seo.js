import { site } from '../data/site'

// Builds the <title>, description and share-preview tags for a page.
// Each route exports:  export const meta = () => seo({ title, description, path, image })
export function seo({ title, description = site.tagline, path = '/', image } = {}) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} · Handmade art by ${site.artist}`
  const url = site.url + path
  const tags = [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'en_IN' },
  ]
  if (image) tags.push({ property: 'og:image', content: site.url + image })
  return tags
}
