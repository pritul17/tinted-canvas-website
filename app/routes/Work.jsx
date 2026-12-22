import { useCallback, useEffect, useState } from 'react'
import { seo } from '../lib/seo'
import { site } from '../data/site'
import { work, workCats } from '../data/work'
import { waLink } from '../lib/whatsapp'
import { srcSet } from '../lib/img'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initChrome } from '../partials/chrome'

export const meta = () =>
  seo({
    title: 'Design work',
    path: '/work',
    image: '/og.jpg',
    description:
      'Packaging, brand identity, print and exhibition design by Radhika Vaishnav, freelance graphic designer. Kids toothpaste, baby care, clothing identity, menus, catalogues and more.',
  })

const catName = Object.fromEntries(workCats.map((c) => [c.slug, c.name]))
const bySlug = Object.fromEntries(work.map((w) => [w.slug, w]))

const Arrow = () => <svg width="12" height="12" aria-hidden="true"><use href="#ar" /></svg>
const WaIcon = () => <svg width="20" height="20" aria-hidden="true"><use href="#wa" /></svg>

const projectMessage = (w) =>
  [
    'Hi Radhika! 👋',
    '*New enquiry from the Tinted Canvas website*',
    '',
    `I saw your ${w ? `*${w.title}* (${w.type.toLowerCase()})` : 'design'} work and would like to discuss a design project for my brand.`,
    '',
    'What I need: ',
  ].join('\n')

function setQuery(params) {
  const q = new URLSearchParams(location.search)
  Object.entries(params).forEach(([k, v]) => (v ? q.set(k, v) : q.delete(k)))
  const s = q.toString()
  history.replaceState(null, '', '/work' + (s ? '?' + s : ''))
}

