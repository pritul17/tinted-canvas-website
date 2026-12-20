import { useCallback, useEffect, useState } from 'react'
import { seo } from '../lib/seo'
import { site } from '../data/site'
import { work, workCats } from '../data/work'
import { waLink } from '../lib/whatsapp'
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

/* Project viewer: big pictures, short story if she wrote one, one action */
function Viewer({ w, onClose, onStep }) {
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
  return (
    <div className="qv wv" role="dialog" aria-modal="true" aria-label={w.title} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="qv-box wv-box" key={w.slug}>
        <button className="qv-x" onClick={onClose} aria-label="Close">✕</button>
        <div className="wv-im">
          <img src={w.imgs[i]} alt={`${w.title}, ${w.type.toLowerCase()} by Radhika Vaishnav`} />
          {w.imgs.length > 1 && (
            <div className="wv-th">
              {w.imgs.map((src, n) => (
                <button key={src} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`Picture ${n + 1}`}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="qv-tx">
          <small className="cat">{catName[w.cat]}</small>
          <h2>{w.title}</h2>
          {w.type !== catName[w.cat] && <p className="detail">{w.type}</p>}
          {w.desc && <p>{w.desc}</p>}
          <div className="qv-acts">
            <a className="btn wa big" href={waLink(projectMessage(w))} target="_blank" rel="noopener"><WaIcon /> Start a project like this</a>
          </div>
          <div className="wv-nav">
            <button onClick={() => onStep(-1)}>← Previous</button>
            <button onClick={() => onStep(1)}>Next project →</button>
          </div>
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
      <div dangerouslySetInnerHTML={{ __html: topHtml }} />
      <main className="shop work">
        <section className="shop-head">
          <span className="eyebrow">Design Studio</span>
          <h1>Brands that get <span className="serif">picked up.</span></h1>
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
                  <img src={w.imgs[0]} alt={`${w.title}, ${w.type.toLowerCase()} by Radhika Vaishnav`} loading="lazy" />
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
      {open && <Viewer w={open} onClose={close} onStep={step} />}
    </>
  )
}
