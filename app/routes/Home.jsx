import { useEffect } from 'react'
import { seo } from '../lib/seo'
import { site } from '../data/site'
import homeHtml from '../home/home.html?raw'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initHome } from '../home/home-motion'
import { initChrome } from '../partials/chrome'

export const meta = () => [
  ...seo({
    image: '/og.jpg',
    description:
      'Handmade Lippan mirror art, spiritual kundan art, rangoli and paintings, plus packaging, branding and exhibition design by graphic designer Radhika Vaishnav. Delivered across India.',
  }),
  // Tells Google who the artist is and which profiles belong to her
  {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.name,
      url: site.url,
      logo: `${site.url}/favicon.svg`,
      description: site.tagline,
      founder: { '@type': 'Person', name: site.artistFull, jobTitle: 'Graphic Designer and Artist', sameAs: [site.instagram, site.behance, site.linkedin, site.youtube] },
      sameAs: [site.instagram, site.behance, site.linkedin, site.youtube],
      areaServed: 'IN',
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+91-83207-88095', availableLanguage: ['en', 'hi'] },
    },
  },
]

export const links = () => [
  { rel: 'preload', as: 'image', href: '/media/scn/home.webp', media: '(min-width:761px)' },
  { rel: 'preload', as: 'image', href: '/media/scn/home-m.webp', media: '(max-width:760px)' },
]

// The page markup lives in app/home/home.html (plain HTML, easy to edit).
// It is rendered into static HTML at build time, so Google and Netlify Forms can read it.
// All motion is started in the browser by initHome().
export default function Home() {
  useEffect(() => {
    const a = initChrome()
    const b = initHome()
    return () => { b(); a() }
  }, [])
  return <div className="tc" dangerouslySetInnerHTML={{ __html: topHtml + homeHtml + bottomHtml }} />
}
