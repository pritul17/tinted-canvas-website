import { useEffect } from 'react'
import { seo } from '../lib/seo'
import homeHtml from '../home/home.html?raw'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initHome } from '../home/home-motion'
import { initChrome } from '../partials/chrome'

export const meta = () =>
  seo({
    image: '/og.jpg',
    description:
      'Handmade Lippan mirror art, spiritual kundan art, rangoli and paintings, plus packaging and brand design. Handmade by Radhika Chaudhary. Delivered across India.',
  })

export const links = () => [
  { rel: 'preload', as: 'image', href: '/media/scn/home.webp', media: '(min-width:901px)' },
  { rel: 'preload', as: 'image', href: '/media/scn/home-m.webp', media: '(max-width:900px)' },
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
