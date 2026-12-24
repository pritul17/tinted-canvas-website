import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { seo } from '../lib/seo'
import { categories, products } from '../data/products'
import { srcSet, thumb, card, cardSet } from '../lib/img'
import { waLink, pieceMessage } from '../lib/whatsapp'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initChrome } from '../partials/chrome'

const catOf = Object.fromEntries(categories.map((c) => [c.slug, c]))
const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]))

export const meta = ({ params }) => {
  const p = params?.slug && bySlug[params.slug]
  if (p) {
    const cat = catOf[p.category]
    return seo({
      title: `${p.name}, ${p.detail.split(' · ')[0]}`,
      path: `/shop/${p.slug}`,
      image: `/og/${p.slug}.jpg`,
      description: `${p.desc} Handmade by Radhika Vaishnav to order. ${cat.name}, price on enquiry, delivered across India.`,
    })
  }
  return seo({
    title: 'Shop',
    path: '/shop',
    image: '/og.jpg',
    description:
      'All handmade pieces by Radhika Vaishnav: handicraft (Lippan mirror art, kundan, reusable rangoli, tealight holders) and art work (paintings). Made to order, delivered across India. Try any piece at your home first.',
  })
}

const canPreview = (p) => Boolean(p.place) // pieces with a clean cut-out can be tried at home

const Arrow = () => <svg width="12" height="12" aria-hidden="true"><use href="#ar" /></svg>
const WaIcon = () => <svg width="20" height="20" aria-hidden="true"><use href="#wa" /></svg>

// The open piece goes in the path (/shop/jagannath), everything else in the query (?c=, ?try=)
let currentSlug = null
function setQuery(params) {
  const q = new URLSearchParams(location.search)
  if ('p' in params) currentSlug = params.p || null
  q.delete('p')
  Object.entries(params).forEach(([k, v]) => { if (k !== 'p') v ? q.set(k, v) : q.delete(k) })
  const s = q.toString()
  history.replaceState(null, '', (currentSlug ? `/shop/${currentSlug}` : '/shop') + (s ? '?' + s : ''))
}

function useLockScroll(on) {
  useEffect(() => {
    if (!on) return
    const el = document.documentElement
    const prev = el.style.overflow
    el.style.overflow = 'hidden'
    return () => { el.style.overflow = prev }
  }, [on])
}

