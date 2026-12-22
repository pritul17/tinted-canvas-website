// Home page behaviour: piece slider, gentle reveals, enquiry form -> WhatsApp.
// Returns a cleanup function (React calls it when the page unmounts).
export function initHome() {
  const ac = new AbortController(), signal = ac.signal
  const $ = (s) => document.querySelector(s)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  /* ---- most-loved slider: arrows + progress bar ---- */
  const track = $('#track'), prog = $('#prog')
  if (track) {
    const step = () => (track.querySelector('.tp')?.getBoundingClientRect().width || 300) + 24
    const upd = () => {
      const max = track.scrollWidth - track.clientWidth
      const p = max > 0 ? track.scrollLeft / max : 1
      const vis = Math.min(1, track.clientWidth / track.scrollWidth)
      prog.style.width = Math.max(vis, 0.12) * 100 + '%'
      prog.style.transform = `translateX(${p * (1 / Math.max(vis, 0.12) - 1) * 100}%)`
      $('#prev').disabled = track.scrollLeft < 4
      $('#next').disabled = track.scrollLeft > max - 4
    }
    $('#prev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }), { signal })
    $('#next').addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }), { signal })
    track.addEventListener('scroll', upd, { passive: true, signal })
    addEventListener('resize', upd, { signal })
    upd()
  }

  /* ---- gentle reveals ---- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
  document.querySelectorAll('.rv, .t-sh, .t-ch, .t-track, .tcol, .tw, .t-steps li, .t-artist-tx > *').forEach((el) => { el.classList.add('rv'); io.observe(el) })

  /* ---- enquiry form: save a copy (Netlify Forms), then open WhatsApp with the details ---- */
  const WA_NUMBER = '918320788095'
  const form = $('form.f')
  form?.addEventListener('submit', (e) => {
    e.preventDefault()
    const fd = new FormData(form), v = (k) => (fd.get(k) || '').toString().trim()
    fetch('/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fd).toString() }).catch(() => {})
    const rows = [
      `*Name:* ${v('name')}`,
      `*Interested in:* ${v('type')}`,
      v('piece') && `*Piece:* ${v('piece')}`,
      v('city') && `*City:* ${v('city')}`,
      v('message') && `*Details:* ${v('message')}`,
    ].filter(Boolean)
    const text = ['Hi Radhika! 👋', '*New enquiry from the Tinted Canvas website*', '', ...rows, '', 'Please share the price and timeline. Thank you!'].join('\n')
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
    const w = window.open(url, '_blank')
    if (w) w.opener = null; else location.href = url
    form.querySelector('.note').textContent = 'WhatsApp opened with your message. Just tap send.'
  }, { signal })

  /* ---- enquiry prefilled from the shop page ---- */
  const qp = new URLSearchParams(location.search)
  if (qp.get('piece')) {
    $('#pc').value = qp.get('piece')
    const r = qp.get('type') && document.querySelector(`.ops input[value="${qp.get('type')}"]`)
    if (r) r.checked = true
  }

  /* ---- land on #section when arriving from another page ---- */
  if (location.hash) { const t = document.querySelector(location.hash); if (t) setTimeout(() => t.scrollIntoView(), 60) }

  return () => { ac.abort(); io.disconnect() }
}
