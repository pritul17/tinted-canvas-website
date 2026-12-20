import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <p>{site.name} · Art by {site.artist} · {site.shipsTo}</p>
      <p>
        <a href={site.instagram} target="_blank" rel="noopener">Instagram</a>
        {' · '}
        <a href={site.youtube} target="_blank" rel="noopener">YouTube</a>
      </p>
      <p className="credit">© {new Date().getFullYear()} {site.name}. Website by NyxTree.</p>
    </footer>
  )
}