/* ------------------------------------------------------------------ */
/* Quick view: one piece, big image, one clear action                  */
/* ------------------------------------------------------------------ */
function QuickView({ p, onClose, onStep, onWall, index, total }) {
  useEffect(() => { scrollTo({ top: 0, behavior: 'auto' }) }, [p.slug])
  const pics = [p.img, ...(p.imgs || [])]
  const [pi, setPi] = useState(0)
  useEffect(() => setPi(0), [p.slug])
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [onClose, onStep])
  const cat = catOf[p.category]
  return (
    <section className="qv pp" aria-label={p.name}>
      <nav className="pp-bar" aria-label="Piece navigation">
        <a href="/shop" className="pp-back" onClick={(e) => { e.preventDefault(); onClose() }}><span aria-hidden="true">←</span> All pieces</a>
        <span className="pp-count">{index + 1} / {total}</span>
        <span className="pp-steps">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous piece">←</button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next piece">→</button>
        </span>
      </nav>
      <div className="qv-box" key={p.slug}>
        <div className={`qv-im im ${p.kind}`} style={{ '--t': cat.tint }}>
          {p.badge && <span className="badge">{p.badge}</span>}
          <img className="qv-bg" src={pics[pi].replace(/\.webp$/, '-480.webp')} alt="" aria-hidden="true" />
          <img className="qv-main" fetchPriority="high" src={pics[pi]} srcSet={srcSet(pics[pi])} sizes="(max-width:860px) 100vw, 50vw" alt={`${p.name}, ${p.detail} by Radhika Vaishnav`} />
          {pics.length > 1 && (
            <div className="qv-th">
              {pics.map((src, n) => (
                <button type="button" key={src} className={n === pi ? 'on' : ''} onClick={() => setPi(n)} aria-label={`Photo ${n + 1} of ${pics.length}`}><img src={src.replace(/\.webp$/, '-480.webp')} alt="" /></button>
              ))}
            </div>
          )}
        </div>
        <div className="qv-tx">
          <small className="cat">{cat.name}</small>
          <h1>{p.name}</h1>
          <p className="detail">{p.detail}</p>
          <p>{p.desc}</p>
          <ul className="qv-facts">
            <li><b>Made to order</b>Size and colours can be adjusted</li>
            <li><b>Price on enquiry</b>Radhika replies with price and timeline</li>
            <li><b>Pan-India delivery</b>Packed safely, shipped to your door</li>
          </ul>
          <div className="qv-acts">
            <a className="btn wa big" href={waLink(pieceMessage(p, cat.name))} target="_blank" rel="noopener"><WaIcon /> Enquire on WhatsApp</a>
            {canPreview(p) && (
              <button type="button" className="btn l big" onClick={() => onWall(p)}>
                <span className="wall-ico" aria-hidden="true">✦</span> Try it at your home
              </button>
            )}
          </div>
          <a className="qv-form" href={`/?piece=${encodeURIComponent(p.name)}&type=${encodeURIComponent(cat.type)}#enquire`}>Prefer a form? Fill the enquiry form</a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Try at your home: place the real piece on a wall or a floor         */
/* ------------------------------------------------------------------ */
const SCENES = {
  wall: [
    { id: 'living', name: 'Living room', src: '/media/scn/home.webp', x: 50, y: 34 },
    { id: 'pooja', name: 'Pooja room', src: '/media/scn/pooja.webp', x: 62, y: 36 },
  ],
  floor: [
    { id: 'living', name: 'Living room', src: '/media/scn/home.webp', x: 48, y: 86 },
    { id: 'pooja', name: 'Pooja room', src: '/media/scn/pooja.webp', x: 46, y: 94 },
  ],
}
const startSize = (p) => (p.place === 'floor' ? 16 : p.kind === 'canvas' ? 20 : 18)

function TryAtHome({ initial, onClose, onPiece }) {
  useLockScroll(true)
  const [p, setP] = useState(initial)
  const mode = p.place
  const [scene, setScene] = useState(SCENES[mode][0])
  const [own, setOwn] = useState(null) // object URL of the visitor's photo
  const [usingOwn, setUsingOwn] = useState(false)
  const [pos, setPos] = useState({ x: scene.x, y: scene.y })
  const [size, setSize] = useState(startSize(initial))
  const [tilt, setTilt] = useState(0.42) // floor only: how flat the piece lies
  const stage = useRef(null)
  const drag = useRef(null)
  const cat = catOf[p.category]
  const img = p.tryImg || p.img
  const bg = usingOwn && own ? own : scene.src

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [onClose])
  useEffect(() => () => own && URL.revokeObjectURL(own), [own])

  const choose = (np) => {
    const sc = SCENES[np.place].find((x) => x.id === scene.id) || SCENES[np.place][0]
    setP(np); setScene(sc); setSize(startSize(np))
    setPos(usingOwn ? { x: 50, y: np.place === 'floor' ? 75 : 40 } : { x: sc.x, y: sc.y })
    onPiece(np)
  }
  const pickScene = (sc) => { setUsingOwn(false); setScene(sc); setPos({ x: sc.x, y: sc.y }) }
  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setOwn(URL.createObjectURL(f)) // stays on the device, nothing is uploaded
    setUsingOwn(true)
    setPos({ x: 50, y: mode === 'floor' ? 75 : 40 })
  }
  const down = (e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { sx: e.clientX, sy: e.clientY, x: pos.x, y: pos.y }
  }
  const move = (e) => {
    if (!drag.current) return
    const r = stage.current.getBoundingClientRect()
    const d = drag.current
    setPos({
      x: Math.min(98, Math.max(2, d.x + ((e.clientX - d.sx) / r.width) * 100)),
      y: Math.min(98, Math.max(2, d.y + ((e.clientY - d.sy) / r.height) * 100)),
    })
  }
  const up = () => { drag.current = null }
  const wheel = (e) => setSize((s) => Math.min(70, Math.max(6, s - e.deltaY * 0.02)))

  const download = async () => {
    const load = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })
    const [b, a] = await Promise.all([load(bg), load(img)])
    const W = Math.min(1600, b.naturalWidth), H = Math.round(W * (b.naturalHeight / b.naturalWidth))
    const c = document.createElement('canvas'); c.width = W; c.height = H
    const g = c.getContext('2d')
    g.drawImage(b, 0, 0, W, H)
    const pw = (size / 100) * W, ph = pw * (a.naturalHeight / a.naturalWidth)
    const cx = (pos.x / 100) * W, cy = (pos.y / 100) * H
    g.save()
    g.translate(cx, cy)
    if (mode === 'floor') {
      g.scale(1, tilt)
      g.shadowColor = 'rgba(20,10,5,.5)'; g.shadowBlur = pw * 0.06; g.shadowOffsetY = pw * 0.05
    } else {
      g.shadowColor = 'rgba(30,15,5,.45)'; g.shadowBlur = pw * 0.08; g.shadowOffsetX = pw * 0.03; g.shadowOffsetY = pw * 0.07
    }
    g.drawImage(a, -pw / 2, -ph / 2, pw, ph)
    g.restore()
    g.font = `600 ${Math.round(W * 0.016)}px sans-serif`; g.fillStyle = 'rgba(255,255,255,.88)'; g.textAlign = 'right'
    g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 6
    g.fillText(`${p.name} · Tinted Canvas · Art by Radhika`, W - W * 0.02, H - W * 0.02)
    c.toBlob((blob) => {
      const u = URL.createObjectURL(blob)
      const l = document.createElement('a'); l.href = u; l.download = `tinted-canvas-${p.slug}-at-my-home.jpg`; l.click()
      setTimeout(() => URL.revokeObjectURL(u), 2000)
    }, 'image/jpeg', 0.9)
  }

  const msg = pieceMessage(p, cat.name).replace('Could you share', 'I tried it at my home with the website preview. Could you share')
  const tryable = products.filter((x) => x.place)

  return (
    <div className="wp" role="dialog" aria-modal="true" aria-label={`Try ${p.name} at your home`}>
      <div className="wp-box">
        <header className="wp-head">
          <div><small className="cat">Try at your home</small><h2>{p.name} {mode === 'floor' ? 'on your floor' : 'on your wall'}</h2></div>
          <button type="button" className="qv-x" onClick={onClose} aria-label="Close">✕</button>
        </header>
        <div className="wp-pieces" role="listbox" aria-label="Choose a piece">
          {tryable.map((x) => (
            <button type="button" key={x.slug} role="option" aria-selected={x.slug === p.slug} className={x.slug === p.slug ? 'on' : ''}
                    onClick={() => choose(x)} title={x.name} style={{ '--t': catOf[x.category].tint }}>
              <img src={thumb(x.tryImg || x.img)} alt={x.name} />
            </button>
          ))}
        </div>
        <div className="wp-stage" ref={stage} onWheel={wheel}>
          <img className="wp-bg" src={bg} alt="Your room" draggable="false" />
          <div
            className={`wp-piece ${mode}`}
            style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `${size}%`, '--tilt': tilt }}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          >
            <div className="wp-flat">
              <img src={img} alt={p.name} draggable="false" className={p.kind} />
            </div>
            <i className="h h1" /><i className="h h2" /><i className="h h3" /><i className="h h4" />
          </div>
          <span className="wp-hint">Drag to move</span>
        </div>
        <div className="wp-ctrl">
          <div className="wp-rooms">
            {SCENES[mode].map((r) => (
              <button type="button" key={r.id} className={!usingOwn && scene.id === r.id ? 'on' : ''} onClick={() => pickScene(r)}>{r.name}</button>
            ))}
            <label className={`up ${usingOwn ? 'on' : ''}`}>
              <input type="file" accept="image/*" capture="environment" onChange={onFile} />
              📷 {mode === 'floor' ? 'Your floor' : 'Your wall'}
            </label>
          </div>
          <div className="wp-sliders">
            <label className="wp-size">Size
              <input type="range" min="6" max="70" step="0.5" value={size} onChange={(e) => setSize(+e.target.value)} />
            </label>
            {mode === 'floor' && (
              <label className="wp-size">Angle
                <input type="range" min="0.25" max="1" step="0.01" value={tilt} onChange={(e) => setTilt(+e.target.value)} />
              </label>
            )}
          </div>
          <div className="wp-acts">
            <button type="button" className="btn l" onClick={download}>Download image</button>
            <a className="btn wa" href={waLink(msg)} target="_blank" rel="noopener"><WaIcon /> Enquire on WhatsApp</a>
          </div>
          <p className="wp-note">Your photo stays on your device. Nothing is uploaded.</p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
