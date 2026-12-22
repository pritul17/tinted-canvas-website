// Responsive images: every photo in /media/art also exists at 480px and 960px wide
// (made by the image script). The browser picks the smallest file that still looks sharp.
export const srcSet = (src) => {
  if (!/^\/media\/art\/[^/]+\.webp$/.test(src || '')) return undefined
  const b = src.slice(0, -5)
  return `${b}-480.webp 480w, ${b}-960.webp 960w, ${src} 1400w`
}
export const thumb = (src) => (/^\/media\/cut\//.test(src || '') ? src.replace(/\.webp$/, '-t.webp') : src)
// Card images: a 4:5 crop of each product photo, framed on the piece (made by the card script).
export const card = (src) => (/^\/media\/art\/[^/]+\.webp$/.test(src || '') ? src.replace('/media/art/', '/media/card/') : src)
export const cardSet = (src) => {
  const c = card(src)
  return c === src ? undefined : `${c.slice(0, -5)}-480.webp 480w, ${c} 960w`
}
