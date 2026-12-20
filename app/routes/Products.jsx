import { NavLink, useParams } from 'react-router'
import { seo } from '../lib/seo'
import ProductCard from '../components/ProductCard'
import { products, categories, getCategory } from '../data/products'

// Serves both /products (all) and /products/category/:category (filtered).
export const meta = ({ params }) => {
  const current = params.category ? getCategory(params.category) : null
  return seo({
    title: current ? current.name : 'Shop',
    description: current?.blurb ?? 'Handmade art pieces by Tinted Canvas. Order on WhatsApp.',
    path: current ? `/products/category/${current.slug}` : '/products',
  })
}

export default function Products() {
  const { category } = useParams()
  const current = category ? getCategory(category) : null
  const list = current ? products.filter((p) => p.category === current.slug) : products

  return (
    <section>
      <h1>{current ? current.name : 'All products'}</h1>
      {current && <p>{current.blurb}</p>}

      <nav className="filters" aria-label="Categories">
        <NavLink to="/products" end>All</NavLink>
        {categories.map((c) => (
          <NavLink key={c.slug} to={`/products/category/${c.slug}`}>{c.name}</NavLink>
        ))}
      </nav>

      <div className="grid">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </section>
  )
}
