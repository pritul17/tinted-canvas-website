import images from '../data/images.json'

// Responsive image: the browser picks the smallest webp that looks sharp on the
// visitor's screen. Shows a tiny blurred preview while the real photo loads.
//
//   <Picture name="lotus-diya-platform-1" alt="..." sizes="(min-width: 900px) 50vw, 100vw" />
//
// priority: true only for the first big image on a page (loads it immediately).
export default function Picture({ name, alt, sizes = '100vw', priority = false, className }) {
  const img = images[name]
  if (!img) return <div className={`img-missing ${className ?? ''}`} role="img" aria-label={alt} />

  const srcSet = img.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ')
  const fallback = `/img/${name}-${img.widths[Math.min(1, img.widths.length - 1)]}.webp`

  return (
    <img
      className={className}
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={{ backgroundImage: `url(${img.blur})`, backgroundSize: 'cover' }}
    />
  )
}
