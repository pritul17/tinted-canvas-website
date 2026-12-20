import { Link } from 'react-router'
import { motion } from 'motion/react'
import { seo } from '../lib/seo'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import { site } from '../data/site'

// PLACEHOLDER layout — the real motion design comes after we agree on the reference video.
export const meta = () => seo()

export default function Home() {
  const featured = products.filter((p) => p.featured)
  return (
    <>
      <section className="hero">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {site.tagline}
        </motion.h1>
        <p>Handmade art by {site.artist}. {site.shipsTo}.</p>
        <Link className="button" to="/products">Explore the collection</Link>
      </section>

      <section>
        <h2>Featured</h2>
        <div className="grid">
          {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <section>
        <h2>Shop by category</h2>
        <ul className="category-list">
          {categories.map((c) => (
            <li key={c.slug}><Link to={`/products/category/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
