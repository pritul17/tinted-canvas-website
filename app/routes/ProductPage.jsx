import { Link, useParams } from 'react-router'
import { seo } from '../lib/seo'
import Picture from '../components/Picture'
import NotFound from './NotFound'
import { getProduct, getCategory, formatPrice } from '../data/products'
import { productOrderLink } from '../lib/whatsapp'
import { site } from '../data/site'

export const meta = ({ params }) => {
  const product = getProduct(params.slug)
  if (!product) return [{ title: 'Product not found | Tinted Canvas' }]
  const first = product.images[0]
  return seo({
    title: product.name,
    description: `${product.name} · ${formatPrice(product.price)}. ${product.description}`,
    path: `/products/${product.slug}`,
    image: first ? `/img/${first}-1200.webp` : undefined,
  })
}

export default function ProductPage() {
  const { slug } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />

  const category = getCategory(product.category)
  const path = `/products/${product.slug}`
  const [first, ...rest] = product.images

  return (
    <article className="product-page">
      <div className="gallery">
        <Picture name={first} alt={product.name} priority sizes="(min-width: 900px) 55vw, 100vw" />
        {rest.map((img, i) => (
          <Picture key={img} name={img} alt={`${product.name}, photo ${i + 2}`} sizes="(min-width: 900px) 55vw, 100vw" />
        ))}
      </div>

      <div className="details">
        {category && <Link to={`/products/category/${category.slug}`}>{category.name}</Link>}
        <h1>{product.name}</h1>
        <p className="price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>
        {product.size && <p>Size: {product.size}</p>}

        {product.inStock ? (
          <a className="button whatsapp" href={productOrderLink(product, site.url + path)} target="_blank" rel="noopener">
            Order on WhatsApp
          </a>
        ) : (
          <p>Currently sold out. Message us to request a custom piece.</p>
        )}
        <p className="note">{site.shipsTo}. Payment details are shared on WhatsApp.</p>
      </div>
    </article>
  )
}
