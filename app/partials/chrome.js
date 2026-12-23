// Header, mobile menu, back-to-top and small site-wide behaviours shared by every page.
// Returns a cleanup function (React calls it when the page unmounts).
export function initChrome() {
  const ac = new AbortController(), signal = ac.signal
  const $ = (s) => document.querySelector(s)
  const body = document.body
  const burger = $('#burger')
  // Header height as a CSS variable, so sticky bars (shop filters) sit right under the header
  const hdr = $('#hdr')
  const setHH = () => { if (hdr) document.documentElement.style.setProperty('--hh', hdr.offsetHeight + 'px') }
  setHH(); addEventListener('resize', setHH, { signal })
  const toTop = (smooth = true) => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: !smooth || reduce })
    else scrollTo({ top: 0, behavior: smooth && !reduce ? 'smooth' : 'auto' })
  }
  const setMenu = (open) => {
    body.classList.toggle('mopen', open)
    burger?.setAttribute('aria-expanded', String(open))
    burger?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  }
  burger?.addEventListener('click', () => setMenu(!body.classList.contains('mopen')), { signal })
  document.querySelectorAll('#mmenu a').forEach((a) => a.addEventListener('click', () => setMenu(false), { signal }))
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && body.classList.contains('mopen')) { setMenu(false); burger?.focus() } }, { signal })

  // Logo: on the home page scroll back to the top instead of reloading
  $('.logo')?.addEventListener('click', (e) => {
    if (location.pathname === new URL(e.currentTarget.href).pathname) { e.preventDefault(); setMenu(false); history.replaceState(null, '', location.pathname); toTop() }
  }, { signal })

  // Highlight the current page in the menu
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (location.pathname.replace(/\/$/, '').endsWith(a.dataset.nav)) a.setAttribute('aria-current', 'page')
  })

  // Back to top button + floating WhatsApp
  const tt = $('#totop'), waf = $('.wa-float')
  tt?.addEventListener('click', () => { toTop(); $('#main')?.focus({ preventScroll: true }) }, { signal })
  const onScroll = () => {
    const y = scrollY
    tt?.classList.toggle('show', y > innerHeight * 1.2)
    waf?.classList.toggle('show', y > innerHeight * 0.6 && y + innerHeight < document.documentElement.scrollHeight - 140)
  }
  addEventListener('scroll', onScroll, { passive: true, signal })
  onScroll()
  return () => { ac.abort(); setMenu(false) }
}
