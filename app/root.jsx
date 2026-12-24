import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse } from 'react-router'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/mulish/latin-400.css'
import '@fontsource/mulish/latin-600.css'
import '@fontsource/mulish/latin-700.css'
import '@fontsource/mulish/latin-800.css'
import '@fontsource/sacramento/latin-400.css'
import './styles/global.css'
import './styles/theme.css'

import serifItalic from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2?url'

// Preload the italic used in hero and page intros so the text doesn't re-wrap when it arrives
export const links = () => [{ rel: 'preload', href: serifItalic, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' }]

// The HTML shell shared by every page (like a master layout template).
export function Layout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#535126" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }) {
  const notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <section className="nf">
      <h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <a className="btn k" href="/" style={{ justifySelf: 'center' }}>Back to the studio</a>
    </section>
  )
}
