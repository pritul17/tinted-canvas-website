// Responsive images: every photo in /media/art and /media/work also exists at 480px and 960px wide
// (made by the image script). The browser picks the smallest file that still looks sharp.
export const srcSet = (src) => {
  if (!/^\/media\/(art|work)\/[^/]+\.webp$/.test(src || '')) return undefined
  const b = src.slice(0, -5)
  return `${b}-480.webp 480w, ${b}-960.webp 960w, ${src} 1400w`
}
export const thumb = (src) => (/^\/media\/cut\//.test(src || '') ? src.replace(/\.webp$/, '-t.webp') : src)
