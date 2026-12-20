import { Link } from 'react-router-dom'
import Picture from './Picture'
import { formatPrice } from '../data/products'

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.slug}`} className="product-card">
      <Picture
        name={product.images[0]}
        alt={product.name}
        sizes="(min-width: 900px) 33vw, 50vw"
      />
      <h3>{product.name}</h3>
      <p className="price">{formatPrice(product.price)}</p>
    </Link>
  )
}
