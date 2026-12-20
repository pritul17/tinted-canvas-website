import { useEffect } from 'react'
import { seo } from '../lib/seo'
import homeHtml from '../home/home.html?raw'
import { initHome } from '../home/home-motion'

export const meta = () =>
  seo({
    image: '/og.jpg',
    description:
      'Handmade Lippan mirror art, spiritual kundan art, rangoli and paintings, plus packaging and brand design. Made by Radhika Chaudhary in Mumbai. Delivered across India.',
  })

export const links = () => [
  { rel: 'preload', as: 'image', href: '/media/scn/home.webp', media: '(min-width:901px)' },
  { rel: 'preload', as: 'image', href: '/media/scn/home-m.webp', media: '(max-width:900px)' },
]

// The page markup lives in app/home/home.html (plain HTML, easy to edit).
// It is rendered into static HTML at build time, so Google and Netlify Forms can read it.
// All motion is started in the browser by initHome().
export default function Home() {
  useEffect(() => initHome(), [])
  return <div className="tc" dangerouslySetInnerHTML={{ __html: homeHtml }} />
}