export default function Shop() {
  const { slug } = useParams()
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(() => (slug && bySlug[slug]) || null) // open piece (prerendered on /shop/slug)
  const [wall, setWall] = useState(null) // product in wall preview

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const c = q.get('c'), p = bySlug[slug] || bySlug[q.get('p')]
    currentSlug = p ? p.slug : null
    if (p && q.get('p')) setQuery({ p: p.slug }) // tidy an old ?p= link into /shop/slug
    if (c && catOf[c]) setFilter(c)
    const tryIt = q.get('try') || q.get('wall')
    if (tryIt) setWall(p && canPreview(p) ? p : bySlug['jagannath'])
    else if (p) setOpen(p)
    return initChrome()
  }, [])

  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter)

  const pick = (f) => { setFilter(f); setQuery({ c: f === 'all' ? null : f }) }
  const show = (p) => { setOpen(p); setQuery({ p: p.slug, wall: null }) }
  const close = useCallback(() => {
    setOpen((cur) => {
      if (cur) requestAnimationFrame(() => { const el = document.getElementById(cur.slug); el?.scrollIntoView({ block: 'center' }); el?.focus({ preventScroll: true }) })
      return null
    })
    setQuery({ p: null, wall: null })
  }, [])
  const step = useCallback((d) => {
    setOpen((cur) => {
      const list = shown.length ? shown : products
      const i = list.findIndex((x) => x.slug === cur?.slug)
      const n = list[(i + d + list.length) % list.length]
      setQuery({ p: n.slug })
      return n
    })
  }, [shown])
  const openWall = (p) => { setOpen(null); setWall(p); setQuery({ p: p.slug, try: '1', wall: null }) }
  const closeWall = useCallback(() => { setWall(null); setQuery({ p: null, try: null, wall: null }) }, [])
  const tryPiece = useCallback((np) => setQuery({ p: np.slug }), [])

  return (
    <>
      <div className="chrome-wrap" dangerouslySetInnerHTML={{ __html: topHtml }} />
      <main id="main" tabIndex={-1} className="shop">
        {open && <QuickView p={open} onClose={close} onStep={step} onWall={openWall}
          index={Math.max(0, (shown.length ? shown : products).findIndex((x) => x.slug === open.slug))} total={(shown.length ? shown : products).length} />}
        <div hidden={!!open}>
        <section className="shop-head compact">
          <div className="sh-tx">
            {open ? <p className="sh-h1" aria-hidden="true">All pieces, <em className="serif">made to order.</em></p> : <h1>All pieces, <em className="serif">made to order.</em></h1>}
            <p>Handmade by Radhika when you order. Tap a piece to see it up close.</p>
          </div>
          <button type="button" className="btn p sh-try" onClick={() => openWall(bySlug['jagannath'])}>✦ Try at your home</button>
        </section>

        <section className="shop-body">
          <div className="shop-bar" role="toolbar" aria-label="Filter pieces">
            <div className="chips">
              <button type="button" className={filter === 'all' ? 'on' : ''} onClick={() => pick('all')}>All <span>{products.length}</span></button>
              {categories.map((c) => (
                <button type="button" key={c.slug} className={filter === c.slug ? 'on' : ''} onClick={() => pick(c.slug)}>
                  {c.name} <span>{products.filter((p) => p.category === c.slug).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid shop-grid">
            {shown.map((p, i) => (
              <a className="pc sp" key={p.slug} id={p.slug} href={`/shop/${p.slug}`}
                 onClick={(e) => { e.preventDefault(); show(p) }}>
                <div className={`im ${p.kind}`} style={{ '--t': catOf[p.category].tint }}>
                  {p.badge && <span className="badge">{p.badge}</span>}
                  {canPreview(p) && <span className="wall-tag">Try at home</span>}
                  <img src={card(p.img)} srcSet={cardSet(p.img)} sizes="(max-width:760px) 50vw, 30vw" alt={`${p.name}, ${p.detail} by Radhika Vaishnav`} width="960" height="1200" loading={i < 4 ? 'eager' : 'lazy'} fetchPriority={i < 2 ? 'high' : 'auto'} decoding="async" />
                </div>
                <div className="ct">
                  <div>
                    <small className="cat">{catOf[p.category].name}</small>
                    <h2>{p.name}</h2>
                    <small>{p.detail}</small>
                  </div>
                </div>
                <div className="pc-f"><span>Price on enquiry<em> · Made to order</em></span><i className="go"><Arrow /></i></div>
              </a>
            ))}
            <a className="pc cta" href="/#enquire">
              <div className="im">
                <div>
                  <span className="eyebrow">Made to order</span>
                  <h3>Don’t see it?<br />Get a <span className="serif">custom piece.</span></h3>
                </div>
                <span className="btn p">Custom piece <i><Arrow /></i></span>
              </div>
            </a>
          </div>

          <div className="shop-info">
            <div><b>How ordering works</b><p>Tap a piece, then Enquire on WhatsApp. Tell Radhika your size, colours and occasion, and she replies with a price and timeline.</p></div>
            <div><b>Delivery</b><p>Packed safely and shipped anywhere in India.</p></div>
            
          </div>
        </section>
        </div>
      </main>
      <div dangerouslySetInnerHTML={{ __html: bottomHtml }} />
      {wall && <TryAtHome initial={wall} onClose={closeWall} onPiece={tryPiece} />}
    </>
  )
}
