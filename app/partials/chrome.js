// Header, mobile menu and floating WhatsApp button: shared by every page.
// Returns a cleanup function (React calls it when the page unmounts).
export function initChrome() {
  const ac = new AbortController(), signal = ac.signal
  const $ = (s) => document.querySelector(s)
  const body = document.body
  $('#burger')?.addEventListener('click', () => body.classList.toggle('mopen'), { signal })
  document.querySelectorAll('#mmenu a').forEach((a) => a.addEventListener('click', () => body.classList.remove('mopen'), { signal }))
  const waf = $('.wa-float')
  const onScroll = () => {
    const y = scrollY
    waf?.classList.toggle('show', y > innerHeight * 0.6 && y + innerHeight < document.documentElement.scrollHeight - 140)
  }
  addEventListener('scroll', onScroll, { passive: true, signal })
  onScroll()
  return () => { ac.abort(); body.classList.remove('mopen') }
}
