import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
import { site } from '../data/site'

const links = [
  { to: '/products', label: 'Shop' },
  { to: '/about', label: 'Story' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <Link to="/" className="logo" onClick={() => setOpen(false)}>{site.name}</Link>
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'open' : ''}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</NavLink>
        ))}
      </nav>
    </header>
  )
}