/* Project viewer: a dark "case study" sheet in the studio's colours */
function Viewer({ w, idx, total, onClose, onStep }) {
  const [i, setI] = useState(0)
  useEffect(() => setI(0), [w.slug])
  useEffect(() => {
    const el = document.documentElement
    const prev = el.style.overflow
    el.style.overflow = 'hidden'
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    addEventListener('keydown', k)
    return () => { el.style.overflow = prev; removeEventListener('keydown', k) }
  }, [onClose, onStep])
  const pad = (n) => String(n).padStart(2, '0')
  return (
    <div className="cs" role="dialog" aria-modal="true" aria-label={w.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cs-box" key={w.slug}>
        <div className="cs-top">
          <span className="eyebrow">{catName[w.cat]}</span>
          <span className="cs-count">{pad(idx + 1)} / {pad(total)}</span>
          <button className="cs-x" onClick={onClose} aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
        </div>
        <div className="cs-body">
          <figure className="cs-im">
            <img src={w.imgs[i]} srcSet={srcSet(w.imgs[i])} sizes="(max-width:860px) 100vw, 60vw" alt={`${w.title}, ${w.type.toLowerCase()} by Radhika Vaishnav`} />
            {w.imgs.length > 1 && (
              <div className="cs-th">
                {w.imgs.map((src, n) => (
                  <button key={src} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Picture ${n + 1} of ${w.imgs.length}`}>
                    <img src={src.replace(/\.webp$/, '-480.webp')} alt="" />
                  </button>
                ))}
              </div>
            )}
          </figure>
          <div className="cs-tx">
            <h2>{w.title}</h2>
            <p className="cs-type serif">{w.type}</p>
            {w.desc && <p className="cs-desc">{w.desc}</p>}
            <div className="cs-acts">
              <a className="btn p" href={waLink(projectMessage(w))} target="_blank" rel="noopener">Start a project like this <i><Arrow /></i></a>
              <span>Opens WhatsApp with this project mentioned</span>
            </div>
          </div>
        </div>
        <div className="cs-nav">
          <button onClick={() => onStep(-1)} aria-label="Previous project"><svg width="12" height="12" aria-hidden="true" style={{ transform: 'rotate(-135deg)' }}><use href="#ar" /></svg></button>
          <span>{w.title}</span>
          <button onClick={() => onStep(1)} aria-label="Next project"><svg width="12" height="12" aria-hidden="true" style={{ transform: 'rotate(45deg)' }}><use href="#ar" /></svg></button>
        </div>
      </div>
    </div>
  )
}

export default function Work() {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const c = q.get('c'), p = bySlug[q.get('p')]
    if (c && catName[c]) setFilter(c)
    if (p) setOpen(p)
    return initChrome()
  }, [])

  const shown = filter === 'all' ? work : work.filter((w) => w.cat === filter)
  const pick = (f) => { setFilter(f); setQuery({ c: f === 'all' ? null : f }) }
  const show = (w) => { setOpen(w); setQuery({ p: w.slug }) }
  const close = useCallback(() => { setOpen(null); setQuery({ p: null }) }, [])
  const step = useCallback((d) => {
    setOpen((cur) => {
      const list = shown.length ? shown : work
      const i = list.findIndex((x) => x.slug === cur?.slug)
      const n = list[(i + d + list.length) % list.length]
      setQuery({ p: n.slug })
      return n
    })
  }, [shown])

  return (
    <>
      <div className="chrome-wrap" dangerouslySetInnerHTML={{ __html: topHtml }} />
      <main id="main" tabIndex={-1} className="shop work">
        <section className="shop-head">
          <span className="eyebrow">Design Studio</span>
          <h1>Brands that get <em className="serif">picked up.</em></h1>
          <p>Packaging, brand identity, print and exhibition design by Radhika for businesses across India. Tap a project to see it up close.</p>
          <div className="shop-try">
            <a className="btn p big" href={waLink(projectMessage(null))} target="_blank" rel="noopener">Start a project <i><Arrow /></i></a>
            <a className="btn o big" href={site.behance} target="_blank" rel="noopener">Full portfolio on Behance <i><Arrow /></i></a>
          </div>
          <ul className="shop-facts">
            <li><b>{work.length}</b> projects</li>
            <li><b>Packaging</b> &amp; branding</li>
            <li><b>Print</b> &amp; exhibitions</li>
          </ul>
        </section>
        <div className="wave" aria-hidden="true" style={{ background: 'var(--band)' }}>
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,40 C220,85 420,0 700,35 C980,68 1200,5 1440,45 L1440,100 L0,100 Z" fill="var(--bg)" /></svg>
        </div>

        <section className="shop-body">
          <div className="shop-bar" role="toolbar" aria-label="Filter projects">
            <div className="chips">
              <button className={filter === 'all' ? 'on' : ''} onClick={() => pick('all')}>All <span>{work.length}</span></button>
              {workCats.map((c) => (
                <button key={c.slug} className={filter === c.slug ? 'on' : ''} onClick={() => pick(c.slug)}>
                  {c.name} <span>{work.filter((w) => w.cat === c.slug).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="wk-grid">
            {shown.map((w) => (
              <a className={`wk${w.wide ? " " + w.wide : ""}`} key={w.slug} href={`/work?p=${w.slug}`} onClick={(e) => { e.preventDefault(); show(w) }}>
                <div className="wk-im">
                  <img src={w.imgs[0]} srcSet={srcSet(w.imgs[0])} sizes="(max-width:760px) 50vw, 33vw" alt={`${w.title}, ${w.type.toLowerCase()} by Radhika Vaishnav`} loading="lazy" decoding="async" />
                  {w.imgs.length > 1 && <span className="wk-n">{w.imgs.length} pictures</span>}
                </div>
                <div className="wk-ct">
                  <div><h2>{w.title}</h2><small>{w.type}</small></div>
                  <i className="go"><Arrow /></i>
                </div>
              </a>
            ))}
          </div>

          <div className="shop-info">
            <div><b>How it works</b><p>Message Radhika on WhatsApp with what you need. She replies with ideas, a quote and a timeline.</p></div>
            <div><b>What she designs</b><p>Packaging, logos and brand identity, menus, catalogues, flyers and exhibition stalls.</p></div>
            <div><b>Handmade art</b><p>Looking for mirror art, rangoli or paintings? <a href="/shop">Visit the shop</a>.</p></div>
          </div>
        </section>
      </main>
      <div dangerouslySetInnerHTML={{ __html: bottomHtml }} />
      {open && <Viewer w={open} idx={Math.max(0, (shown.some((x) => x.slug === open.slug) ? shown : work).findIndex((x) => x.slug === open.slug))} total={(shown.some((x) => x.slug === open.slug) ? shown : work).length} onClose={close} onStep={step} />}
    </>
  )
}
