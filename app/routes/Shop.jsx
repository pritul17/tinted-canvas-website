import { useEffect, useState } from 'react'
import { seo } from '../lib/seo'
import { categories, products } from '../data/products'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initChrome } from '../partials/chrome'

export const meta = () =>
  seo({
    title: 'Shop',
    path: '/shop',
    image: '/og.jpg',
    description:
      'All handmade pieces by Radhika: Lippan mirror art, spiritual kundan art, reusable rangoli and paintings. Made to order, delivered across India. Prices on enquiry.',
  })

const catOf = Object.fromEntries(categories.map((c) => [c.slug, c]))
const enquireHref = (p) =>
  `/?piece=${encodeURIComponent(p.name)}&type=${encodeURIComponent(catOf[p.category].type)}#enquire`

function Arrow() {
  return <svg width="12" height="12" aria-hidden="true"><use href="#ar" /></svg>
}

export default function Shop() {
  const [filter, setFilter] = useState('all')

  // Chrome (menu, WhatsApp button) + read ?c=mirror from the URL
  useEffect(() => {
    const c = new URLSearchParams(location.search).get('c')
    if (c && catOf[c]) setFilter(c)
    return initChrome()
  }, [])

  const pick = (f) => {
    setFilter(f)
    const url = f === 'all' ? '/shop' : `/shop?c=${f}`
    history.replaceState(null, '', url)
  }
  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter)

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: topHtml }} />
      <main className="shop">
        <section className="shop-head">
          <span className="eyebrow">Shop</span>
          <h1>All pieces, <span className="serif">made to order.</span></h1>
          <p>Every piece is handmade by Radhika when you order it, so sizes and colours can be adjusted. Prices are shared on enquiry, and delivery is across India.</p>
          <ul className="shop-facts">
            <li><b>{products.length}</b> pieces</li>
            <li><b>100%</b> handmade</li>
            <li><b>Pan-India</b> delivery</li>
          </ul>
        </section>
        <div className="wave" aria-hidden="true" style={{ background: 'var(--band)' }}>
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,40 C220,85 420,0 700,35 C980,68 1200,5 1440,45 L1440,100 L0,100 Z" fill="var(--bg)" /></svg>
        </div>

        <section className="shop-body">
          <div className="shop-bar" role="toolbar" aria-label="Filter pieces">
            <div className="chips">
              <button className={filter === 'all' ? 'on' : ''} onClick={() => pick('all')}>All <span>{products.length}</span></button>
              {categories.map((c) => (
                <button key={c.slug} className={filter === c.slug ? 'on' : ''} onClick={() => pick(c.slug)}>
                  {c.name} <span>{products.filter((p) => p.category === c.slug).length}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid shop-grid">
            {shown.map((p) => (
              <article className="pc sp" key={p.slug} id={p.slug}>
                <div className={`im ${p.kind}`} style={{ '--t': catOf[p.category].tint }}>
                  {p.badge && <span className="badge">{p.badge}</span>}
                  <img src={p.img} alt={`${p.name}, ${p.detail} by Radhika`} loading="lazy" />
                </div>
                <div className="ct">
                  <div>
                    <small className="cat">{catOf[p.category].name}</small>
                    <h2>{p.name}</h2>
                    <small>{p.detail}</small>
                    <p>{p.desc}</p>
                  </div>
                </div>
                <div className="pc-f">
                  <span>Price on enquiry · Made to order</span>
                  <a className="btn p sm" href={enquireHref(p)}>Enquire <i><Arrow /></i></a>
                </div>
              </article>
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
            <div><b>How ordering works</b><p>Tap Enquire on a piece, tell Radhika your size, colours and occasion, and she replies with a price and timeline.</p></div>
            <div><b>Delivery</b><p>Packed safely and shipped anywhere in India.</p></div>
            <div><b>Brands and businesses</b><p>Looking for packaging or brand design? <a href="/#studio">See the Design Studio</a>.</p></div>
          </div>
        </section>
      </main>
      <div dangerouslySetInnerHTML={{ __html: bottomHtml }} />
    </>
  )
}
