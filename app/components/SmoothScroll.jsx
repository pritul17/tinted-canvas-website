import { useEffect } from 'react'

// Lenis gives the soft, "flowing" scroll feel. Loaded only in the browser,
// and skipped for visitors who have asked their phone for reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lenis
    let frame
    import('lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: 0.1 })
      const raf = (time) => {
        lenis.raf(time)
        frame = requestAnimationFrame(raf)
      }
      frame = requestAnimationFrame(raf)
    })
    return () => {
      cancelAnimationFrame(frame)
      lenis?.destroy()
    }
  }, [])
  return null
}
