export const meta = () => [{ title: 'Page not found | Tinted Canvas' }, { name: 'robots', content: 'noindex' }]

export default function NotFound() {
  return (
    <section className="nf">
      <span className="eyebrow">Error 404</span>
      <h1>Page not found</h1>
      <a className="btn k" href="/" style={{ justifySelf: 'center' }}>Back to the studio</a>
    </section>
  )
}
