import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <section className="prose">
      <Seo title="Page not found" />
      <h1>Page not found</h1>
      <p><Link to="/products">Browse the collection</Link> or <Link to="/">go home</Link>.</p>
    </section>
  )
}
