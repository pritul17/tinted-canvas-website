import { Link } from 'react-router'

export const meta = () => [{ title: 'Page not found | Tinted Canvas' }, { name: 'robots', content: 'noindex' }]

export default function NotFound() {
  return (
    <section className="prose">
      <h1>Page not found</h1>
      <p><Link to="/products">Browse the collection</Link> or <Link to="/">go home</Link>.</p>
    </section>
  )
}
