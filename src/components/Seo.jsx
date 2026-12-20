import { Head } from 'vite-react-ssg'
import { site } from '../data/site'

// Title + description + share-preview tags, baked into each page's HTML at build time.
export default function Seo({ title, description = site.tagline, path = '/', image }) {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name} · Handmade art by ${site.artist}`
  const url = site.url + path
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_IN" />
      {image && <meta property="og:image" content={site.url + image} />}
    </Head>
  )
}
