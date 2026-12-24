import { useEffect } from 'react'
import topHtml from '../partials/top.html?raw'
import bottomHtml from '../partials/bottom.html?raw'
import { initChrome } from '../partials/chrome'

// Shared layout for the Privacy and Terms pages: same header and footer as the rest of the site.
export default function Legal({ eyebrow, title, updated, children }) {
  useEffect(() => initChrome(), [])
  return (
    <>
      <div className="chrome-wrap" dangerouslySetInnerHTML={{ __html: topHtml }} />
      <main id="main" tabIndex={-1} className="legal">
        <header className="legal-head">
          <span className="script">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="legal-date">Last updated {updated}</p>
        </header>
        <div className="legal-body">{children}</div>
      </main>
      <div dangerouslySetInnerHTML={{ __html: bottomHtml }} />
    </>
  )
}
